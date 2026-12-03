const { createPrismaClient } = require("../../src/prismaClient");
const approvedTestTarget = require("../../prisma-test-target.cjs");

function parseDatabaseTarget(connectionString, variableName) {
  let url;

  try {
    url = new URL(connectionString);
  } catch {
    throw new Error(`${variableName} harus berupa URL PostgreSQL yang valid.`);
  }

  if (url.protocol !== "postgres:" && url.protocol !== "postgresql:") {
    throw new Error(`${variableName} harus menggunakan protokol PostgreSQL.`);
  }

  let database;
  try {
    database = decodeURIComponent(url.pathname.slice(1));
  } catch {
    throw new Error(`${variableName} harus berupa URL PostgreSQL yang valid.`);
  }
  if (!database) {
    throw new Error(`${variableName} harus menyertakan nama database.`);
  }

  return {
    protocol: "postgresql:",
    hostname: url.hostname,
    port: url.port || "5432",
    database,
  };
}

function sameDatabaseTarget(left, right) {
  return (
    left.protocol === right.protocol &&
    left.hostname === right.hostname &&
    left.port === right.port &&
    left.database === right.database
  );
}

function getTestDatabaseConfig(env = process.env) {
  if (env.NODE_ENV !== "test") {
    throw new Error("Integration test wajib dijalankan dengan NODE_ENV=test.");
  }

  const connectionString = env.TEST_DATABASE_URL;
  if (!connectionString) {
    throw new Error("TEST_DATABASE_URL wajib dikonfigurasi.");
  }

  const expectedHostname = env.TEST_DATABASE_HOSTNAME;
  if (!expectedHostname) {
    throw new Error(
      "TEST_DATABASE_HOSTNAME wajib dikonfigurasi.",
    );
  }

  const testTarget = parseDatabaseTarget(connectionString, "TEST_DATABASE_URL");
  const testUrl = new URL(connectionString);
  const migrationConnectionString = env.TEST_MIGRATION_DATABASE_URL;
  if (!migrationConnectionString) {
    throw new Error("TEST_MIGRATION_DATABASE_URL wajib dikonfigurasi.");
  }

  const migrationTarget = parseDatabaseTarget(
    migrationConnectionString,
    "TEST_MIGRATION_DATABASE_URL",
  );
  const migrationUrl = new URL(migrationConnectionString);

  if (testTarget.hostname !== expectedHostname) {
    throw new Error(
      "Hostname TEST_DATABASE_URL tidak cocok dengan branch test yang disetujui.",
    );
  }

  if (!sameDatabaseTarget(testTarget, migrationTarget)) {
    throw new Error(
      "TEST_DATABASE_URL dan TEST_MIGRATION_DATABASE_URL harus menunjuk target database test yang sama.",
    );
  }

  if (
    expectedHostname !== approvedTestTarget.hostname ||
    testTarget.hostname !== approvedTestTarget.hostname ||
    migrationTarget.hostname !== approvedTestTarget.hostname ||
    testTarget.port !== approvedTestTarget.port ||
    migrationTarget.port !== approvedTestTarget.port ||
    testTarget.database !== approvedTestTarget.database
  ) {
    throw new Error(
      "Database URL tidak menunjuk Neon test branch yang telah diverifikasi.",
    );
  }

  if (
    testUrl.username !== approvedTestTarget.runtimeRole ||
    migrationUrl.username !== approvedTestTarget.migrationRole
  ) {
    throw new Error(
      "Database URL harus menggunakan role runtime dan migration yang disetujui.",
    );
  }

  const runtimeConnectionString = env.NEON_DATABASE_URL;
  if (!runtimeConnectionString) {
    throw new Error("NEON_DATABASE_URL wajib dikonfigurasi untuk runtime test.");
  }

  const runtimeTarget = parseDatabaseTarget(
    runtimeConnectionString,
    "NEON_DATABASE_URL",
  );
  const runtimeUrl = new URL(runtimeConnectionString);
  if (
    !sameDatabaseTarget(testTarget, runtimeTarget) ||
    runtimeUrl.username !== approvedTestTarget.runtimeRole
  ) {
    throw new Error(
      "NEON_DATABASE_URL harus memakai target test dan runtime role yang disetujui.",
    );
  }

  const productionUrls = [env.DATABASE_URL].filter(Boolean);
  for (const productionUrl of productionUrls) {
    const productionTarget = parseDatabaseTarget(
      productionUrl,
      "Konfigurasi database production",
    );

    if (sameDatabaseTarget(testTarget, productionTarget)) {
      throw new Error(
        "TEST_DATABASE_URL tidak boleh menunjuk target database production.",
      );
    }
  }

  return { connectionString };
}

function createTestPrismaClient(env = process.env) {
  const { connectionString } = getTestDatabaseConfig(env);
  return createPrismaClient(connectionString);
}

async function disconnectTestPrisma(prisma) {
  if (prisma) {
    await prisma.$disconnect();
  }
}

module.exports = {
  createTestPrismaClient,
  disconnectTestPrisma,
  getTestDatabaseConfig,
  parseDatabaseTarget,
  sameDatabaseTarget,
};
