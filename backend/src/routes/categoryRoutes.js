const express = require("express");
const prisma = require("../prisma");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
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

    return res.json({
      status: "OK",
      total: categories.length,
      data: categories,
    });
  } catch (error) {
    console.error("Gagal mengambil kategori:", error);

    return res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil data kategori.",
    });
  }
});

module.exports = router;
