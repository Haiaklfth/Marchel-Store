const express = require("express");

function createCategoryRoutes({ prisma }) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    console.log("[category-query] request-start");
    let queryStartedAt;

    try {
      console.log("[category-query] query-start");
      queryStartedAt = Date.now();

      const categories = await prisma.category.findMany({
        where: { isActive: true },
        select: {
          id: true,
          name: true,
          slug: true,
          isActive: true,
        },
        orderBy: { name: "asc" },
      });

      console.log(
        `[category-query] query-success durationMs=${Date.now() - queryStartedAt}`,
      );

      return res.json({
        status: "OK",
        total: categories.length,
        data: categories,
      });
    } catch (error) {
      const errorName = error instanceof Error ? error.name : "UnknownError";

      console.error(
        `[category-query] query-error durationMs=${Date.now() - queryStartedAt} error=${errorName}`,
      );

      return res.status(500).json({
        status: "ERROR",
        message: "Gagal mengambil data kategori.",
      });
    }
  });

  return router;
}

module.exports = createCategoryRoutes;
