const APPROVED_TEST_HYPERDRIVE_ID = "1523186efbfc4628ad403fe9b58695a3";
const FORBIDDEN_PRODUCTION_HYPERDRIVE_ID = "44ce2f5f514a4536bc892bf1c7a9030d";
const EXPECTED_HYPERDRIVE_PORT = "5432";
const SUPABASE_TEST_WORKER_ENTRY = "test/supabase/readOnlyWorker.mjs";

function assertSafe(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function validateWranglerConfig(config) {
  assertSafe(config && typeof config === "object", "TEST config is required.");
  assertSafe(
    JSON.stringify(config).includes(FORBIDDEN_PRODUCTION_HYPERDRIVE_ID) === false,
    "Production Hyperdrive is forbidden.",
  );
  assertSafe(
    config.name === "marchel-store-phase6c6-supabase-test" &&
      config.main === SUPABASE_TEST_WORKER_ENTRY &&
      config.workers_dev === false &&
      config.vars?.NODE_ENV === "test" &&
      config.vars?.SUPABASE_TEST_HYPERDRIVE_ID ===
        APPROVED_TEST_HYPERDRIVE_ID &&
      Array.isArray(config.hyperdrive) &&
      config.hyperdrive.length === 1 &&
      config.hyperdrive[0]?.binding === "HYPERDRIVE" &&
      config.hyperdrive[0]?.id === APPROVED_TEST_HYPERDRIVE_ID &&
      config.hyperdrive[0]?.remote === true,
    "TEST config does not match the approved isolated Hyperdrive binding.",
  );

  const variableNames = Object.keys(config.vars || {});
  assertSafe(
    !variableNames.some((name) =>
      /(?:DATABASE_URL|NEON|SUPABASE.*URL|CONNECTION_STRING)/i.test(name),
    ),
    "Direct database URL variables are forbidden in TEST config.",
  );

  return { hyperdriveId: APPROVED_TEST_HYPERDRIVE_ID };
}

function validateSupabaseBinding({
  bindingId,
  metadata,
  connectionString,
}) {
  assertSafe(
    bindingId !== FORBIDDEN_PRODUCTION_HYPERDRIVE_ID,
    "Production Hyperdrive is forbidden.",
  );
  assertSafe(
    bindingId === APPROVED_TEST_HYPERDRIVE_ID,
    "Hyperdrive binding is not the approved TEST resource.",
  );
  assertSafe(
    metadata && metadata.id === APPROVED_TEST_HYPERDRIVE_ID,
    "Hyperdrive origin metadata does not match the approved TEST resource.",
  );

  const metadataHost = metadata.origin?.host;
  const metadataDatabase = metadata.origin?.database;
  const metadataPort = String(metadata.origin?.port ?? "");
  assertSafe(
    typeof metadataHost === "string" &&
      typeof metadataDatabase === "string" &&
      metadataPort === EXPECTED_HYPERDRIVE_PORT,
    "Hyperdrive origin metadata is incomplete.",
  );

  const normalizedHost = metadataHost.toLowerCase().replace(/\.$/, "");
  const isSupabaseHost =
    normalizedHost.endsWith(".supabase.co") ||
    normalizedHost.endsWith(".pooler.supabase.com");
  assertSafe(
    isSupabaseHost &&
      !normalizedHost.includes("neon") &&
      !normalizedHost.endsWith(".neon.tech"),
    "Hyperdrive origin is not an approved Supabase host.",
  );
  assertSafe(
    metadataDatabase === "postgres",
    "Hyperdrive origin is not the expected Supabase database.",
  );

  let runtimeUrl;
  try {
    runtimeUrl = new URL(connectionString);
  } catch {
    throw new Error("Runtime Hyperdrive connection is invalid.");
  }
  assertSafe(
    runtimeUrl.protocol === "postgres:" ||
      runtimeUrl.protocol === "postgresql:",
    "Runtime Hyperdrive connection must use PostgreSQL.",
  );

  let runtimeDatabase;
  try {
    runtimeDatabase = decodeURIComponent(runtimeUrl.pathname.slice(1));
  } catch {
    throw new Error("Runtime Hyperdrive connection is invalid.");
  }
  const runtimeHost = runtimeUrl.hostname.toLowerCase().replace(/\.$/, "");
  const expectedProxyHost =
    /^[a-f0-9]{32}\.hyperdrive\.local$/.test(runtimeHost);
  assertSafe(
    expectedProxyHost,
    "Runtime Hyperdrive connection host is not a valid Wrangler local proxy.",
  );
  assertSafe(
    runtimeDatabase === APPROVED_TEST_HYPERDRIVE_ID,
    "Runtime Hyperdrive connection path does not match the approved TEST resource.",
  );
  assertSafe(
    (runtimeUrl.port || EXPECTED_HYPERDRIVE_PORT) ===
      EXPECTED_HYPERDRIVE_PORT,
    "Runtime Hyperdrive connection port is invalid.",
  );
  assertSafe(
    runtimeUrl.username.length > 0 && runtimeUrl.password.length > 0,
    "Runtime Hyperdrive connection credentials are missing.",
  );

  return {
    host: normalizedHost,
    database: metadataDatabase,
    port: metadataPort,
  };
}

function getRuntimeHostClass(connectionString, verifiedHost) {
  let hostname;
  try {
    hostname = new URL(connectionString).hostname.toLowerCase().replace(/\.$/, "");
  } catch {
    return "unparseable";
  }
  if (hostname === verifiedHost.toLowerCase()) return "verified-origin";
  if (/^[a-f0-9]{32}\.hyperdrive\.local$/.test(hostname)) return "wrangler-proxy";
  if (hostname.endsWith(".neon.tech") || hostname.includes("neon")) return "neon-host";
  if (hostname.endsWith(".supabase.co") || hostname.endsWith(".pooler.supabase.com")) return "other-supabase-host";
  if (["127.0.0.1", "localhost", "::1"].includes(hostname)) return "loopback";
  if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname) || hostname.includes(":")) return "ip-host";
  return "other-host";
}

function getRuntimeDatabaseClass(connectionString, expectedHyperdriveId) {
  try {
    const database = decodeURIComponent(new URL(connectionString).pathname.slice(1));
    if (database === expectedHyperdriveId) return "approved-binding-id";
    if (!database) return "empty";
    return "different-database";
  } catch {
    return "unparseable";
  }
}

async function withSupabaseTestPrisma(
  { bindingId, metadata, connectionString },
  createClient,
  run,
) {
  const target = validateSupabaseBinding({
    bindingId,
    metadata,
    connectionString,
  });
  assertSafe(
    typeof createClient === "function" && typeof run === "function",
    "Prisma test callbacks are required.",
  );

  const prisma = createClient(connectionString);
  try {
    return await run(prisma, target);
  } finally {
    await prisma.$disconnect();
  }
}

module.exports = {
  APPROVED_TEST_HYPERDRIVE_ID,
  EXPECTED_HYPERDRIVE_PORT,
  FORBIDDEN_PRODUCTION_HYPERDRIVE_ID,
  getRuntimeDatabaseClass,
  getRuntimeHostClass,
  validateSupabaseBinding,
  validateWranglerConfig,
  withSupabaseTestPrisma,
};
