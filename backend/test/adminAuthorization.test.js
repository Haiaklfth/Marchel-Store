const assert = require("node:assert/strict");
const test = require("node:test");

const createAdminBankAccountRoutes = require("../src/routes/adminBankAccountRoutes");
const createAdminCategoryRoutes = require("../src/routes/adminCategoryRoutes");
const createAdminDashboardRoutes = require("../src/routes/adminDashboardRoutes");
const createAdminOrderRoutes = require("../src/routes/adminOrderRoutes");
const createAdminProductRoutes = require("../src/routes/adminProductRoutes");
const createAdminUserRoutes = require("../src/routes/adminUserRoutes");

const surfaces = [
  { name: "dashboard", create: (auth) => createAdminDashboardRoutes({ auth }), url: "/stats" },
  { name: "products", create: (auth) => createAdminProductRoutes({ auth }), url: "/" },
  { name: "categories", create: (auth) => createAdminCategoryRoutes({ auth }), url: "/" },
  { name: "orders", create: (auth) => createAdminOrderRoutes({ auth }), url: "/" },
  { name: "bank accounts", create: (auth) => createAdminBankAccountRoutes({ auth }), url: "/" },
  { name: "users", create: (auth) => createAdminUserRoutes({ auth }), url: "/" },
];

function createAuth(role) {
  return {
    requireAuth(req, res, next) {
      if (!role) {
        return res.status(401).json({ status: "ERROR", message: "Autentikasi diperlukan." });
      }
      req.user = { sub: "test-user", role };
      return next();
    },
    requireAdmin(req, res, next) {
      if (req.user?.role !== "ADMIN") {
        return res.status(403).json({ status: "ERROR", message: "Akses khusus admin diperlukan." });
      }
      return next();
    },
  };
}

function invoke(surface, role) {
  const router = surface.create(createAuth(role));
  return new Promise((resolve, reject) => {
    const req = { method: "GET", url: surface.url, originalUrl: surface.url, params: {} };
    const res = {
      statusCode: 200,
      status(code) { this.statusCode = code; return this; },
      json(body) { this.body = body; resolve(this); return this; },
    };
    router.handle(req, res, (error) => reject(error || new Error("Route did not respond.")));
  });
}

test("every admin API surface rejects anonymous and CUSTOMER requests", async () => {
  for (const surface of surfaces) {
    const anonymous = await invoke(surface, null);
    assert.equal(anonymous.statusCode, 401, `${surface.name}: anonymous`);

    const customer = await invoke(surface, "CUSTOMER");
    assert.equal(customer.statusCode, 403, `${surface.name}: CUSTOMER`);
  }
});
