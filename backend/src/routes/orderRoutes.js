const express = require("express");

const shippingOptions = {
  regular: { id: "regular", name: "Reguler", estimate: "2–4 hari", price: 15000 },
  express: { id: "express", name: "Express", estimate: "1–2 hari", price: 25000 },
  "same-day": { id: "same-day", name: "Same Day", estimate: "Hari ini", price: 35000 },
};

const paymentMethods = new Set(["transfer"]);

function serializeOrder(order, { includeTransferInstructions = false } = {}) {
  const serialized = {
    id: order.id,
    status: order.status,
    total: Number(order.total),
    paymentMethod: order.paymentMethod ?? null,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    customer: order.user
      ? {
          name: order.user.name,
          email: order.user.email,
          ...(order.customerSnapshot || {}),
        }
      : order.customerSnapshot ?? undefined,
    shipping: order.shippingSnapshot ?? null,
    shippingCost:
      order.shippingCost == null ? null : Number(order.shippingCost),
    items: order.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      name: item.product.name,
      image: item.product.image,
      quantity: item.quantity,
      price: Number(item.price),
    })),
  };

  if (includeTransferInstructions && order.paymentMethod === "transfer") {
    serialized.transferAccountSnapshot = order.transferAccountSnapshot ?? null;
  } else if (includeTransferInstructions) {
    serialized.transferAccountSnapshot = null;
  }
  return serialized;
}

function orderInclude() {
  return {
    user: { select: { name: true, email: true } },
    items: {
      select: {
        id: true,
        productId: true,
        quantity: true,
        price: true,
        product: { select: { name: true, image: true } },
      },
    },
  };
}

function validateCheckout(body) {
  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0 || items.length > 100) {
    return "Keranjang pesanan tidak valid.";
  }

  for (const item of items) {
    if (
      typeof item?.productId !== "string" ||
      !item.productId.trim() ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 100
    ) {
      return "Produk dan jumlah pesanan tidak valid.";
    }
  }

  if (
    typeof body.shippingId !== "string" ||
    !Object.prototype.hasOwnProperty.call(shippingOptions, body.shippingId)
  ) {
    return "Pilihan pengiriman tidak valid.";
  }

  if (
    typeof body.paymentMethod !== "string" ||
    !paymentMethods.has(body.paymentMethod)
  ) {
    return "Metode pembayaran tidak valid.";
  }

  const requiredFields = ["name", "phone", "address", "city", "postalCode"];
  for (const field of requiredFields) {
    if (typeof body[field] !== "string" || body[field].trim().length === 0) {
      return "Data penerima belum lengkap.";
    }
  }

  return null;
}

function createOrderRoutes({ prisma, auth }) {
  const router = express.Router();
  router.use(auth.requireAuth);

  router.post("/", async (req, res) => {
  const validationError = validateCheckout(req.body || {});
  if (validationError) {
    return res.status(400).json({ status: "ERROR", message: validationError });
  }

  const quantities = new Map();
  for (const item of req.body.items) {
    quantities.set(
      item.productId,
      (quantities.get(item.productId) || 0) + item.quantity,
    );
  }

  try {
    const order = await prisma.$transaction(async (transaction) => {
      const products = await transaction.product.findMany({
        where: {
          id: { in: [...quantities.keys()] },
          categoryRef: { isActive: true },
        },
        select: { id: true, price: true, stock: true },
      });

      if (products.length !== quantities.size) {
        const error = new Error("Satu atau beberapa produk tidak ditemukan.");
        error.statusCode = 404;
        throw error;
      }

      let subtotal = 0;
      for (const product of products) {
        const quantity = quantities.get(product.id);
        if (product.stock < quantity) {
          const error = new Error("Stok produk tidak mencukupi.");
          error.statusCode = 409;
          throw error;
        }
        subtotal += Number(product.price) * quantity;
      }

      const shipping = shippingOptions[req.body.shippingId];
      const shippingCost = shipping.price;
      const total = subtotal + shippingCost;
      const customerSnapshot = {
        name: req.body.name.trim(),
        phone: req.body.phone.trim(),
        address: req.body.address.trim(),
        city: req.body.city.trim(),
        postalCode: req.body.postalCode.trim(),
        notes: typeof req.body.notes === "string" ? req.body.notes.trim() : "",
      };
      let transferAccountSnapshot = null;

      if (req.body.paymentMethod === "transfer") {
        const activeBankAccounts = await transaction.bankAccount.findMany({
          where: { isActive: true },
          orderBy: [{ createdAt: "asc" }, { id: "asc" }],
          select: {
            bankName: true,
            accountHolder: true,
            accountNumber: true,
          },
        });

        if (activeBankAccounts.length === 0) {
          const error = new Error(
            "Transfer bank belum tersedia karena belum ada rekening merchant aktif.",
          );
          error.statusCode = 409;
          throw error;
        }

        transferAccountSnapshot = activeBankAccounts.map((account) => ({
          bankName: account.bankName,
          accountHolder: account.accountHolder,
          accountNumber: account.accountNumber,
        }));
      }

      const createdOrder = await transaction.order.create({
        data: {
          userId: req.user.sub,
          total,
          paymentMethod: req.body.paymentMethod,
          customerSnapshot,
          shippingSnapshot: shipping,
          shippingCost,
          ...(transferAccountSnapshot
            ? { transferAccountSnapshot }
            : {}),
          items: {
            create: products.map((product) => ({
              productId: product.id,
              quantity: quantities.get(product.id),
              price: product.price,
            })),
          },
        },
        include: orderInclude(),
      });

      for (const product of products) {
        const updated = await transaction.product.updateMany({
          where: {
            id: product.id,
            stock: { gte: quantities.get(product.id) },
          },
          data: { stock: { decrement: quantities.get(product.id) } },
        });
        if (updated.count !== 1) {
          const error = new Error("Stok berubah. Silakan coba lagi.");
          error.statusCode = 409;
          throw error;
        }
      }

      return createdOrder;
    });

    return res.status(201).json({
      status: "OK",
      data: serializeOrder(order, { includeTransferInstructions: true }),
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        status: "ERROR",
        message: error.message,
      });
    }
    console.error("Gagal membuat pesanan:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Pesanan gagal dibuat.",
    });
  }
  });

  router.get("/", async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.sub },
      orderBy: { createdAt: "desc" },
      include: orderInclude(),
    });

    return res.json({
      status: "OK",
      total: orders.length,
      data: orders.map((order) => serializeOrder(order)),
    });
  } catch (error) {
    console.error("Gagal mengambil riwayat pesanan:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil riwayat pesanan.",
    });
  }
  });

  router.get("/:id", async (req, res) => {
    if (typeof req.params.id !== "string" || req.params.id.trim() === "") {
      return res.status(400).json({ status: "ERROR", message: "ID pesanan tidak valid." });
    }

    try {
      const order = await prisma.order.findFirst({
        where: { id: req.params.id, userId: req.user.sub },
        include: orderInclude(),
      });

      if (!order) {
        return res.status(404).json({
          status: "ERROR",
          message: "Pesanan tidak ditemukan.",
        });
      }

      return res.json({
        status: "OK",
        data: serializeOrder(order, { includeTransferInstructions: true }),
      });
    } catch {
      return res.status(500).json({
        status: "ERROR",
        message: "Gagal mengambil detail pesanan.",
      });
    }
  });

  return router;
}

module.exports = createOrderRoutes;
