import prismaClientModule from "../src/prismaClient.js";

const { createPrismaClient } = prismaClientModule;
const expectedCounts = {
  User: 4,
  Product: 7,
  Category: 7,
  Cart: 0,
  CartItem: 0,
  Order: 2,
  OrderItem: 3,
  BankAccount: 0,
  _prisma_migrations: 5,
};

const prismaCountMethods = {
  User: (prisma) => prisma.user.count(),
  Product: (prisma) => prisma.product.count(),
  Category: (prisma) => prisma.category.count(),
  Cart: (prisma) => prisma.cart.count(),
  CartItem: (prisma) => prisma.cartItem.count(),
  Order: (prisma) => prisma.order.count(),
  OrderItem: (prisma) => prisma.orderItem.count(),
  BankAccount: (prisma) => prisma.bankAccount.count(),
};

function safeErrorField(value, fallback) {
  return typeof value === "string" && /^[A-Za-z0-9_.-]{1,48}$/.test(value)
    ? value
    : fallback;
}

function sanitizedError(error) {
  let message = typeof error?.message === "string" ? error.message : "No error message";

  message = message
    .replace(/\b[a-z][a-z0-9+.-]*:\/\/[^\s"'<>]+/gi, "[REDACTED_URI]")
    .replace(/\bBearer\s+[^\s,;]+/gi, "Bearer [REDACTED]")
    .replace(
      /\b(password|passwd|pwd|token|secret|jwt|authorization|api[_ -]?key|connection[\s_-]*string|database[\s_-]*url)["']?\s*[:=]\s*(?:"[^"]*"|'[^']*'|[^\s,;}\]]+)/gi,
      "$1=[REDACTED]",
    )
    .replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, "[REDACTED_JWT]")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();

  return {
    name: safeErrorField(error?.name, "Error"),
    code: safeErrorField(error?.code, "UNAVAILABLE"),
    message: message.slice(0, 500) || "No error message",
  };
}

function logEvent(level, requestId, diagnosticId, event, fields = {}) {
  const record = { event, requestId, diagnosticId, ...fields };
  const line = JSON.stringify(record);

  if (level === "error") {
    console.error(line);
  } else {
    console.log(line);
  }
}

async function runStage(requestId, diagnosticId, stage, operation, onSuccess, onStart) {
  const startedAt = performance.now();
  onStart(stage);
  logEvent("info", requestId, diagnosticId, "phase6b_stage_started", { stage });

  try {
    const result = await operation();
    const elapsedMs = Math.round(performance.now() - startedAt);
    onSuccess(stage);
    logEvent("info", requestId, diagnosticId, "phase6b_stage_succeeded", {
      stage,
      elapsedMs,
    });
    return result;
  } catch (error) {
    logEvent("error", requestId, diagnosticId, "phase6b_stage_failed", {
      stage,
      elapsedMs: Math.round(performance.now() - startedAt),
      error: sanitizedError(error),
    });
    throw error;
  }
}

async function inspectDatabase(
  prisma,
  requestId,
  diagnosticId,
  updateLastSuccessfulStage,
  updateCurrentStage,
) {
  const [identity] = await runStage(
    requestId,
    diagnosticId,
    "identity_tls_probe",
    () => prisma.$queryRawUnsafe(`
      SELECT
        current_database() AS database,
        current_user AS username,
        version() AS server_version,
        (
          SELECT ssl
          FROM pg_stat_ssl
          WHERE pid = pg_backend_pid()
        ) AS ssl_active,
        1 AS probe
    `),
    updateLastSuccessfulStage,
    updateCurrentStage,
  );

  const tableRows = await runStage(
    requestId,
    diagnosticId,
    "table_inventory",
    () => prisma.$queryRawUnsafe(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_type = 'BASE TABLE'
        AND table_name IN (
          'User', 'Product', 'Category', 'Cart', 'CartItem',
          'Order', 'OrderItem', 'BankAccount', '_prisma_migrations'
        )
      ORDER BY table_name
    `),
    updateLastSuccessfulStage,
    updateCurrentStage,
  );

  const presentTables = new Set(tableRows.map((row) => row.table_name));
  const counts = [];

  for (const [table, queryCount] of Object.entries(prismaCountMethods)) {
    if (!presentTables.has(table)) {
      counts.push({ table, expected: expectedCounts[table], actual: null });
      continue;
    }

    const actual = await runStage(
      requestId,
      diagnosticId,
      `count_${table}`,
      () => queryCount(prisma),
      updateLastSuccessfulStage,
      updateCurrentStage,
    );
    counts.push({ table, expected: expectedCounts[table], actual });
  }

  if (presentTables.has("_prisma_migrations")) {
    const [migrationCount] = await runStage(
      requestId,
      diagnosticId,
      "count_prisma_migrations",
      () => prisma.$queryRawUnsafe(`
        SELECT COUNT(*)::int AS count
        FROM public."_prisma_migrations"
      `),
      updateLastSuccessfulStage,
      updateCurrentStage,
    );
    counts.push({
      table: "_prisma_migrations",
      expected: expectedCounts._prisma_migrations,
      actual: Number(migrationCount.count),
    });
  } else {
    counts.push({
      table: "_prisma_migrations",
      expected: expectedCounts._prisma_migrations,
      actual: null,
    });
  }

  return {
    identity,
    tables: Object.keys(expectedCounts).map((table) => ({
      table,
      exists: presentTables.has(table),
    })),
    counts,
  };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method !== "GET") {
      return Response.json({ error: "METHOD_NOT_ALLOWED" }, { status: 405 });
    }

    if (url.pathname !== "/__phase6b/read-only-check") {
      return Response.json({ error: "NOT_FOUND" }, { status: 404 });
    }

    const requestId = crypto.randomUUID();
    const diagnosticId = crypto.randomUUID();
    const startedAt = performance.now();
    let prisma;
    let result;
    let failure;
    let failedStage;
    let lastSuccessfulStage = "request_received";
    let cleanupStatus = "not_started";
    const updateLastSuccessfulStage = (stage) => {
      lastSuccessfulStage = stage;
    };
    const updateCurrentStage = (stage) => {
      failedStage = stage;
    };

    try {
      failedStage = "client_initialization";
      logEvent("info", requestId, diagnosticId, "phase6b_stage_started", {
        stage: failedStage,
      });

      if (
        !env?.HYPERDRIVE ||
        typeof env.HYPERDRIVE.connectionString !== "string" ||
        env.HYPERDRIVE.connectionString.length === 0
      ) {
        throw new Error("HYPERDRIVE binding is unavailable.");
      }

      prisma = createPrismaClient(env.HYPERDRIVE.connectionString);
      updateLastSuccessfulStage("client_initialized");
      logEvent("info", requestId, diagnosticId, "phase6b_stage_succeeded", {
        stage: "client_initialization",
        elapsedMs: Math.round(performance.now() - startedAt),
      });

      failedStage = "identity_tls_probe";
      result = await inspectDatabase(
        prisma,
        requestId,
        diagnosticId,
        updateLastSuccessfulStage,
        updateCurrentStage,
      );
      failedStage = undefined;
    } catch (error) {
      failure = sanitizedError(error);
      logEvent("error", requestId, diagnosticId, "phase6b_request_failed", {
        stage: failedStage ?? "unknown",
        lastSuccessfulStage,
        error: failure,
      });
    } finally {
      if (prisma) {
        cleanupStatus = "scheduled";
        const cleanupStartedAt = performance.now();
        logEvent("info", requestId, diagnosticId, "phase6b_cleanup_started", {
          stage: "prisma_disconnect",
        });

        const cleanupPromise = (async () => {
          try {
            await prisma.$disconnect();
            updateLastSuccessfulStage("client_disconnected");
            logEvent("info", requestId, diagnosticId, "phase6b_cleanup_succeeded", {
              stage: "prisma_disconnect",
              lastSuccessfulStage,
              elapsedMs: Math.round(performance.now() - cleanupStartedAt),
            });
          } catch (error) {
            logEvent("error", requestId, diagnosticId, "phase6b_cleanup_failed", {
              stage: "prisma_disconnect",
              elapsedMs: Math.round(performance.now() - cleanupStartedAt),
              error: sanitizedError(error),
            });
          }
        })();

        try {
          ctx.waitUntil(cleanupPromise);
        } catch (error) {
          cleanupStatus = "scheduling_failed";
          logEvent("error", requestId, diagnosticId, "phase6b_cleanup_scheduling_failed", {
            stage: "prisma_disconnect",
            error: sanitizedError(error),
          });
        }
      }
    }

    const elapsedMs = Math.round(performance.now() - startedAt);
    if (failure) {
      return Response.json(
        {
          readOnly: true,
          requestId,
          diagnosticId,
          stage: failedStage,
          lastSuccessfulStage,
          cleanupStatus,
          elapsedMs,
          error: { name: failure.name, code: failure.code },
        },
        { status: 503 },
      );
    }

    return Response.json({
      readOnly: true,
      requestId,
      diagnosticId,
      lastSuccessfulStage,
      cleanupStatus,
      elapsedMs,
      ...result,
    });
  },
};
