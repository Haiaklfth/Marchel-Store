const assert = require("node:assert/strict");
const test = require("node:test");

const createAdminOrderRoutes = require("../src/routes/adminOrderRoutes");

function invoke({ id, status }) {
  const calls = { findUnique: 0, updateMany: 0 };
  const prisma = {
    order: {
      async findUnique() {
        calls.findUnique += 1;
        return null;
      },
      async updateMany() {
        calls.updateMany += 1;
        return { count: 1 };
      },
    },
  };
  const auth = {
    requireAuth(req, res, next) { req.user = { sub: "admin-1", role: "ADMIN" }; next(); },
    requireAdmin(req, res, next) { next(); },
  };
  const router = createAdminOrderRoutes({ prisma, auth });

  return new Promise((resolve, reject) => {
    const url = `/${id}/status`;
    const req = { method: "PATCH", url, originalUrl: url, params: {}, body: { status } };
    const res = {
      statusCode: 200,
      status(code) { this.statusCode = code; return this; },
      json(body) { this.body = body; resolve({ response: this, calls }); return this; },
    };
    router.handle(req, res, (error) => reject(error || new Error("Route did not respond.")));
  });
}

test("admin order status endpoint returns 400 for invalid input without querying", async () => {
  const { response, calls } = await invoke({ id: "order-1", status: "MADE_UP" });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.status, "ERROR");
  assert.equal(calls.findUnique, 0);
  assert.equal(calls.updateMany, 0);
});

test("admin order status endpoint returns 404 for a missing order", async () => {
  const { response, calls } = await invoke({ id: "missing-order", status: "PAID" });

  assert.equal(response.statusCode, 404);
  assert.equal(response.body.status, "ERROR");
  assert.equal(calls.findUnique, 1);
  assert.equal(calls.updateMany, 0);
});
