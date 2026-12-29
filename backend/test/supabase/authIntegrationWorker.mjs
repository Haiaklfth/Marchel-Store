import bcrypt from "bcryptjs";
import createAppModule from "../../src/app.js";
import prismaClientModule from "../../src/prismaClient.js";
import targetGuard from "./targetGuard.cjs";

const createApp = createAppModule;
const { createPrismaClient } = prismaClientModule;
const {
  APPROVED_TEST_HYPERDRIVE_ID,
  getRuntimeDatabaseClass,
  getRuntimeHostClass,
  validateSupabaseBinding,
  withSupabaseTestPrisma,
} = targetGuard;

const READY_PATH = "/__phase6c7/auth-ready";
const PASSWORD_HASH_PATH = "/__phase6c7/auth-password-hash";
const CLEANUP_PATH = "/__phase6c7/auth-cleanup";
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

function validateEnvironment(env) {
  if (
    env.NODE_ENV !== "test" ||
    env.SUPABASE_TEST_HYPERDRIVE_ID !== APPROVED_TEST_HYPERDRIVE_ID ||
    typeof env.HYPERDRIVE?.connectionString !== "string"
  ) {
    throw new Error("Supabase TEST Worker configuration is unavailable.");
  }

  if (
    typeof env.JWT_SECRET !== "string" ||
    env.JWT_SECRET.length < 32 ||
    env.JWT_SECRET === "phase6c7-auth-test-secret-change-me"
  ) {
    throw new Error("Dedicated non-production test JWT secret is invalid.");
  }

  return validateSupabaseBinding({
    bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
    metadata: metadataFromEnv(env),
    connectionString: env.HYPERDRIVE.connectionString,
  });
}

function testUserIdentity({ id, email, name }, requireId) {
  return (
    (!requireId ||
      (typeof id === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(id))) &&
    (id === undefined || id === "" ||
      (typeof id === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(id))) &&
    typeof email === "string" &&
    /^phase6c7-auth-[0-9a-f]{32}@example\.test$/.test(email) &&
    typeof name === "string" &&
    /^PHASE6C7_AUTH_[0-9a-f]{32}$/.test(name)
  );
}

async function handlePasswordHashCheck(request, env) {
  let identity;
  try {
    identity = await request.json();
  } catch {
    return json(400, { status: "ERROR", error: "INVALID_TEST_INPUT" });
  }

  if (
    !testUserIdentity(identity, true) ||
    typeof identity.password !== "string" ||
    identity.password.length < 8 ||
    identity.password.length > 128
  ) {
    return json(400, { status: "ERROR", error: "INVALID_TEST_INPUT" });
  }

  return withSupabaseTestPrisma(
    {
      bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
      metadata: metadataFromEnv(env),
      connectionString: env.HYPERDRIVE.connectionString,
    },
    (connectionString) => createPrismaClient(connectionString),
    async (prisma) => {
      const user = await prisma.user.findUnique({
        where: { id: identity.id },
        select: { id: true, email: true, name: true, password: true },
      });
      if (
        !user ||
        user.email !== identity.email ||
        user.name !== identity.name ||
        user.password === identity.password ||
        !(await bcrypt.compare(identity.password, user.password))
      ) {
        return json(500, { status: "ERROR", error: "PASSWORD_HASH_CHECK_FAILED" });
      }
      return json(200, { status: "OK", check: "password-hashing" });
    },
  );
}

async function handleCleanup(request, env) {
  let identity;
  try {
    identity = await request.json();
  } catch {
    return json(400, { status: "ERROR", cleanupStatus: "not-started" });
  }

  if (!identity || !testUserIdentity(identity, false)) {
    return json(400, { status: "ERROR", cleanupStatus: "not-started" });
  }

  return withSupabaseTestPrisma(
    {
      bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
      metadata: metadataFromEnv(env),
      connectionString: env.HYPERDRIVE.connectionString,
    },
    (connectionString) => createPrismaClient(connectionString),
    async (prisma) => {
      const ownedUser = await prisma.user.findUnique({
        where: { email: identity.email },
        select: { id: true, email: true, name: true },
      });

      if (ownedUser) {
        if (
          ownedUser.name !== identity.name ||
          (identity.id && ownedUser.id !== identity.id)
        ) {
          return json(409, {
            status: "ERROR",
            cleanupStatus: "identity-mismatch",
            recordId: ownedUser.id,
          });
        }

        const deleted = await prisma.user.deleteMany({
          where: {
            id: ownedUser.id,
            email: identity.email,
            name: identity.name,
          },
        });
        if (deleted.count !== 1) {
          return json(500, {
            status: "ERROR",
            cleanupStatus: "delete-count-mismatch",
            recordId: ownedUser.id,
          });
        }
      }

      const remaining = await prisma.user.findUnique({
        where: { email: identity.email },
        select: { id: true },
      });
      if (remaining) {
        return json(500, {
          status: "ERROR",
          cleanupStatus: "record-remains",
          recordId: remaining.id,
        });
      }

      return json(200, {
        status: "OK",
        cleanupStatus: ownedUser ? "verified-deleted" : "verified-absent",
        ...(ownedUser ? { recordId: ownedUser.id } : {}),
      });
    },
  );
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (
      url.pathname !== READY_PATH &&
      url.pathname !== PASSWORD_HASH_PATH &&
      url.pathname !== CLEANUP_PATH &&
      !url.pathname.startsWith("/api/auth/")
    ) {
      return json(404, { error: "NOT_FOUND" });
    }

    let targetValidated = false;
    try {
      validateEnvironment(env);
      targetValidated = true;

      if (url.pathname === READY_PATH) {
        return request.method === "GET"
          ? json(200, { status: "READY" })
          : json(405, { error: "METHOD_NOT_ALLOWED" });
      }

      if (url.pathname === PASSWORD_HASH_PATH) {
        return request.method === "POST"
          ? await handlePasswordHashCheck(request, env)
          : json(405, { error: "METHOD_NOT_ALLOWED" });
      }

      if (url.pathname === CLEANUP_PATH) {
        return request.method === "POST"
          ? await handleCleanup(request, env)
          : json(405, { error: "METHOD_NOT_ALLOWED" });
      }

      if (!["GET", "POST"].includes(request.method)) {
        return json(405, { error: "METHOD_NOT_ALLOWED" });
      }

      return await withSupabaseTestPrisma(
        {
          bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
          metadata: metadataFromEnv(env),
          connectionString: env.HYPERDRIVE.connectionString,
        },
        (connectionString) => createPrismaClient(connectionString),
        async (prisma) => {
          const { httpServerHandler } = await import("cloudflare:node");
          const app = createApp({
            prisma,
            jwtSecret: env.JWT_SECRET,
            frontendUrl: "http://127.0.0.1",
            nodeEnv: "test",
          });
          const handler = httpServerHandler(
            (await import("node:http")).createServer(app),
          );
          return handler.fetch(request, env, ctx);
        },
      );
    } catch (error) {
      const errorName =
        typeof error?.name === "string" &&
        /^[A-Za-z0-9_.-]{1,48}$/.test(error.name)
          ? error.name
          : "Error";
      console.error(JSON.stringify({
        event: "phase6c7_auth_integration_failed",
        stage: targetValidated ? "authentication-test" : "target-validation",
        errorName,
      }));

      return json(targetValidated ? 500 : 503, {
        error: targetValidated ? "AUTH_INTEGRATION_FAILED" : "TARGET_REJECTED",
        ...(!targetValidated
          ? {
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
            }
          : {}),
      });
    }
  },
};
