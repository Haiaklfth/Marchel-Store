import "dotenv/config";
import { defineConfig } from "prisma/config";

const productionMigrationUrl = process.env.PRODUCTION_MIGRATION_DATABASE_URL;
const approvedTarget = {
  hostname: "ep-royal-leaf-azsabtut.c-3.ap-southeast-1.aws.neon.tech",
  port: "5432",
  database: "neondb",
  role: "neondb_owner",
};

if (process.env.NODE_ENV !== "production") {
  throw new Error(
    "Production Prisma configuration requires NODE_ENV=production.",
  );
}

if (!productionMigrationUrl) {
  throw new Error("PRODUCTION_MIGRATION_DATABASE_URL is required.");
}

let parsedUrl: URL;
try {
  parsedUrl = new URL(productionMigrationUrl);
} catch {
  throw new Error(
    "PRODUCTION_MIGRATION_DATABASE_URL must be a valid PostgreSQL URL.",
  );
}

if (!["postgres:", "postgresql:"].includes(parsedUrl.protocol)) {
  throw new Error(
    "PRODUCTION_MIGRATION_DATABASE_URL must use PostgreSQL.",
  );
}

let database: string;
let role: string;
try {
  database = decodeURIComponent(parsedUrl.pathname.slice(1));
  role = decodeURIComponent(parsedUrl.username);
} catch {
  throw new Error(
    "PRODUCTION_MIGRATION_DATABASE_URL has an invalid target format.",
  );
}

const port = parsedUrl.port || "5432";
if (
  parsedUrl.hostname !== approvedTarget.hostname ||
  parsedUrl.hostname.includes("-pooler") ||
  port !== approvedTarget.port ||
  database !== approvedTarget.database ||
  role !== approvedTarget.role
) {
  throw new Error(
    "PRODUCTION_MIGRATION_DATABASE_URL does not match the approved direct production target.",
  );
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: productionMigrationUrl,
  },
});
