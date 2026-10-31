const express = require("express");
const prisma = require("../prisma");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

const shippingPrices = {
  regular: 15000,
  express: 25000,
  "same-day": 35000,
};

const paymentMethods = new Set(["transfer", "ewallet", "cod"]);

function serializeOrder(order) {
  return {
    id: order.id,
    status: order.status,
    total: Number(order.total),
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    customer: order.user
      ? { name: order.user.name, email: order.user.email }
      : undefined,
    items: order.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      name: item.product.name,
      image: item.product.image,
      quantity: item.quantity,
      price: Number(item.price),
    })),
  };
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
    !Object.prototype.hasOwnProperty.call(shippingPrices, body.shippingId)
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

router.use(requireAuth);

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

      const total = subtotal + shippingPrices[req.body.shippingId];
      const createdOrder = await transaction.order.create({
        data: {
          userId: req.user.sub,
          total,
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
      data: serializeOrder(order),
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
      data: orders.map(serializeOrder),
    });
  } catch (error) {
    console.error("Gagal mengambil riwayat pesanan:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil riwayat pesanan.",
    });
  }
});

module.exports = router;
