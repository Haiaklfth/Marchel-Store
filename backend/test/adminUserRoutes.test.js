const assert = require("node:assert/strict");
const test = require("node:test");

const createAdminUserRoutes = require("../src/routes/adminUserRoutes");

const USER_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
};

function createMockPrisma({
  targetUser,
  adminCount = 2,
  transactionError,
} = {}) {
  const calls = {
    findUnique: [],
    count: [],
    update: [],
    transactions: [],
  };

  const transaction = {
    user: {
      findUnique: async (args) => {
        calls.findUnique.push(args);
        assert.deepEqual(args.select, USER_SELECT);
        return targetUser;
      },
      count: async (args) => {
        calls.count.push(args);
        return adminCount;
      },
      update: async (args) => {
        calls.update.push(args);
        assert.deepEqual(args.select, USER_SELECT);
        return {
          ...targetUser,
          role: args.data.role,
        };
      },
    },
  };

  return {
    calls,
    async $transaction(callback, options) {
      calls.transactions.push(options);
      assert.equal(options.isolationLevel, "Serializable");
      if (transactionError) throw transactionError;
      return callback(transaction);
    },
  };
}

function createAuth(role, userId = "admin-1") {
  return {
    requireAuth(req, res, next) {
      req.user = { sub: userId, role };
      next();
    },
    requireAdmin(req, res, next) {
      if (req.user.role !== "ADMIN") {
        return res.status(403).json({
          status: "ERROR",
          message: "Akses khusus admin diperlukan.",
        });
      }
      next();
    },
  };
}

function invokeRoleRoute({ prisma, role = "ADMIN", userId, targetId, body }) {
  const router = createAdminUserRoutes({
    prisma,
    auth: createAuth(role, userId),
  });

  return new Promise((resolve, reject) => {
    const req = {
      method: "PATCH",
      url: `/${targetId}/role`,
      originalUrl: `/${targetId}/role`,
      params: {},
      body,
    };
    const res = {
      statusCode: 200,
      body: undefined,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(value) {
        this.body = value;
        resolve(this);
        return this;
      },
    };

    router.handle(req, res, (error) => {
      if (error) reject(error);
      else reject(new Error("Route did not send a response."));
    });
  });
}

function user(role, id = "target-1") {
  return {
    id,
    name: "Test User",
    email: "test@example.com",
    role,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  };
}

test("ADMIN dapat mengubah CUSTOMER menjadi ADMIN", async () => {
  const prisma = createMockPrisma({ targetUser: user("CUSTOMER") });

  const response = await invokeRoleRoute({
    prisma,
    targetId: "target-1",
    body: { role: "ADMIN" },
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.data.role, "ADMIN");
  assert.deepEqual(prisma.calls.update[0].data, { role: "ADMIN" });
});

test("ADMIN dapat menurunkan ADMIN jika masih ada ADMIN lain", async () => {
  const prisma = createMockPrisma({
    targetUser: user("ADMIN"),
    adminCount: 2,
  });

  const response = await invokeRoleRoute({
    prisma,
    targetId: "target-1",
    body: { role: "CUSTOMER" },
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.data.role, "CUSTOMER");
  assert.deepEqual(prisma.calls.count[0], { where: { role: "ADMIN" } });
});

test("ADMIN tidak dapat mengubah role akun sendiri", async () => {
  const prisma = createMockPrisma({
    targetUser: user("ADMIN", "admin-1"),
  });

  const response = await invokeRoleRoute({
    prisma,
    userId: "admin-1",
    targetId: "admin-1",
    body: { role: "CUSTOMER" },
  });

  assert.equal(response.statusCode, 400);
  assert.match(response.body.message, /sedang digunakan/);
  assert.equal(prisma.calls.update.length, 0);
});

test("ADMIN terakhir tidak dapat diturunkan menjadi CUSTOMER", async () => {
  const prisma = createMockPrisma({
    targetUser: user("ADMIN"),
    adminCount: 1,
  });

  const response = await invokeRoleRoute({
    prisma,
    targetId: "target-1",
    body: { role: "CUSTOMER" },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.body.message, /ADMIN terakhir/);
  assert.equal(prisma.calls.update.length, 0);
});

test("CUSTOMER tidak dapat mengakses endpoint perubahan role", async () => {
  const prisma = createMockPrisma({ targetUser: user("CUSTOMER") });

  const response = await invokeRoleRoute({
    prisma,
    role: "CUSTOMER",
    targetId: "target-1",
    body: { role: "ADMIN" },
  });

  assert.equal(response.statusCode, 403);
  assert.equal(prisma.calls.transactions.length, 0);
});

test("user tidak ditemukan menghasilkan HTTP 404", async () => {
  const prisma = createMockPrisma({ targetUser: null });

  const response = await invokeRoleRoute({
    prisma,
    targetId: "missing-user",
    body: { role: "ADMIN" },
  });

  assert.equal(response.statusCode, 404);
  assert.equal(response.body.message, "Pengguna tidak ditemukan.");
});

test("role tidak valid menghasilkan HTTP 400", async () => {
  const prisma = createMockPrisma({ targetUser: user("CUSTOMER") });

  const response = await invokeRoleRoute({
    prisma,
    targetId: "target-1",
    body: { role: "OWNER" },
  });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.message, "Role pengguna tidak valid.");
  assert.equal(prisma.calls.transactions.length, 0);
});

test("role yang sama tidak menjalankan UPDATE", async () => {
  const prisma = createMockPrisma({ targetUser: user("CUSTOMER") });

  const response = await invokeRoleRoute({
    prisma,
    targetId: "target-1",
    body: { role: "CUSTOMER" },
  });

  assert.equal(response.statusCode, 200);
  assert.equal(prisma.calls.update.length, 0);
  assert.equal(response.body.data.role, "CUSTOMER");
});

test("response tidak memuat password", async () => {
  const prisma = createMockPrisma({ targetUser: user("CUSTOMER") });

  const response = await invokeRoleRoute({
    prisma,
    targetId: "target-1",
    body: { role: "ADMIN" },
  });

  assert.deepEqual(Object.keys(response.body.data).sort(), [
    "createdAt",
    "email",
    "id",
    "name",
    "role",
  ]);
  assert.equal("password" in response.body.data, false);
});

test("konflik transaksi P2034 menghasilkan HTTP 409", async () => {
  const conflict = Object.assign(new Error("serialization conflict"), {
    code: "P2034",
  });
  const prisma = createMockPrisma({ transactionError: conflict });

  const response = await invokeRoleRoute({
    prisma,
    targetId: "target-1",
    body: { role: "ADMIN" },
  });

  assert.equal(response.statusCode, 409);
  assert.equal(
    response.body.message,
    "Perubahan role bertabrakan. Silakan coba lagi.",
  );
});
