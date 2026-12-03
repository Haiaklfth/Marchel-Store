const assert = require("node:assert/strict");
const test = require("node:test");

const createOrderRoutes = require("../src/routes/orderRoutes");

const activeAccount = {
  bankName: "Verified Merchant Bank",
  accountHolder: "Marchel Store",
  accountNumber: "1234567890",
};

function createOrderRecord(data) {
  return {
    id: "order-1",
    userId: data.userId || "customer-1",
    status: "PENDING",
    total: data.total,
    paymentMethod: data.paymentMethod,
    transferAccountSnapshot: data.transferAccountSnapshot ?? null,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    user: { name: "Test Customer", email: "customer@example.com" },
    items: [{
      id: "item-1",
      productId: "product-1",
      name: "Test Product",
      image: null,
      quantity: 1,
      price: 100000,
      product: { name: "Test Product", image: null },
    }],
  };
}

function createMockPrisma({ bankAccounts = [], initialOrder = null } = {}) {
  const calls = {
    transactions: 0,
    bankFindMany: 0,
    orderCreate: [],
    orderFindFirst: [],
    stockUpdates: 0,
  };
  let storedOrder = initialOrder;
  const transaction = {
    product: {
      findMany: async () => [{ id: "product-1", price: 100000, stock: 5 }],
      updateMany: async () => { calls.stockUpdates += 1; return { count: 1 }; },
    },
    bankAccount: {
      findMany: async () => {
        calls.bankFindMany += 1;
        return bankAccounts.map((account) => ({ ...account }));
      },
    },
    order: {
      create: async ({ data }) => {
        calls.orderCreate.push(data);
        storedOrder = createOrderRecord({
          ...data,
          transferAccountSnapshot: data.transferAccountSnapshot
            ? structuredClone(data.transferAccountSnapshot)
            : null,
        });
        return storedOrder;
      },
    },
  };

  const prisma = {
    async $transaction(callback) {
      calls.transactions += 1;
      return callback(transaction);
    },
    order: {
      findMany: async () => storedOrder ? [storedOrder] : [],
      findFirst: async ({ where }) => {
        calls.orderFindFirst.push(where);
        return storedOrder?.id === where.id && storedOrder?.userId === where.userId
          ? storedOrder
          : null;
      },
    },
  };

  return { prisma, calls, getStoredOrder: () => storedOrder };
}

function createAuth(userId = "customer-1") {
  return {
    requireAuth(req, res, next) { req.user = { sub: userId, role: "CUSTOMER" }; next(); },
  };
}

function invoke({ prisma, userId, method, url, body }) {
  const router = createOrderRoutes({ prisma, auth: createAuth(userId) });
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

function checkoutPayload(paymentMethod) {
  return {
    items: [{ productId: "product-1", quantity: 1 }],
    shippingId: "regular",
    paymentMethod,
    name: "Test Customer",
    phone: "08123456789",
    address: "Test Street",
    city: "Jakarta",
    postalCode: "12345",
  };
}

test("transfer order snapshots all active account details atomically", async () => {
  const accounts = [activeAccount, { ...activeAccount, bankName: "Second Bank", accountNumber: "009900" }];
  const { prisma, calls, getStoredOrder } = createMockPrisma({ bankAccounts: accounts });
  const response = await invoke({
    prisma,
    method: "POST",
    url: "/",
    body: { ...checkoutPayload("transfer"), transferAccountSnapshot: [{ bankName: "untrusted" }] },
  });

  assert.equal(response.statusCode, 201);
  assert.equal(response.body.data.status, "PENDING");
  assert.equal(response.body.data.paymentMethod, "transfer");
  assert.deepEqual(response.body.data.transferAccountSnapshot, accounts);
  assert.deepEqual(calls.orderCreate[0].transferAccountSnapshot, accounts);
  assert.equal(calls.stockUpdates, 1);
  assert.deepEqual(Object.keys(getStoredOrder().transferAccountSnapshot[0]).sort(), [
    "accountHolder", "accountNumber", "bankName",
  ]);
});

for (const paymentMethod of ["cod", "ewallet"]) {
  test(`${paymentMethod} ditolak sebelum transaksi, order, atau pengurangan stok`, async () => {
    const { prisma, calls } = createMockPrisma({ bankAccounts: [activeAccount] });
    const response = await invoke({ prisma, method: "POST", url: "/", body: checkoutPayload(paymentMethod) });
    assert.equal(response.statusCode, 400);
    assert.match(response.body.message, /Metode pembayaran tidak valid/);
    assert.equal(calls.transactions, 0);
    assert.equal(calls.orderCreate.length, 0);
    assert.equal(calls.stockUpdates, 0);
    assert.equal(calls.bankFindMany, 0);
  });
}

test("transfer ditolak tanpa rekening aktif sebelum order dibuat", async () => {
  const { prisma, calls } = createMockPrisma();
  const response = await invoke({ prisma, method: "POST", url: "/", body: checkoutPayload("transfer") });
  assert.equal(response.statusCode, 409);
  assert.match(response.body.message, /rekening merchant aktif/);
  assert.equal(calls.orderCreate.length, 0);
  assert.equal(calls.stockUpdates, 0);
});

test("pelanggan hanya dapat mengambil order miliknya, termasuk order lama bernilai null", async () => {
  const oldOrder = createOrderRecord({ total: 100000, paymentMethod: null });
  oldOrder.id = "old-order";
  oldOrder.userId = "customer-1";
  oldOrder.paymentMethod = null;
  oldOrder.transferAccountSnapshot = null;
  const { prisma, calls } = createMockPrisma({ initialOrder: oldOrder });

  const ownOrder = await invoke({ prisma, method: "GET", url: "/old-order" });
  assert.equal(ownOrder.statusCode, 200);
  assert.equal(ownOrder.body.data.paymentMethod, null);
  assert.equal(ownOrder.body.data.transferAccountSnapshot, null);

  const otherOrder = await invoke({ prisma, userId: "customer-2", method: "GET", url: "/old-order" });
  assert.equal(otherOrder.statusCode, 404);
  assert.deepEqual(calls.orderFindFirst[1], { id: "old-order", userId: "customer-2" });
});

test("snapshot order lama tetap sama setelah rekening diedit dan dinonaktifkan", async () => {
  const account = { ...activeAccount };
  const { prisma, getStoredOrder } = createMockPrisma({ bankAccounts: [account] });
  const created = await invoke({ prisma, method: "POST", url: "/", body: checkoutPayload("transfer") });
  const snapshotAtCreation = structuredClone(created.body.data.transferAccountSnapshot);

  account.accountNumber = "changed-later";
  account.isActive = false;
  const reloaded = await invoke({ prisma, method: "GET", url: "/order-1" });
  assert.deepEqual(reloaded.body.data.transferAccountSnapshot, snapshotAtCreation);
  assert.equal(getStoredOrder().transferAccountSnapshot[0].accountNumber, "1234567890");
});
