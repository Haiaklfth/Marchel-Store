import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import createApp from "../src/app.js";
import prismaClientModule from "../src/prismaClient.js";

const { createPrismaClient } = prismaClientModule;
const READ_ONLY_PATHS = [
  /^\/$/,
  /^\/api\/health$/,
  /^\/api\/db-check$/,
  /^\/__phase6c43\/db-identity$/,
  /^\/api\/products(?:\/[^/]+)?$/,
  /^\/api\/categories$/,
];

function safeError(error) {
  const safeField = (value, fallback) =>
    typeof value === "string" && /^[A-Za-z0-9_.-]{1,48}$/.test(value)
      ? value
      : fallback;
  return {
    name: safeField(error?.name, "Error"),
    code: safeField(error?.code, "UNAVAILABLE"),
  };
}

function json(status, body) {
  return Response.json(body, { status });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const requestId = crypto.randomUUID();
    const diagnosticId = crypto.randomUUID();

    if (!["GET", "HEAD", "OPTIONS"].includes(request.method)) {
      return json(405, { error: "METHOD_NOT_ALLOWED" });
    }
    if (!READ_ONLY_PATHS.some((pattern) => pattern.test(url.pathname))) {
      return json(404, { error: "NOT_FOUND" });
    }
    if (
      url.pathname === "/__phase6c43/db-identity" &&
      request.method !== "GET"
    ) {
      return json(405, { error: "METHOD_NOT_ALLOWED" });
    }
    if (
      url.pathname === "/__phase6c43/db-identity" &&
      env?.NODE_ENV !== "test"
    ) {
      return json(404, { error: "NOT_FOUND" });
    }
    if (
      !env?.HYPERDRIVE ||
      typeof env.HYPERDRIVE.connectionString !== "string" ||
      env.HYPERDRIVE.connectionString.trim() === ""
    ) {
      console.error(JSON.stringify({
        event: "phase6c3_initialization_failed",
        requestId,
        diagnosticId,
        error: { name: "ConfigurationError", code: "HYPERDRIVE_UNAVAILABLE" },
      }));
      return json(503, { error: "TEST_DATABASE_UNAVAILABLE" });
    }
    if (typeof env.JWT_SECRET !== "string" || env.JWT_SECRET.length === 0) {
      console.error(JSON.stringify({
        event: "phase6c3_initialization_failed",
        requestId,
        diagnosticId,
        error: { name: "ConfigurationError", code: "TEST_JWT_SECRET_UNAVAILABLE" },
      }));
      return json(503, { error: "TEST_CONFIGURATION_UNAVAILABLE" });
    }

    let prisma;
    let response;
    try {
      console.log(JSON.stringify({
        event: "phase6c3_stage_started",
        requestId,
        diagnosticId,
        stage: "client_initialization",
      }));
      prisma = createPrismaClient(env.HYPERDRIVE.connectionString);
      console.log(JSON.stringify({
        event: "phase6c3_stage_succeeded",
        requestId,
        diagnosticId,
        stage: "client_initialization",
      }));
      if (url.pathname === "/__phase6c43/db-identity") {
        const [identity] = await prisma.$queryRaw`
          SELECT
            current_database() AS database,
            current_user AS username,
            version() AS server_version,
            (
              SELECT ssl
              FROM pg_stat_ssl
              WHERE pid = pg_backend_pid()
            ) AS ssl_active
        `;
        response = json(200, {
          database: identity.database,
          username: identity.username,
          version: identity.server_version,
          sslActive: identity.ssl_active,
        });
        console.log(JSON.stringify({
          event: "phase6c3_stage_succeeded",
          requestId,
          diagnosticId,
          stage: "database_identity_query",
          status: response.status,
        }));
      } else {
        const app = createApp({
          prisma,
          jwtSecret: env.JWT_SECRET,
          frontendUrl: env.FRONTEND_URL,
          nodeEnv: env.NODE_ENV || "test",
        });
        const handler = httpServerHandler(createServer(app));
        response = await handler.fetch(request, env, ctx);
        console.log(JSON.stringify({
          event: "phase6c3_stage_succeeded",
          requestId,
          diagnosticId,
          stage: "express_dispatch",
          status: response.status,
        }));
      }
    } catch (error) {
      console.error(JSON.stringify({
        event: "phase6c3_stage_failed",
        requestId,
        diagnosticId,
        stage: prisma ? "express_dispatch" : "client_initialization",
        error: safeError(error),
      }));
      response = json(500, { error: "TEST_REQUEST_FAILED" });
    } finally {
      if (prisma) {
        const cleanup = (async () => {
          console.log(JSON.stringify({
            event: "phase6c3_cleanup_started",
            requestId,
            diagnosticId,
            stage: "prisma_disconnect",
          }));
          try {
            await prisma.$disconnect();
            console.log(JSON.stringify({
              event: "phase6c3_cleanup_succeeded",
              requestId,
              diagnosticId,
              stage: "prisma_disconnect",
            }));
          } catch (error) {
            console.error(JSON.stringify({
              event: "phase6c3_cleanup_failed",
              requestId,
              diagnosticId,
              stage: "prisma_disconnect",
              error: safeError(error),
            }));
          }
        })();
        try {
          ctx.waitUntil(cleanup);
        } catch (error) {
          console.error(JSON.stringify({
            event: "phase6c3_cleanup_scheduling_failed",
            requestId,
            diagnosticId,
            stage: "prisma_disconnect",
            error: safeError(error),
          }));
        }
      }
    }

    const headers = new Headers(response.headers);
    headers.set("x-phase6c3-request-id", requestId);
    headers.set("x-phase6c3-diagnostic-id", diagnosticId);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
