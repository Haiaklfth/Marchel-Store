import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import createApp from "./app.js";
import prismaClientModule from "./prismaClient.js";

const { createPrismaClient } = prismaClientModule;

let workerHandlerPromise;

function validateWorkerEnv(env) {
  if (!env || typeof env !== "object") {
    throw new Error("Cloudflare Worker environment wajib dikonfigurasi.");
  }

  if (
    !env.HYPERDRIVE ||
    typeof env.HYPERDRIVE.connectionString !== "string" ||
    env.HYPERDRIVE.connectionString.trim() === ""
  ) {
    throw new Error(
      "Cloudflare Hyperdrive binding HYPERDRIVE.connectionString wajib dikonfigurasi.",
    );
  }

  if (typeof env.JWT_SECRET !== "string" || env.JWT_SECRET.trim() === "") {
    throw new Error("Cloudflare secret JWT_SECRET wajib dikonfigurasi.");
  }
}

function createWorkerHandler(env) {
  validateWorkerEnv(env);

  const prisma = createPrismaClient(env.HYPERDRIVE.connectionString);
  const app = createApp({
    prisma,
    jwtSecret: env.JWT_SECRET,
    frontendUrl: env.FRONTEND_URL,
    nodeEnv: env.NODE_ENV || "production",
    productQueryDiagnostics: env.PRODUCT_QUERY_DIAGNOSTICS,
  });
  const server = createServer(app);

  return httpServerHandler(server);
}

function getWorkerHandler(env) {
  if (!workerHandlerPromise) {
    const initializationPromise = Promise.resolve().then(() =>
      createWorkerHandler(env),
    );

    let cachedPromise;
    cachedPromise = initializationPromise.catch((error) => {
      if (workerHandlerPromise === cachedPromise) {
        workerHandlerPromise = undefined;
      }

      throw error;
    });
    workerHandlerPromise = cachedPromise;
  }

  return workerHandlerPromise;
}

const worker = {
  async fetch(request, env, ctx) {
    const handler = await getWorkerHandler(env);
    return handler.fetch(request, env, ctx);
  },
};

export default worker;
