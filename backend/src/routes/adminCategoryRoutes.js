const express = require("express");
const prisma = require("../prisma");
const {
  requireAdmin,
  requireAuth,
} = require("../middleware/authMiddleware");

const router = express.Router();
router.use(requireAuth, requireAdmin);

function validateCategoryInput(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Data kategori tidak valid." };
  }

  const data = {};
  const errors = [];

  if (!partial || body.name !== undefined) {
    if (typeof body.name !== "string" || body.name.trim().length === 0) {
      errors.push("Nama kategori wajib diisi.");
    } else {
      data.name = body.name.trim();
    }
  }

  if (!partial || body.slug !== undefined) {
    if (
      typeof body.slug !== "string" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug.trim())
    ) {
      errors.push("Slug harus berupa huruf kecil, angka, dan tanda hubung.");
    } else {
      data.slug = body.slug.trim();
    }
  }

  if (body.isActive !== undefined) {
    if (typeof body.isActive !== "boolean") {
      errors.push("Status aktif harus berupa boolean.");
    } else {
      data.isActive = body.isActive;
    }
  }

  if (partial && Object.keys(data).length === 0 && errors.length === 0) {
    errors.push("Setidaknya satu field kategori harus diisi.");
  }

  return {
    data,
    error: errors.length > 0 ? errors.join(" ") : null,
  };
}

function serializeCategory(category) {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    isActive: category.isActive,
    productCount: category._count.products,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  };
}

const categoryInclude = {
  _count: {
    select: {
      products: true,
    },
  },
};

router.get("/", async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
      include: categoryInclude,
    });

    return res.json({
      status: "OK",
      total: categories.length,
      data: categories.map(serializeCategory),
    });
  } catch (error) {
    console.error("Gagal mengambil kategori admin:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil data kategori.",
    });
  }
});

router.post("/", async (req, res) => {
  const validation = validateCategoryInput(req.body);
  if (validation.error) {
    return res.status(400).json({
      status: "ERROR",
      message: validation.error,
    });
  }

  try {
    const category = await prisma.category.create({
      data: validation.data,
      include: categoryInclude,
    });

    return res.status(201).json({
      status: "OK",
      data: serializeCategory(category),
    });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        status: "ERROR",
        message: "Nama atau slug kategori sudah digunakan.",
      });
    }

    console.error("Gagal membuat kategori admin:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal membuat kategori.",
    });
  }
});

router.put("/:id", async (req, res) => {
  if (!req.params.id || typeof req.params.id !== "string") {
    return res.status(400).json({
      status: "ERROR",
      message: "ID kategori tidak valid.",
    });
  }

  const validation = validateCategoryInput(req.body, { partial: true });
  if (validation.error) {
    return res.status(400).json({
      status: "ERROR",
      message: validation.error,
    });
  }

  try {
    const category = await prisma.category.update({
      where: { id: req.params.id },
      data: validation.data,
      include: categoryInclude,
    });

    return res.json({
      status: "OK",
      data: serializeCategory(category),
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        status: "ERROR",
        message: "Kategori tidak ditemukan.",
      });
    }

    if (error.code === "P2002") {
      return res.status(409).json({
        status: "ERROR",
        message: "Nama atau slug kategori sudah digunakan.",
      });
    }

    console.error("Gagal memperbarui kategori admin:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal memperbarui kategori.",
    });
  }
});

module.exports = router;
