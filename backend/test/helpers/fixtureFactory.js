const bcrypt = require("bcryptjs");
const { randomUUID } = require("node:crypto");

const DEFAULT_PASSWORD = "TestPassword123!";

function requirePrisma(prisma) {
  if (!prisma || typeof prisma !== "object") {
    throw new Error("Fixture factory membutuhkan Prisma client yang diinjeksi.");
  }
}

function createFixtureFactory(prisma, { runId = randomUUID() } = {}) {
  requirePrisma(prisma);

  const prefix = `test_${String(runId).replace(/[^a-zA-Z0-9]/g, "_")}`;
  const createdIds = {
    users: [],
    categories: [],
    products: [],
    carts: [],
    cartItems: [],
    orders: [],
    orderItems: [],
  };
  let sequence = 0;

  function nextValue(label) {
    sequence += 1;
    return `${prefix}_${label}_${sequence}`;
  }

  function track(model, record) {
    if (!record || typeof record.id !== "string") {
      throw new Error(`Fixture ${model} tidak mengembalikan ID yang valid.`);
    }

    createdIds[model].push(record.id);
    return record;
  }

  async function createUser({
    role = "CUSTOMER",
    name = nextValue("user"),
    email = `${nextValue("user")}@example.test`,
    password = DEFAULT_PASSWORD,
    ...data
  } = {}) {
    return track(
      "users",
      await prisma.user.create({
        data: {
          name,
          email,
          password: await bcrypt.hash(password, 12),
          role,
          ...data,
        },
      }),
    );
  }

  async function createCustomer(options = {}) {
    return createUser({ ...options, role: "CUSTOMER" });
  }

  async function createAdmin(options = {}) {
    return createUser({ ...options, role: "ADMIN" });
  }

  async function createCategory({
    name = nextValue("category"),
    slug = nextValue("category"),
    isActive = true,
    ...data
  } = {}) {
    return track(
      "categories",
      await prisma.category.create({
        data: {
          name,
          slug,
          isActive,
          ...data,
        },
      }),
    );
  }

  async function createProduct({
    categoryId,
    name = nextValue("product"),
    description = "Integration test product",
    price = 10000,
    stock = 10,
    image = null,
    category = null,
    discount = 0,
    oldPrice = null,
    rating = 0,
    reviews = 0,
    ...data
  } = {}) {
    return track(
      "products",
      await prisma.product.create({
        data: {
          name,
          description,
          price,
          stock,
          image,
          category,
          categoryId,
          discount,
          oldPrice,
          rating,
          reviews,
          ...data,
        },
      }),
    );
  }

  async function createCart({ userId, ...data } = {}) {
    if (!userId) {
      throw new Error("Fixture Cart membutuhkan userId.");
    }

    return track(
      "carts",
      await prisma.cart.create({
        data: {
          userId,
          ...data,
        },
      }),
    );
  }

  async function createCartItem({ cartId, productId, quantity = 1, ...data } = {}) {
    if (!cartId || !productId) {
      throw new Error("Fixture CartItem membutuhkan cartId dan productId.");
    }

    return track(
      "cartItems",
      await prisma.cartItem.create({
        data: {
          cartId,
          productId,
          quantity,
          ...data,
        },
      }),
    );
  }

  async function createOrder({
    userId,
    status = "PENDING",
    total = 0,
    ...data
  } = {}) {
    if (!userId) {
      throw new Error("Fixture Order membutuhkan userId.");
    }

    return track(
      "orders",
      await prisma.order.create({
        data: {
          userId,
          status,
          total,
          ...data,
        },
      }),
    );
  }

  async function createOrderItem({
    orderId,
    productId,
    quantity = 1,
    price = 10000,
    ...data
  } = {}) {
    if (!orderId || !productId) {
      throw new Error("Fixture OrderItem membutuhkan orderId dan productId.");
    }

    return track(
      "orderItems",
      await prisma.orderItem.create({
        data: {
          orderId,
          productId,
          quantity,
          price,
          ...data,
        },
      }),
    );
  }

  async function deleteByIds(model, ids) {
    if (ids.length === 0) return;

    await prisma[model].deleteMany({
      where: { id: { in: ids } },
    });
  }

  async function cleanup() {
    const cleanupSteps = [
      ["orderItem", createdIds.orderItems],
      ["cartItem", createdIds.cartItems],
      ["order", createdIds.orders],
      ["cart", createdIds.carts],
      ["product", createdIds.products],
      ["category", createdIds.categories],
      ["user", createdIds.users],
    ];
    const errors = [];

    for (const [model, ids] of cleanupSteps) {
      try {
        await deleteByIds(model, ids);
      } catch (error) {
        errors.push(
          new Error(`Gagal membersihkan fixture ${model}.`, { cause: error }),
        );
      }
    }

    if (errors.length > 0) {
      throw new AggregateError(errors, "Cleanup fixture tidak selesai.");
    }
  }

  return {
    runId,
    prefix,
    createdIds,
    createUser,
    createCustomer,
    createAdmin,
    createCategory,
    createProduct,
    createCart,
    createCartItem,
    createOrder,
    createOrderItem,
    cleanup,
  };
}

module.exports = {
  DEFAULT_PASSWORD,
  createFixtureFactory,
};
