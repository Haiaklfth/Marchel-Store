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

let prismaClient;
const loggedErrors = new WeakSet();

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

function logDiagnosticError(requestId, stage, error, table) {
  if (error && typeof error === "object") {
    loggedErrors.add(error);
  }

  const record = {
    event: "phase6b_read_only_query_failed",
    requestId,
    stage,
    ...(table ? { table } : {}),
    error: sanitizedError(error),
  };

  // Log only the sanitized allowlisted fields; never pass the raw error or stack.
  console.error(JSON.stringify(record));
}

async function runDiagnosticStage(requestId, stage, operation) {
  try {
    return await operation();
  } catch (error) {
    logDiagnosticError(requestId, stage, error);
    throw error;
  }
}

function getPrisma(env) {
  if (!prismaClient) {
    if (
      !env?.HYPERDRIVE ||
      typeof env.HYPERDRIVE.connectionString !== "string" ||
      env.HYPERDRIVE.connectionString.length === 0
    ) {
      throw new Error("HYPERDRIVE binding is unavailable.");
    }

    prismaClient = createPrismaClient(env.HYPERDRIVE.connectionString);
  }

  return prismaClient;
}

async function inspectDatabase(prisma, requestId) {
  const [identity] = await runDiagnosticStage(
    requestId,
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
  );

  const tableRows = await runDiagnosticStage(
    requestId,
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
  );

  const presentTables = new Set(tableRows.map((row) => row.table_name));
  const counts = [];

  for (const [table, queryCount] of Object.entries(prismaCountMethods)) {
    if (!presentTables.has(table)) {
      counts.push({ table, expected: expectedCounts[table], actual: null });
      continue;
    }

    try {
      const actual = await queryCount(prisma);
      counts.push({ table, expected: expectedCounts[table], actual });
    } catch (error) {
      logDiagnosticError(requestId, "table_count", error, table);
      counts.push({
        table,
        expected: expectedCounts[table],
        actual: null,
        errorCode: safeErrorField(error?.code, "QUERY_FAILED"),
      });
    }
  }

  if (presentTables.has("_prisma_migrations")) {
    try {
      const [migrationCount] = await prisma.$queryRawUnsafe(`
        SELECT COUNT(*)::int AS count
        FROM public."_prisma_migrations"
      `);
      counts.push({
        table: "_prisma_migrations",
        expected: expectedCounts._prisma_migrations,
        actual: Number(migrationCount.count),
      });
    } catch (error) {
      logDiagnosticError(requestId, "migration_count", error, "_prisma_migrations");
      counts.push({
        table: "_prisma_migrations",
        expected: expectedCounts._prisma_migrations,
        actual: null,
        errorCode: safeErrorField(error?.code, "QUERY_FAILED"),
      });
    }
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
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method !== "GET") {
      return Response.json({ error: "METHOD_NOT_ALLOWED" }, { status: 405 });
    }

    if (url.pathname !== "/__phase6b/read-only-check") {
      return Response.json({ error: "NOT_FOUND" }, { status: 404 });
    }

    const requestId = crypto.randomUUID();
    try {
      const prisma = getPrisma(env);
      const result = await inspectDatabase(prisma, requestId);
      return Response.json({ readOnly: true, diagnosticId: requestId, ...result });
    } catch (error) {
      if (!error || typeof error !== "object" || !loggedErrors.has(error)) {
        logDiagnosticError(requestId, "request_handler", error);
      }

      return Response.json(
        {
          readOnly: true,
          diagnosticId: requestId,
          error: {
            code: safeErrorField(error?.code, "CONNECTION_FAILED"),
            name: safeErrorField(error?.name, "Error"),
          },
        },
        { status: 503 },
      );
    }
  },
};
