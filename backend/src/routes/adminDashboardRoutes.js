const express = require("express");

const revenueStatuses = [
  "PAID",
  "PROCESSING",
  "SHIPPED",
  "COMPLETED",
];

function createAdminDashboardRoutes({ prisma, auth }) {
  const router = express.Router();
  router.use(auth.requireAuth, auth.requireAdmin);

  router.get("/stats", async (req, res) => {
  try {
    const [
      totalUsers,
      activeProducts,
      totalOrders,
      revenueAggregate,
      recentOrders,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.product.count({
        where: {
          categoryRef: {
            isActive: true,
          },
        },
      }),
      prisma.order.count(),
      prisma.order.aggregate({
        where: {
          status: {
            in: revenueStatuses,
          },
        },
        _sum: {
          total: true,
        },
      }),
      prisma.order.findMany({
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        select: {
          id: true,
          status: true,
          total: true,
          createdAt: true,
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      }),
    ]);

    return res.json({
      status: "OK",
      data: {
        statistics: {
          totalUsers,
          activeProducts,
          totalOrders,
          totalRevenue: Number(revenueAggregate._sum.total || 0),
        },
        recentOrders: recentOrders.map((order) => ({
          id: order.id,
          status: order.status,
          total: Number(order.total),
          createdAt: order.createdAt,
          customer: order.user,
        })),
      },
    });
  } catch (error) {
    console.error("Gagal mengambil statistik dashboard:", error);

    return res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil data dashboard.",
    });
  }
  });

  return router;
}

module.exports = createAdminDashboardRoutes;
