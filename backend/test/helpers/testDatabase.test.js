const assert = require("node:assert/strict");
const test = require("node:test");

const {
  getTestDatabaseConfig,
} = require("./testDatabase");
const approvedTestTarget = require("../../prisma-test-target.cjs");

const TEST_DATABASE_URL =
  `postgresql://${approvedTestTarget.runtimeRole}:test-password@${approvedTestTarget.hostname}/neondb`;
const TEST_MIGRATION_DATABASE_URL =
  `postgresql://${approvedTestTarget.migrationRole}:migration-password@${approvedTestTarget.hostname}/neondb`;

function validEnvironment(overrides = {}) {
  return {
    NODE_ENV: "test",
    TEST_DATABASE_URL,
    TEST_MIGRATION_DATABASE_URL,
    NEON_DATABASE_URL: TEST_DATABASE_URL,
    TEST_DATABASE_HOSTNAME: approvedTestTarget.hostname,
    ...overrides,
  };
}

function assertGuardRejects(overrides, message) {
  assert.throws(
    () => getTestDatabaseConfig(validEnvironment(overrides)),
    (error) => {
      assert.match(error.message, message);
      assert.doesNotMatch(error.message, /test-password|migration-password/);
      assert.doesNotMatch(error.message, /postgresql:\/\//);
      return true;
    },
  );
}

test("menolak NODE_ENV selain test", () => {
  assertGuardRejects({ NODE_ENV: "development" }, /NODE_ENV=test/);
});

test("menolak TEST_DATABASE_URL yang tidak tersedia", () => {
  assertGuardRejects({ TEST_DATABASE_URL: undefined }, /TEST_DATABASE_URL wajib/);
});

test("menolak TEST_DATABASE_HOSTNAME yang tidak tersedia", () => {
  assertGuardRejects(
    { TEST_DATABASE_HOSTNAME: undefined },
    /TEST_DATABASE_HOSTNAME wajib/,
  );
});

test("menolak URL yang bukan PostgreSQL", () => {
  assertGuardRejects(
    { TEST_DATABASE_URL: `https://${approvedTestTarget.hostname}/neondb` },
    /protokol PostgreSQL/,
  );
});

test("menolak hostname yang tidak cocok", () => {
  assertGuardRejects(
    { TEST_DATABASE_HOSTNAME: "other.example.invalid" },
    /Hostname TEST_DATABASE_URL/,
  );
});

test("menolak database name kosong", () => {
  assertGuardRejects(
    { TEST_DATABASE_URL: `postgresql://${approvedTestTarget.runtimeRole}:test-password@${approvedTestTarget.hostname}/` },
    /nama database/,
  );
});

test("menolak database name invalid", () => {
  assertGuardRejects(
    {
      TEST_DATABASE_URL:
        `postgresql://${approvedTestTarget.runtimeRole}:test-password@${approvedTestTarget.hostname}/%E0%A4%A`,
    },
    /URL PostgreSQL yang valid/,
  );
});

test("menolak URL test dengan hostname migration berbeda", () => {
  assertGuardRejects(
    {
      TEST_MIGRATION_DATABASE_URL:
        `postgresql://${approvedTestTarget.migrationRole}:migration-password@other.example.invalid/neondb`,
    },
    /target database test yang sama/,
  );
});

test("menolak URL test dengan port berbeda", () => {
  assertGuardRejects(
    {
      TEST_MIGRATION_DATABASE_URL:
        `postgresql://${approvedTestTarget.migrationRole}:migration-password@${approvedTestTarget.hostname}:5433/neondb`,
    },
    /target database test yang sama/,
  );
});

test("menolak URL test dengan database berbeda", () => {
  assertGuardRejects(
    {
      TEST_MIGRATION_DATABASE_URL:
        `postgresql://${approvedTestTarget.migrationRole}:migration-password@${approvedTestTarget.hostname}/otherdb`,
    },
    /target database test yang sama/,
  );
});

test("menolak hostname yang berbeda dari branch Neon yang disetujui", () => {
  assertGuardRejects(
    {
      TEST_DATABASE_URL: `postgresql://${approvedTestTarget.runtimeRole}:test-password@wrong.example.invalid/neondb`,
      TEST_MIGRATION_DATABASE_URL: `postgresql://${approvedTestTarget.migrationRole}:migration-password@wrong.example.invalid/neondb`,
      TEST_DATABASE_HOSTNAME: "wrong.example.invalid",
    },
    /Neon test branch yang telah diverifikasi/,
  );
});

test("menolak runtime role selain marchel_runtime_test", () => {
  assertGuardRejects(
    {
      TEST_DATABASE_URL: `postgresql://neondb_owner:test-password@${approvedTestTarget.hostname}/neondb`,
    },
    /role runtime dan migration/,
  );
});

test("menerima NEON_DATABASE_URL untuk runtime test pada target disetujui", () => {
  assert.doesNotThrow(() =>
    getTestDatabaseConfig(validEnvironment({ NEON_DATABASE_URL: TEST_DATABASE_URL })),
  );
});

test("menolak NEON_DATABASE_URL dengan host test berbeda", () => {
  assertGuardRejects(
    {
      NEON_DATABASE_URL:
        `postgresql://${approvedTestTarget.runtimeRole}:test-password@other.example.invalid/neondb`,
    },
    /target test dan runtime role/,
  );
});

test("menolak NEON_DATABASE_URL dengan role selain runtime", () => {
  assertGuardRejects(
    {
      NEON_DATABASE_URL:
        `postgresql://${approvedTestTarget.migrationRole}:test-password@${approvedTestTarget.hostname}/neondb`,
    },
    /target test dan runtime role/,
  );
});

test("menolak target yang sama dengan DATABASE_URL", () => {
  assertGuardRejects(
    { DATABASE_URL: TEST_DATABASE_URL },
    /target database production/,
  );
});

test("menerima URL test yang valid", () => {
  const config = getTestDatabaseConfig(validEnvironment());

  assert.deepEqual(config, { connectionString: TEST_DATABASE_URL });
});
