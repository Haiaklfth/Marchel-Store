import { createServer } from "node:http";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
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

const READY_PATH = "/__phase6c7/authz-ready";
const FIXTURE_PATH = "/__phase6c7/authz-fixture";
const FORGED_COOKIE_PATH = "/__phase6c7/authz-forged-cookie";
const CLEANUP_PATH = "/__phase6c7/authz-cleanup";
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

function json(status, body, headers = {}) {
  return Response.json(body, { status, headers });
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
    env.JWT_SECRET === "phase6c7-authz-test-secret-change-me"
  ) {
    throw new Error("Dedicated non-production test JWT secret is invalid.");
  }

  return validateSupabaseBinding({
    bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
    metadata: metadataFromEnv(env),
    connectionString: env.HYPERDRIVE.connectionString,
  });
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function validFixtureIdentity({ email, name }) {
  return (
    typeof email === "string" &&
    /^phase6c73-(customer|admin)-[0-9a-f]{32}@example\.test$/.test(email) &&
    typeof name === "string" &&
    /^PHASE6C73_(CUSTOMER|ADMIN)_[0-9a-f]{32}$/.test(name)
  );
}

export function validForgedRoleInput(input) {
  return (
    Boolean(input) &&
    validFixtureIdentity(input) &&
    /^phase6c73-customer-[0-9a-f]{32}@example\.test$/.test(input.email) &&
    /^PHASE6C73_CUSTOMER_[0-9a-f]{32}$/.test(input.name) &&
    ["ADMIN", "OWNER"].includes(input.claimRole)
  );
}

export async function createForgedRoleCookieResponse(
  input,
  { withPrisma: runWithPrisma, jwtSecret, signToken = jwt.sign },
) {
  if (!validForgedRoleInput(input)) {
    return json(400, { status: "ERROR", error: "INVALID_TEST_IDENTITY" });
  }

  return runWithPrisma(async (prisma) => {
    const user = await prisma.user.findUnique({
      where: { id: input.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        tokenVersion: true,
      },
    });
    if (
      !user ||
      user.email !== input.email ||
      user.name !== input.name ||
      user.role !== "CUSTOMER" ||
      !Number.isInteger(user.tokenVersion) ||
      user.tokenVersion < 0
    ) {
      return json(409, { status: "ERROR", error: "CUSTOMER_FIXTURE_NOT_VERIFIED" });
    }

    const token = signToken(
      { sub: user.id, role: input.claimRole, ver: user.tokenVersion },
      jwtSecret,
      { expiresIn: "1h" },
    );
    return json(
      200,
      { status: "OK", claimRole: input.claimRole },
      {
        "Set-Cookie": [
          `marchel_access_token=${encodeURIComponent(token)}`,
          "HttpOnly",
          "Path=/",
          "SameSite=Lax",
          "Max-Age=3600",
        ].join("; "),
      },
    );
  });
}

async function withPrisma(env, run) {
  return withSupabaseTestPrisma(
    {
      bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
      metadata: metadataFromEnv(env),
      connectionString: env.HYPERDRIVE.connectionString,
    },
    (connectionString) => createPrismaClient(connectionString),
    run,
  );
}

async function createFixture(request, env) {
  const input = await readJson(request);
  if (
    !input ||
    !validFixtureIdentity(input) ||
    !["CUSTOMER", "ADMIN"].includes(input.role) ||
    typeof input.password !== "string" ||
    input.password.length < 16 ||
    input.password.length > 128 ||
    !input.email.includes(`-${input.role.toLowerCase()}-`)
  ) {
    return json(400, { status: "ERROR", error: "INVALID_TEST_FIXTURE" });
  }

  return withPrisma(env, async (prisma) => {
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        password: await bcrypt.hash(input.password, 12),
        role: input.role,
      },
      select: { id: true, name: true, email: true, role: true },
    });
    return json(201, {
      status: "OK",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  });
}

async function createForgedRoleCookie(request, env) {
  const input = await readJson(request);
  return createForgedRoleCookieResponse(input, {
    withPrisma: (run) => withPrisma(env, run),
    jwtSecret: env.JWT_SECRET,
  });
}

async function cleanupFixtures(request, env) {
  const input = await readJson(request);
  if (!input || !Array.isArray(input.users) || input.users.length !== 2) {
    return json(400, { status: "ERROR", cleanupStatus: "invalid-cleanup-input" });
  }

  const identities = input.users;
  if (
    identities.some(
      (identity) =>
        !identity ||
        !validFixtureIdentity(identity) ||
        (identity.id !== "" &&
          (typeof identity.id !== "string" ||
            !/^[A-Za-z0-9_-]{1,128}$/.test(identity.id))),
    )
  ) {
    return json(400, { status: "ERROR", cleanupStatus: "invalid-cleanup-input" });
  }

  return withPrisma(env, async (prisma) => {
    const results = [];
    for (const identity of identities) {
      const user = await prisma.user.findUnique({
        where: { email: identity.email },
        select: { id: true, email: true, name: true },
      });

      if (!user) {
        results.push({ email: identity.email, status: "verified-absent" });
        continue;
      }

      if (
        user.name !== identity.name ||
        (identity.id && user.id !== identity.id)
      ) {
        results.push({
          email: identity.email,
          id: user.id,
          status: "identity-mismatch",
        });
        continue;
      }

      const deleted = await prisma.user.deleteMany({
        where: {
          id: user.id,
          email: identity.email,
          name: identity.name,
        },
      });
      if (deleted.count !== 1) {
        results.push({ email: identity.email, id: user.id, status: "delete-failed" });
        continue;
      }

      const remaining = await prisma.user.findUnique({
        where: { id: user.id },
        select: { id: true },
      });
      results.push({
        email: identity.email,
        id: user.id,
        status: remaining ? "record-remains" : "verified-deleted",
      });
    }

    const passed = results.every((result) =>
      ["verified-deleted", "verified-absent"].includes(result.status),
    );
    return json(passed ? 200 : 500, {
      status: passed ? "OK" : "ERROR",
      cleanupStatus: passed ? "verified" : "failed",
      users: results,
    });
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const helperPaths = new Set([
      READY_PATH,
      FIXTURE_PATH,
      FORGED_COOKIE_PATH,
      CLEANUP_PATH,
    ]);
    const isRolePatch =
      /^\/api\/admin\/users\/[A-Za-z0-9_-]{1,128}\/role$/.test(url.pathname);
    if (
      !helperPaths.has(url.pathname) &&
      url.pathname !== "/api/orders" &&
      url.pathname !== "/api/auth/login" &&
      url.pathname !== "/api/admin/categories" &&
      !isRolePatch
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
      if (url.pathname === FIXTURE_PATH) {
        return request.method === "POST"
          ? await createFixture(request, env)
          : json(405, { error: "METHOD_NOT_ALLOWED" });
      }
      if (url.pathname === FORGED_COOKIE_PATH) {
        return request.method === "POST"
          ? await createForgedRoleCookie(request, env)
          : json(405, { error: "METHOD_NOT_ALLOWED" });
      }
      if (url.pathname === CLEANUP_PATH) {
        return request.method === "POST"
          ? await cleanupFixtures(request, env)
          : json(405, { error: "METHOD_NOT_ALLOWED" });
      }

      if (
        (url.pathname === "/api/orders" && request.method !== "GET") ||
        (url.pathname === "/api/auth/login" && request.method !== "POST") ||
        (url.pathname === "/api/admin/categories" && request.method !== "GET") ||
        (isRolePatch && request.method !== "PATCH")
      ) {
        return json(405, { error: "METHOD_NOT_ALLOWED" });
      }

      return await withPrisma(env, async (prisma) => {
        const { httpServerHandler } = await import("cloudflare:node");
        const app = createApp({
          prisma,
          jwtSecret: env.JWT_SECRET,
          frontendUrl: "http://127.0.0.1",
          nodeEnv: "test",
        });
        const handler = httpServerHandler(createServer(app));
        return handler.fetch(request, env, ctx);
      });
    } catch (error) {
      const errorName =
        typeof error?.name === "string" &&
        /^[A-Za-z0-9_.-]{1,48}$/.test(error.name)
          ? error.name
          : "Error";
      console.error(JSON.stringify({
        event: "phase6c7_authorization_integration_failed",
        stage: targetValidated ? "authorization-test" : "target-validation",
        errorName,
      }));

      return json(targetValidated ? 500 : 503, {
        error: targetValidated
          ? "AUTHORIZATION_INTEGRATION_FAILED"
          : "TARGET_REJECTED",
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
