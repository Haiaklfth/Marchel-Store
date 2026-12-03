const assert = require("node:assert/strict");
const test = require("node:test");

const createAdminBankAccountRoutes = require("../src/routes/adminBankAccountRoutes");

function createMockPrisma(accounts = []) {
  const calls = { findMany: 0, findUnique: 0, create: [], update: [] };
  const records = new Map(accounts.map((account) => [account.id, { ...account }]));
  let nextId = 1;

  const prisma = {
    bankAccount: {
      findMany: async () => {
        calls.findMany += 1;
        return [...records.values()];
      },
      findUnique: async ({ where }) => {
        calls.findUnique += 1;
        return records.get(where.id) || null;
      },
      create: async ({ data }) => {
        calls.create.push(data);
        const account = {
          id: `bank-${nextId++}`,
          ...data,
          createdAt: new Date("2026-01-01T00:00:00.000Z"),
          updatedAt: new Date("2026-01-01T00:00:00.000Z"),
        };
        records.set(account.id, account);
        return account;
      },
      update: async ({ where, data }) => {
        calls.update.push({ where, data });
        const current = records.get(where.id);
        if (!current) throw Object.assign(new Error("missing"), { code: "P2025" });
        const account = { ...current, ...data };
        records.set(account.id, account);
        return account;
      },
    },
  };

  return { prisma, calls, records };
}

function createAuth(role = "ADMIN") {
  return {
    requireAuth(req, res, next) {
      req.user = { sub: "user-1", role };
      next();
    },
    requireAdmin(req, res, next) {
      if (req.user.role !== "ADMIN") {
        return res.status(403).json({ status: "ERROR", message: "Akses khusus admin diperlukan." });
      }
      return next();
    },
  };
}

function invoke({ prisma, role, method, url, body }) {
  const router = createAdminBankAccountRoutes({ prisma, auth: createAuth(role) });
  return new Promise((resolve, reject) => {
    const req = { method, url, originalUrl: url, body };
    const res = {
      statusCode: 200,
      status(code) { this.statusCode = code; return this; },
      json(value) { this.body = value; resolve(this); return this; },
    };
    router.handle(req, res, (error) => {
      if (error) reject(error);
      else reject(new Error("Route did not send a response."));
    });
  });
}

const validAccount = {
  bankName: "Verified Merchant Bank",
  accountHolder: "Marchel Store",
  accountNumber: "1234567890",
};

test("ADMIN dapat menambah, mengedit, mengaktifkan, dan menonaktifkan rekening", async () => {
  const { prisma, calls } = createMockPrisma();
  const created = await invoke({ prisma, method: "POST", url: "/", body: validAccount });
  assert.equal(created.statusCode, 201);
  assert.equal(created.body.data.isActive, false);

  const id = created.body.data.id;
  const edited = await invoke({
    prisma,
    method: "PATCH",
    url: `/${id}`,
    body: { bankName: "Updated Merchant Bank", isActive: true },
  });
  assert.equal(edited.statusCode, 200);
  assert.equal(edited.body.data.isActive, true);

  const deactivated = await invoke({ prisma, method: "DELETE", url: `/${id}` });
  assert.equal(deactivated.statusCode, 200);
  assert.equal(deactivated.body.data.isActive, false);
  assert.equal(calls.update.length, 2);
});

test("CUSTOMER tidak dapat membaca atau mengubah rekening admin", async () => {
  const { prisma, calls } = createMockPrisma();
  const response = await invoke({
    prisma,
    role: "CUSTOMER",
    method: "POST",
    url: "/",
    body: validAccount,
  });
  assert.equal(response.statusCode, 403);
  assert.equal(calls.create.length, 0);
});

test("validasi menolak field wajib kosong dan status bukan boolean", async () => {
  const { prisma, calls } = createMockPrisma();
  const response = await invoke({
    prisma,
    method: "POST",
    url: "/",
    body: { ...validAccount, accountHolder: " ", isActive: "true" },
  });
  assert.equal(response.statusCode, 400);
  assert.equal(calls.create.length, 0);
});

test("GET database error tetap generik dan log diagnostik tidak memuat detail sensitif", async () => {
  const messages = [];
  const originalConsoleError = console.error;
  console.error = (...args) => messages.push(args.join(" "));

  try {
    const prisma = {
      bankAccount: {
        findMany: async () => {
          throw Object.assign(new Error("sensitive database detail"), { code: "P2021" });
        },
      },
    };
    const response = await invoke({ prisma, method: "GET", url: "/" });

    assert.equal(response.statusCode, 500);
    assert.equal(response.body.message, "Gagal mengambil data rekening bank.");
    assert.match(messages.join(" "), /operation=list.*P2021/);
    assert.doesNotMatch(messages.join(" "), /sensitive database detail/);
  } finally {
    console.error = originalConsoleError;
  }
});

test("POST database error tetap generik dan log diagnostik tidak memuat detail sensitif", async () => {
  const messages = [];
  const originalConsoleError = console.error;
  console.error = (...args) => messages.push(args.join(" "));

  try {
    const prisma = {
      bankAccount: {
        create: async () => {
          throw Object.assign(new Error("sensitive database detail"), { code: "P2021" });
        },
      },
    };
    const response = await invoke({
      prisma,
      method: "POST",
      url: "/",
      body: validAccount,
    });

    assert.equal(response.statusCode, 500);
    assert.equal(response.body.message, "Gagal menambahkan rekening bank.");
    assert.match(messages.join(" "), /operation=create.*P2021/);
    assert.doesNotMatch(messages.join(" "), /sensitive database detail/);
  } finally {
    console.error = originalConsoleError;
  }
});
