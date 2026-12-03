const express = require("express");

function isProvided(value) {
  return value !== undefined;
}

function validateString(value, field, required = false) {
  if (typeof value !== "string") {
    return required
      ? `${field} wajib diisi.`
      : `${field} harus berupa teks.`;
  }

  if (required && value.trim().length === 0) {
    return `${field} wajib diisi.`;
  }

  return null;
}

function validateNumber(value, field, { integer = false, min = 0, max } = {}) {
  if (
    value === null ||
    (typeof value === "string" && value.trim() === "")
  ) {
    return `${field} harus berupa angka yang valid.`;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    return `${field} harus berupa angka yang valid.`;
  }

  if (integer && !Number.isInteger(parsed)) {
    return `${field} harus berupa bilangan bulat.`;
  }

  if (parsed < min || (max !== undefined && parsed > max)) {
    const range = max === undefined ? `minimal ${min}` : `${min}-${max}`;
    return `${field} harus berada dalam rentang ${range}.`;
  }

  return null;
}

function validateProductInput(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Data produk tidak valid." };
  }

  const data = {};
  const errors = [];

  if (!partial || isProvided(body.name)) {
    const error = validateString(body.name, "Nama produk", !partial);
    if (error) {
      errors.push(error);
    } else {
      data.name = body.name.trim();
    }
  }

  if (!partial || isProvided(body.description)) {
    const error = validateString(
      body.description,
      "Deskripsi produk",
      !partial,
    );
    if (error) {
      errors.push(error);
    } else {
      data.description = body.description.trim();
    }
  }

  const numericFields = [
    { key: "price", label: "Harga", options: { min: 0 } },
    { key: "oldPrice", label: "Harga lama", options: { min: 0 } },
    {
      key: "discount",
      label: "Diskon",
      options: { integer: true, min: 0, max: 100 },
    },
    {
      key: "rating",
      label: "Rating",
      options: { min: 0, max: 5 },
    },
    {
      key: "reviews",
      label: "Jumlah review",
      options: { integer: true, min: 0 },
    },
    {
      key: "stock",
      label: "Stok",
      options: { integer: true, min: 0 },
    },
  ];

  for (const { key, label, options } of numericFields) {
    if (!isProvided(body[key])) {
      if (!partial && key === "price") {
        errors.push(`${label} wajib diisi.`);
      }
      continue;
    }

    if (body[key] === null && key === "oldPrice") {
      data[key] = null;
      continue;
    }

    const error = validateNumber(body[key], label, options);
    if (error) {
      errors.push(error);
    } else {
      data[key] = Number(body[key]);
    }
  }

  for (const key of ["image", "category"]) {
    if (!isProvided(body[key])) continue;

    if (body[key] !== null && typeof body[key] !== "string") {
      errors.push(`${key === "image" ? "Gambar" : "Kategori"} harus berupa teks.`);
      continue;
    }

    data[key] = body[key] === null || body[key].trim() === ""
      ? null
      : body[key].trim();
  }

  if (isProvided(body.categoryId)) {
    if (body.categoryId !== null && typeof body.categoryId !== "string") {
      errors.push("categoryId harus berupa teks.");
    } else if (typeof body.categoryId === "string" && body.categoryId.trim()) {
      data.categoryId = body.categoryId.trim();
    } else {
      data.categoryId = null;
    }
  }

  if (partial && Object.keys(data).length === 0 && errors.length === 0) {
    errors.push("Setidaknya satu field produk harus diisi.");
  }

  return {
    data,
    error: errors.length > 0 ? errors.join(" ") : null,
  };
}

const legacyCategorySlugs = new Map([
  ["Smartphone", "smartphone-tablet"],
  ["Laptop", "laptop-komputer"],
  ["Gaming", "gaming"],
  ["Aksesoris", "aksesoris-gadget"],
  ["Accessories", "aksesoris-gadget"],
  ["Elektronik", "smartphone-tablet"],
  ["Smartphone & Tablet", "smartphone-tablet"],
  ["Laptop & Komputer", "laptop-komputer"],
  ["Audio & Headphone", "audio-headphone"],
  ["Wearable & Smartwatch", "wearable-smartwatch"],
  ["Aksesoris Gadget", "aksesoris-gadget"],
  ["Sepatu", "sepatu"],
]);

async function validateCategory(
  data,
  { partial = false, currentCategory = null } = {},
  prisma,
) {
  if (!isProvided(data.categoryId) && !isProvided(data.category)) {
    if (!partial) {
      return { status: 400, message: "categoryId wajib diisi." };
    }

    if (!currentCategory?.isActive) {
      return {
        status: 400,
        message: "Produk harus memiliki kategori aktif.",
      };
    }

    return { data };
  }

  if (
    isProvided(data.categoryId) &&
    (data.categoryId === null ||
      (typeof data.categoryId === "string" && data.categoryId.trim() === ""))
  ) {
    return {
      status: 400,
      message: "categoryId harus mengacu ke kategori aktif.",
    };
  }

  let categoryId = data.categoryId;

  if (!categoryId && data.category) {
    const slug = legacyCategorySlugs.get(data.category);

    if (!slug) {
      return { status: 400, message: "Kategori produk tidak valid." };
    }

    const category = await prisma.category.findUnique({ where: { slug } });
    if (!category) {
      return { status: 404, message: "Kategori tidak ditemukan." };
    }

    categoryId = category.id;
  }

  if (!categoryId) {
    if (isProvided(data.category)) {
      return {
        status: 400,
        message: "Kategori produk harus mengacu ke kategori aktif.",
      };
    }

    return { status: 400, message: "categoryId wajib diisi." };
  }

  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    select: { id: true, name: true, isActive: true },
  });

  if (!category) {
    return { status: 404, message: "Kategori tidak ditemukan." };
  }

  if (!category.isActive) {
    return {
      status: 400,
      message: "Kategori tidak aktif dan tidak dapat digunakan.",
    };
  }

  data.categoryId = category.id;

  if (!data.category) {
    data.category = category.name;
  }

  return { data };
}

function categoryInclude() {
  return {
    categoryRef: {
      select: {
        id: true,
        name: true,
        slug: true,
        isActive: true,
      },
    },
  };
}

function createAdminProductRoutes({ prisma, auth }) {
  const router = express.Router();
  router.use(auth.requireAuth, auth.requireAdmin);

  router.post("/", async (req, res) => {
  const validation = validateProductInput(req.body);

  if (validation.error) {
    return res.status(400).json({
      status: "ERROR",
      message: validation.error,
    });
  }

  try {
    const categoryValidation = await validateCategory(validation.data, {}, prisma);
    if (categoryValidation.status) {
      return res.status(categoryValidation.status).json({
        status: "ERROR",
        message: categoryValidation.message,
      });
    }

    const product = await prisma.product.create({
      data: validation.data,
      include: categoryInclude(),
    });

    return res.status(201).json({
      status: "OK",
      data: product,
    });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        status: "ERROR",
        message: "Nama produk sudah digunakan.",
      });
    }

    console.error("Gagal menambahkan produk:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal menambahkan produk.",
    });
  }
  });

  router.put("/:id", async (req, res) => {
  const validation = validateProductInput(req.body, { partial: true });

  if (validation.error) {
    return res.status(400).json({
      status: "ERROR",
      message: validation.error,
    });
  }

  try {
    const existingProduct = await prisma.product.findUnique({
      where: { id: req.params.id },
      select: {
        id: true,
        categoryRef: {
          select: {
            id: true,
            isActive: true,
          },
        },
      },
    });

    if (!existingProduct) {
      return res.status(404).json({
        status: "ERROR",
        message: "Produk tidak ditemukan.",
      });
    }

    const categoryValidation = await validateCategory(
      validation.data,
      {
        partial: true,
        currentCategory: existingProduct.categoryRef,
      },
      prisma,
    );
    if (categoryValidation.status) {
      return res.status(categoryValidation.status).json({
        status: "ERROR",
        message: categoryValidation.message,
      });
    }

    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: validation.data,
      include: categoryInclude(),
    });

    return res.json({
      status: "OK",
      data: product,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        status: "ERROR",
        message: "Produk tidak ditemukan.",
      });
    }

    if (error.code === "P2002") {
      return res.status(409).json({
        status: "ERROR",
        message: "Nama produk sudah digunakan.",
      });
    }

    console.error("Gagal memperbarui produk:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal memperbarui produk.",
    });
  }
  });

  router.delete("/:id", async (req, res) => {
  try {
    await prisma.product.delete({
      where: { id: req.params.id },
    });

    return res.json({
      status: "OK",
      message: "Produk berhasil dihapus.",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        status: "ERROR",
        message: "Produk tidak ditemukan.",
      });
    }

    if (error.code === "P2003") {
      return res.status(409).json({
        status: "ERROR",
        message: "Produk masih digunakan dan tidak dapat dihapus.",
      });
    }

    console.error("Gagal menghapus produk:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal menghapus produk.",
    });
  }
  });

  return router;
}

module.exports = createAdminProductRoutes;
module.exports.legacyCategorySlugs = legacyCategorySlugs;
module.exports.validateCategory = validateCategory;
module.exports.validateProductInput = validateProductInput;
