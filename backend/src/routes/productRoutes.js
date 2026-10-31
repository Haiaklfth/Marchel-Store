const express = require("express");
const router = express.Router();

const prisma = require("../prisma");

const categorySelect = {
  id: true,
  name: true,
  slug: true,
};

// GET semua produk
router.get("/", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        categoryRef: {
          isActive: true,
        },
      },
      include: {
        categoryRef: {
          select: categorySelect,
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      status: "OK",
      total: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Gagal mengambil produk:", error);

    res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil data produk.",
    });
  }
});

// GET detail produk berdasarkan ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findFirst({
      where: {
        id,
        categoryRef: {
          isActive: true,
        },
      },
      include: {
        categoryRef: {
          select: categorySelect,
        },
      },
    });

    if (!product || !product.categoryRef) {
      return res.status(404).json({
        status: "ERROR",
        message: "Produk tidak ditemukan.",
      });
    }

    res.json({
      status: "OK",
      data: product,
    });
  } catch (error) {
    console.error("Gagal mengambil detail produk:", error);

    res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil detail produk.",
    });
  }
});

module.exports = router;
