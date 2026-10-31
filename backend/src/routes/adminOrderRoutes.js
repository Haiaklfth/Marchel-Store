const express = require("express");
const prisma = require("../prisma");
const {
  requireAdmin,
  requireAuth,
} = require("../middleware/authMiddleware");

const router = express.Router();

const allowedStatuses = new Set([
  "PENDING",
  "PAID",
  "PROCESSING",
  "SHIPPED",
  "COMPLETED",
  "CANCELLED",
]);

const allowedTransitions = {
  PENDING: new Set(["PAID", "CANCELLED"]),
  PAID: new Set(["PROCESSING", "CANCELLED"]),
  PROCESSING: new Set(["SHIPPED", "CANCELLED"]),
  SHIPPED: new Set(["COMPLETED"]),
  COMPLETED: new Set(),
  CANCELLED: new Set(),
};

router.use(requireAuth, requireAdmin);

router.get("/", async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        items: {
          select: {
            id: true,
            quantity: true,
            price: true,
            product: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    return res.json({
      status: "OK",
      total: orders.length,
      data: orders.map((order) => ({
        id: order.id,
        status: order.status,
        total: Number(order.total),
        createdAt: order.createdAt,
        customer: order.user,
        items: order.items.map((item) => ({
          id: item.id,
          quantity: item.quantity,
          price: Number(item.price),
          product: item.product,
        })),
      })),
    });
  } catch (error) {
    console.error("Gagal mengambil pesanan admin:", error);

    return res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil data pesanan.",
    });
  }
});

router.patch("/:id/status", async (req, res) => {
  const { id } = req.params;
  const nextStatus = req.body?.status;

  if (!id || typeof nextStatus !== "string" || !allowedStatuses.has(nextStatus)) {
    return res.status(400).json({
      status: "ERROR",
      message: "Status pesanan tidak valid.",
    });
  }

  try {
    const currentOrder = await prisma.order.findUnique({
      where: { id },
      select: { status: true },
    });

    if (!currentOrder) {
      return res.status(404).json({
        status: "ERROR",
        message: "Pesanan tidak ditemukan.",
      });
    }

    if (!allowedTransitions[currentOrder.status].has(nextStatus)) {
      return res.status(400).json({
        status: "ERROR",
        message: `Status ${currentOrder.status} tidak dapat diubah menjadi ${nextStatus}.`,
      });
    }

    const updated = await prisma.order.updateMany({
      where: {
        id,
        status: currentOrder.status,
      },
      data: { status: nextStatus },
    });

    if (updated.count !== 1) {
      return res.status(409).json({
        status: "ERROR",
        message: "Status pesanan berubah. Muat ulang data lalu coba lagi.",
      });
    }

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        user: { select: { name: true, email: true } },
        items: {
          select: {
            id: true,
            quantity: true,
            price: true,
            product: { select: { id: true, name: true } },
          },
        },
      },
    });

    return res.json({
      status: "OK",
      data: {
        id: order.id,
        status: order.status,
        total: Number(order.total),
        createdAt: order.createdAt,
        customer: order.user,
        items: order.items.map((item) => ({
          id: item.id,
          quantity: item.quantity,
          price: Number(item.price),
          product: item.product,
        })),
      },
    });
  } catch (error) {
    console.error("Gagal memperbarui status pesanan:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal memperbarui status pesanan.",
    });
  }
});

module.exports = router;
