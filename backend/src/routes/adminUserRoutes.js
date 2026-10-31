const express = require("express");
const prisma = require("../prisma");
const {
  requireAdmin,
  requireAuth,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth, requireAdmin);

router.get("/", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return res.json({
      status: "OK",
      total: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Gagal mengambil pengguna admin:", error);

    return res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil data pengguna.",
    });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  if (!id || typeof id !== "string") {
    return res.status(400).json({
      status: "ERROR",
      message: "ID pengguna tidak valid.",
    });
  }

  if (id === req.user.sub) {
    return res.status(400).json({
      status: "ERROR",
      message: "Akun yang sedang digunakan tidak dapat dihapus.",
    });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        role: true,
        _count: {
          select: {
            orders: true,
          },
        },
        cart: {
          select: {
            _count: {
              select: {
                items: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({
        status: "ERROR",
        message: "Pengguna tidak ditemukan.",
      });
    }

    if (user.role === "ADMIN") {
      return res.status(400).json({
        status: "ERROR",
        message: "Akun ADMIN lain tidak dapat dihapus.",
      });
    }

    if (user._count.orders > 0) {
      return res.status(409).json({
        status: "ERROR",
        message: "Pengguna memiliki pesanan dan tidak dapat dihapus.",
      });
    }

    if (user.cart) {
      return res.status(409).json({
        status: "ERROR",
        message: "Pengguna masih memiliki cart dan tidak dapat dihapus.",
      });
    }

    await prisma.user.delete({ where: { id } });

    return res.json({
      status: "OK",
      message: "Pengguna berhasil dihapus.",
    });
  } catch (error) {
    if (error.code === "P2003") {
      return res.status(409).json({
        status: "ERROR",
        message: "Pengguna masih memiliki relasi data dan tidak dapat dihapus.",
      });
    }

    console.error("Gagal menghapus pengguna admin:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal menghapus pengguna.",
    });
  }
});

module.exports = router;
