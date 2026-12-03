const express = require("express");

function createAdminUserRoutes({ prisma, auth }) {
  const router = express.Router();
  router.use(auth.requireAuth, auth.requireAdmin);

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

  router.patch("/:id/role", async (req, res) => {
    const { id } = req.params;
    const { role } = req.body || {};
    const allowedRoles = new Set(["CUSTOMER", "ADMIN"]);

    if (!id || typeof id !== "string") {
      return res.status(400).json({
        status: "ERROR",
        message: "ID pengguna tidak valid.",
      });
    }

    if (typeof role !== "string" || !allowedRoles.has(role)) {
      return res.status(400).json({
        status: "ERROR",
        message: "Role pengguna tidak valid.",
      });
    }

    try {
      const user = await prisma.$transaction(
        async (transaction) => {
          const targetUser = await transaction.user.findUnique({
            where: { id },
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
              createdAt: true,
            },
          });

          if (!targetUser) {
            const error = new Error("Pengguna tidak ditemukan.");
            error.statusCode = 404;
            throw error;
          }

          if (targetUser.id === req.user.sub) {
            const error = new Error(
              "Akun ADMIN yang sedang digunakan tidak dapat diubah.",
            );
            error.statusCode = 400;
            throw error;
          }

          if (targetUser.role === role) {
            return targetUser;
          }

          if (targetUser.role === "ADMIN" && role === "CUSTOMER") {
            const adminCount = await transaction.user.count({
              where: { role: "ADMIN" },
            });

            if (adminCount <= 1) {
              const error = new Error(
                "ADMIN terakhir tidak dapat diubah menjadi CUSTOMER.",
              );
              error.statusCode = 409;
              throw error;
            }
          }

          return transaction.user.update({
            where: { id },
            data: { role },
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
              createdAt: true,
            },
          });
        },
        { isolationLevel: "Serializable" },
      );

      return res.json({
        status: "OK",
        data: user,
      });
    } catch (error) {
      if (error.statusCode) {
        return res.status(error.statusCode).json({
          status: "ERROR",
          message: error.message,
        });
      }

      if (error.code === "P2034") {
        return res.status(409).json({
          status: "ERROR",
          message: "Perubahan role bertabrakan. Silakan coba lagi.",
        });
      }

      console.error("Gagal memperbarui role pengguna admin:", error);
      return res.status(500).json({
        status: "ERROR",
        message: "Gagal memperbarui role pengguna.",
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

  return router;
}

module.exports = createAdminUserRoutes;
