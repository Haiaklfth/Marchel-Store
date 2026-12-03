import "dotenv/config";
import { defineConfig, env } from "prisma/config";
import approvedTestTarget from "./prisma-test-target.cjs";

const migrationDatabaseUrl = process.env.TEST_MIGRATION_DATABASE_URL;
const testDatabaseUrl = process.env.TEST_DATABASE_URL;
const testDatabaseHostname = process.env.TEST_DATABASE_HOSTNAME;
const runtimeDatabaseUrl = process.env.NEON_DATABASE_URL;
const productionDatabaseUrls = [process.env.DATABASE_URL].filter(
  (value): value is string => typeof value === "string" && value.trim() !== "",
);

if (process.env.NODE_ENV !== "test") {
  throw new Error("Prisma test configuration requires NODE_ENV=test.");
}

if (!migrationDatabaseUrl) {
  throw new Error(
    "TEST_MIGRATION_DATABASE_URL is required for Prisma test configuration.",
  );
}

let parsedMigrationDatabaseUrl: URL;
try {
  parsedMigrationDatabaseUrl = new URL(migrationDatabaseUrl);
} catch {
  throw new Error(
    "TEST_MIGRATION_DATABASE_URL must be a valid PostgreSQL URL.",
  );
}

function getDatabaseTarget(url: URL) {
  let database: string;
  try {
    database = decodeURIComponent(url.pathname.slice(1));
  } catch {
    throw new Error("Database URL harus menggunakan path database yang valid.");
  }

  if (!database) {
    throw new Error("Database URL harus menyertakan nama database.");
  }

  return {
    protocol: "postgresql:",
    hostname: url.hostname,
    port: url.port || "5432",
    database,
  };
}

function sameDatabaseTarget(
  left: ReturnType<typeof getDatabaseTarget>,
  right: ReturnType<typeof getDatabaseTarget>,
) {
  return (
    left.protocol === right.protocol &&
    left.hostname === right.hostname &&
    left.port === right.port &&
    left.database === right.database
  );
}

const migrationDatabaseTarget = getDatabaseTarget(parsedMigrationDatabaseUrl);

if (!["postgres:", "postgresql:"].includes(parsedMigrationDatabaseUrl.protocol)) {
  throw new Error(
    "TEST_MIGRATION_DATABASE_URL must use a PostgreSQL protocol.",
  );
}

if (
  !testDatabaseHostname ||
  testDatabaseHostname !== approvedTestTarget.hostname ||
  parsedMigrationDatabaseUrl.hostname !== testDatabaseHostname
) {
  throw new Error(
    "TEST_MIGRATION_DATABASE_URL hostname does not match TEST_DATABASE_HOSTNAME.",
  );
}

if (!testDatabaseUrl) {
  throw new Error(
    "TEST_DATABASE_URL is required for Prisma test configuration.",
  );
}

let parsedTestDatabaseUrl: URL;
try {
  parsedTestDatabaseUrl = new URL(testDatabaseUrl);
} catch {
  throw new Error("TEST_DATABASE_URL must be a valid PostgreSQL URL.");
}

if (!["postgres:", "postgresql:"].includes(parsedTestDatabaseUrl.protocol)) {
  throw new Error("TEST_DATABASE_URL must use a PostgreSQL protocol.");
}

const testDatabaseTarget = getDatabaseTarget(parsedTestDatabaseUrl);

if (
  parsedMigrationDatabaseUrl.hostname !== approvedTestTarget.hostname ||
  migrationDatabaseTarget.port !== approvedTestTarget.port ||
  parsedTestDatabaseUrl.hostname !== approvedTestTarget.hostname ||
  testDatabaseTarget.port !== approvedTestTarget.port ||
  testDatabaseTarget.database !== approvedTestTarget.database
) {
  throw new Error(
    "Test database URLs must target the verified Neon test branch using a direct connection.",
  );
}

if (!sameDatabaseTarget(migrationDatabaseTarget, testDatabaseTarget)) {
  throw new Error(
    "TEST_DATABASE_URL and TEST_MIGRATION_DATABASE_URL must target the same test database.",
  );
}

if (parsedMigrationDatabaseUrl.username !== approvedTestTarget.migrationRole) {
  throw new Error(
    "TEST_MIGRATION_DATABASE_URL must use the migration database role.",
  );
}

if (decodeURIComponent(parsedMigrationDatabaseUrl.pathname.slice(1)) !== "neondb") {
  throw new Error(
    "TEST_MIGRATION_DATABASE_URL must target the expected database.",
  );
}

if (parsedTestDatabaseUrl.username !== approvedTestTarget.runtimeRole) {
  throw new Error(
    "TEST_DATABASE_URL must use the approved runtime database role.",
  );
}

if (!runtimeDatabaseUrl) {
  throw new Error("NEON_DATABASE_URL is required for the test runtime.");
}

let parsedRuntimeDatabaseUrl: URL;
try {
  parsedRuntimeDatabaseUrl = new URL(runtimeDatabaseUrl);
} catch {
  throw new Error("NEON_DATABASE_URL must be a valid PostgreSQL URL.");
}

if (![
  "postgres:",
  "postgresql:",
].includes(parsedRuntimeDatabaseUrl.protocol)) {
  throw new Error("NEON_DATABASE_URL must use a PostgreSQL protocol.");
}

const runtimeDatabaseTarget = getDatabaseTarget(parsedRuntimeDatabaseUrl);
if (
  !sameDatabaseTarget(migrationDatabaseTarget, runtimeDatabaseTarget) ||
  parsedRuntimeDatabaseUrl.username !== approvedTestTarget.runtimeRole
) {
  throw new Error(
    "NEON_DATABASE_URL must use the approved test target and runtime role.",
  );
}

for (const productionDatabaseUrl of productionDatabaseUrls) {
  let parsedProductionDatabaseUrl: URL;
  try {
    parsedProductionDatabaseUrl = new URL(productionDatabaseUrl);
  } catch {
    throw new Error("A configured production database URL is invalid.");
  }

  const productionDatabaseTarget = getDatabaseTarget(parsedProductionDatabaseUrl);
  if (sameDatabaseTarget(migrationDatabaseTarget, productionDatabaseTarget)) {
    throw new Error(
      "TEST_MIGRATION_DATABASE_URL must target a different database from production.",
    );
  }
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("TEST_MIGRATION_DATABASE_URL"),
  },
});
