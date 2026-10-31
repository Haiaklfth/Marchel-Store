const express = require("express");
const cors = require("cors");
const prisma = require("./prisma");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const adminProductRoutes = require("./routes/adminProductRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const adminOrderRoutes = require("./routes/adminOrderRoutes");
const adminUserRoutes = require("./routes/adminUserRoutes");
const adminCategoryRoutes = require("./routes/adminCategoryRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

// Middleware
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET wajib dikonfigurasi pada environment.");
}

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/admin/categories", adminCategoryRoutes);
app.use("/api/admin/products", adminProductRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
// Route utama
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Marchel Store API!",
  });
});

// Mengecek server
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Marchel Store backend is running!",
  });
});

// Mengecek koneksi database
app.get("/api/db-check", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: "OK",
      message: "Database connected successfully!",
    });
  } catch (error) {
    console.error("Database connection error:", error);

    res.status(500).json({
      status: "ERROR",
      message: "Database connection failed!",
    });
  }
});

module.exports = app;