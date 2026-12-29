import prismaClientModule from "../../src/prismaClient.js";
import targetGuard from "./targetGuard.cjs";

const { createPrismaClient } = prismaClientModule;
const {
  APPROVED_TEST_HYPERDRIVE_ID,
  getRuntimeDatabaseClass,
  getRuntimeHostClass,
  withSupabaseTestPrisma,
} = targetGuard;
const PATH = "/__phase6c6/read-only";
const SAFE_TARGET_REASONS = new Set([
  "Production Hyperdrive is forbidden.",
  "Hyperdrive binding is not the approved TEST resource.",
  "Hyperdrive origin metadata does not match the approved TEST resource.",
  "Hyperdrive origin metadata is incomplete.",
  "Hyperdrive origin is not an approved Supabase host.",
  "Hyperdrive origin is not the expected Supabase database.",
  "Runtime Hyperdrive connection is invalid.",
  "Runtime Hyperdrive connection must use PostgreSQL.",
  "Runtime Hyperdrive connection host is not a valid Wrangler local proxy.",
  "Runtime Hyperdrive connection path does not match the approved TEST resource.",
  "Runtime Hyperdrive connection port is invalid.",
  "Runtime Hyperdrive connection credentials are missing.",
]);
const REQUIRED_TABLES = [
  "User",
  "Product",
  "Category",
  "Cart",
  "CartItem",
  "Order",
  "OrderItem",
  "BankAccount",
];

function json(status, body) {
  return Response.json(body, { status });
}

function metadataFromEnv(env) {
  return {
    id: env.SUPABASE_TEST_METADATA_ID,
    origin: {
      host: env.SUPABASE_TEST_ORIGIN_HOST,
      database: env.SUPABASE_TEST_ORIGIN_DATABASE,
      port: env.SUPABASE_TEST_ORIGIN_PORT,
    },
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== PATH) return json(404, { error: "NOT_FOUND" });
    if (request.method !== "GET") {
      return json(405, { error: "METHOD_NOT_ALLOWED" });
    }

    let result;
    let targetValidated = false;
    try {
      if (
        env.NODE_ENV !== "test" ||
        env.SUPABASE_TEST_HYPERDRIVE_ID !== APPROVED_TEST_HYPERDRIVE_ID ||
        env.HYPERDRIVE?.connectionString === undefined
      ) {
        return json(503, { error: "TEST_TARGET_UNAVAILABLE" });
      }

      result = await withSupabaseTestPrisma(
        {
          bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
          metadata: metadataFromEnv(env),
          connectionString: env.HYPERDRIVE.connectionString,
        },
        (connectionString) => {
          targetValidated = true;
          return createPrismaClient(connectionString);
        },
        async (prisma) => {
          const [identity] = await prisma.$queryRaw`
            SELECT
              current_database() AS database,
              version() AS server_version,
              (
                SELECT ssl
                FROM pg_stat_ssl
                WHERE pid = pg_backend_pid()
              ) AS ssl_active
          `;
          const tables = await prisma.$queryRaw`
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
              AND table_name IN (
                'User', 'Product', 'Category', 'Cart', 'CartItem',
                'Order', 'OrderItem', 'BankAccount'
              )
          `;

          return {
            database: identity.database,
            version: identity.server_version,
            sslActive: identity.ssl_active,
            tables: tables.map((table) => table.table_name),
          };
        },
      );
    } catch (error) {
      const errorName =
        typeof error?.name === "string" &&
        /^[A-Za-z0-9_.-]{1,48}$/.test(error.name)
          ? error.name
          : "Error";
      console.error(JSON.stringify({
        event: "phase6c6_read_only_check_failed",
        stage: targetValidated ? "database-check" : "target-validation",
        errorName,
      }));
      return json(targetValidated ? 500 : 503, {
        error: targetValidated ? "READ_ONLY_CHECK_FAILED" : "TARGET_REJECTED",
        ...(targetValidated
          ? {}
          : {
              reason: SAFE_TARGET_REASONS.has(error?.message)
                ? error.message
                : "Target validation failed.",
              runtimeHostClass: getRuntimeHostClass(
                env.HYPERDRIVE?.connectionString,
                env.SUPABASE_TEST_ORIGIN_HOST || "",
              ),
              runtimeDatabaseClass: getRuntimeDatabaseClass(
                env.HYPERDRIVE?.connectionString,
                APPROVED_TEST_HYPERDRIVE_ID,
              ),
            }),
      });
    }

    const missingTables = REQUIRED_TABLES.filter(
      (table) => !result.tables.includes(table),
    );
    if (
      result.database !== "postgres" ||
      result.sslActive !== true ||
      missingTables.length > 0
    ) {
      return json(500, {
        error: "READ_ONLY_CHECK_FAILED",
        database: result.database,
        sslActive: result.sslActive,
        missingTables,
      });
    }

    return json(200, {
      status: "OK",
      database: result.database,
      version: result.version,
      sslActive: result.sslActive,
      tables: result.tables,
    });
  },
};
