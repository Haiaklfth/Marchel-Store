const express = require("express");
const cors = require("cors");
const { createAuthMiddleware } = require("./middleware/authMiddleware");
const createProductRoutes = require("./routes/productRoutes");
const createCategoryRoutes = require("./routes/categoryRoutes");
const createAdminProductRoutes = require("./routes/adminProductRoutes");
const createAdminDashboardRoutes = require("./routes/adminDashboardRoutes");
const createAdminOrderRoutes = require("./routes/adminOrderRoutes");
const createAdminUserRoutes = require("./routes/adminUserRoutes");
const createAdminCategoryRoutes = require("./routes/adminCategoryRoutes");
const createAdminBankAccountRoutes = require("./routes/adminBankAccountRoutes");
const createAuthRoutes = require("./routes/authRoutes");
const createOrderRoutes = require("./routes/orderRoutes");
const { createUserRepository } = require("./repositories/userRepository");
const { createAuthService } = require("./services/authService");
const { createTokenService } = require("./services/tokenService");
const { createAuthController } = require("./controllers/authController");

function createApp({
  prisma,
  jwtSecret,
  frontendUrl,
  nodeEnv,
  productQueryDiagnostics,
}) {
  if (!prisma) {
    throw new Error("Prisma Client wajib dikonfigurasi.");
  }
  if (typeof jwtSecret !== "string" || jwtSecret.trim() === "") {
    throw new Error("JWT_SECRET wajib dikonfigurasi.");
  }
  if (
    nodeEnv === "production" &&
    (typeof frontendUrl !== "string" || frontendUrl.trim() === "")
  ) {
    throw new Error("FRONTEND_URL wajib dikonfigurasi pada production.");
  }

  const app = express();
  const userRepository = createUserRepository(prisma);
  const tokenService = createTokenService({ jwtSecret });
  const authService = createAuthService({ userRepository, tokenService });
  const auth = createAuthMiddleware({ userRepository, tokenService });
  const authController = createAuthController({ authService, auth, nodeEnv });

  app.use(
    cors({
      origin: frontendUrl?.trim() || "http://localhost:5173",
      credentials: true,
    }),
  );
  app.use(express.json());

  app.use("/api/auth", createAuthRoutes({ auth, controller: authController }));
  app.use("/api/orders", createOrderRoutes({ prisma, auth }));
  app.use(
    "/api/admin/dashboard",
    createAdminDashboardRoutes({ prisma, auth }),
  );
  app.use("/api/admin/orders", createAdminOrderRoutes({ prisma, auth }));
  app.use("/api/admin/users", createAdminUserRoutes({ prisma, auth }));
  app.use(
    "/api/admin/bank-accounts",
    createAdminBankAccountRoutes({ prisma, auth }),
  );
  app.use(
    "/api/admin/categories",
    createAdminCategoryRoutes({ prisma, auth }),
  );
  app.use("/api/admin/products", createAdminProductRoutes({ prisma, auth }));
  app.use(
    "/api/products",
    createProductRoutes({ prisma, nodeEnv, productQueryDiagnostics }),
  );
  app.use("/api/categories", createCategoryRoutes({ prisma }));

  app.get("/", (req, res) => {
    res.json({
      message: "Welcome to Marchel Store API!",
    });
  });

  app.get("/api/health", (req, res) => {
    res.json({
      status: "OK",
      message: "Marchel Store backend is running!",
    });
  });

  app.get("/api/db-check", async (req, res) => {
    console.log("[db-check] request-start");
    let queryStartedAt;

    try {
      console.log("[db-check] query-start");
      queryStartedAt = Date.now();

      await prisma.$queryRaw`SELECT 1`;

      console.log(
        `[db-check] query-success durationMs=${Date.now() - queryStartedAt}`,
      );

      res.json({
        status: "OK",
        message: "Database connected successfully!",
      });
    } catch (error) {
      const errorName = error instanceof Error ? error.name : "UnknownError";

      console.error(
        `[db-check] query-error durationMs=${Date.now() - queryStartedAt} error=${errorName}`,
      );

      res.status(500).json({
        status: "ERROR",
        message: "Database connection failed!",
      });
    }
  });

  return app;
}

module.exports = createApp;
