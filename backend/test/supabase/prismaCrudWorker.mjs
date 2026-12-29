import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import prismaClientModule from "../../src/prismaClient.js";
import targetGuard from "./targetGuard.cjs";

const { createPrismaClient } = prismaClientModule;
const {
  APPROVED_TEST_HYPERDRIVE_ID,
  getRuntimeDatabaseClass,
  getRuntimeHostClass,
  withSupabaseTestPrisma,
} = targetGuard;
const PATH = "/__phase6c7/prisma-user-crud";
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

async function runUserCrud(prisma) {
  const runId = randomUUID();
  const userId = `phase6c7_${runId.replaceAll("-", "")}`;
  const email = `phase6c7-${runId}@example.test`;
  const initialName = `PHASE6C7_TEST_${runId}`;
  const updatedName = `${initialName}_UPDATED`;
  let cleanupStatus = "not-created";
  let primaryError;
  let result;

  try {
    const passwordHash = await bcrypt.hash(randomUUID(), 10);
    const created = await prisma.user.create({
      data: {
        id: userId,
        name: initialName,
        email,
        password: passwordHash,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
    if (created.id !== userId) {
      throw new Error("Created test user ID did not match the generated test ID.");
    }
    cleanupStatus = "pending";

    if (
      created.name !== initialName ||
      created.email !== email ||
      created.role !== "CUSTOMER" ||
      !(created.createdAt instanceof Date)
    ) {
      throw new Error("Created test user did not match expected values.");
    }

    const read = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true },
    });
    if (
      !read ||
      read.id !== userId ||
      read.name !== initialName ||
      read.email !== email
    ) {
      throw new Error("Created test user could not be read back.");
    }

    const updated = await prisma.user.updateMany({
      where: { id: userId, email, name: initialName },
      data: { name: updatedName },
    });
    if (updated.count !== 1) {
      throw new Error("Owned test user update did not affect exactly one row.");
    }

    const verifiedUpdate = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true },
    });
    if (
      !verifiedUpdate ||
      verifiedUpdate.id !== userId ||
      verifiedUpdate.name !== updatedName ||
      verifiedUpdate.email !== email
    ) {
      throw new Error("Updated test user did not match expected values.");
    }

    result = {
      status: "OK",
      testId: runId,
      recordId: userId,
      createReadUpdate: "passed",
    };
  } catch (error) {
    primaryError = error;
  } finally {
    try {
      const ownedRecord = await prisma.user.findFirst({
        where: {
          id: userId,
          email,
          name: { in: [initialName, updatedName] },
        },
        select: { id: true, name: true },
      });

      if (ownedRecord) {
        const deleted = await prisma.user.deleteMany({
          where: { id: userId, email, name: ownedRecord.name },
        });
        if (deleted.count !== 1) {
          throw new Error("Cleanup did not delete exactly the owned test user.");
        }
      }

      const remaining = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true },
      });
      if (remaining) {
        throw new Error("Test user remained after cleanup.");
      }
      cleanupStatus = ownedRecord ? "verified-deleted" : "verified-absent";
    } catch {
      cleanupStatus = "failed";
    }
  }

  if (primaryError || cleanupStatus === "failed") {
    return {
      status: "ERROR",
      error: primaryError
        ? "PRISMA_USER_CRUD_FAILED"
        : "TEST_RECORD_CLEANUP_FAILED",
      recordId: userId,
      cleanupStatus,
    };
  }

  return { ...result, recordId: userId, cleanupStatus };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== PATH) return json(404, { error: "NOT_FOUND" });
    if (request.method === "GET") return json(200, { status: "READY" });
    if (request.method !== "POST") {
      return json(405, { error: "METHOD_NOT_ALLOWED" });
    }

    let targetValidated = false;
    try {
      if (
        env.NODE_ENV !== "test" ||
        env.SUPABASE_TEST_HYPERDRIVE_ID !== APPROVED_TEST_HYPERDRIVE_ID ||
        typeof env.HYPERDRIVE?.connectionString !== "string"
      ) {
        return json(503, { error: "TEST_TARGET_UNAVAILABLE" });
      }

      const result = await withSupabaseTestPrisma(
        {
          bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
          metadata: metadataFromEnv(env),
          connectionString: env.HYPERDRIVE.connectionString,
        },
        (connectionString) => {
          targetValidated = true;
          return createPrismaClient(connectionString);
        },
        runUserCrud,
      );
      return json(result.status === "OK" ? 200 : 500, result);
    } catch (error) {
      const errorName =
        typeof error?.name === "string" &&
        /^[A-Za-z0-9_.-]{1,48}$/.test(error.name)
          ? error.name
          : "Error";
      console.error(JSON.stringify({
        event: "phase6c7_prisma_user_crud_failed",
        stage: targetValidated ? "database-test" : "target-validation",
        errorName,
      }));

      const body = {
        error: targetValidated ? "PRISMA_USER_CRUD_FAILED" : "TARGET_REJECTED",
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
      };
      return json(targetValidated ? 500 : 503, body);
    }
  },
};
