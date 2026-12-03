require("dotenv").config();

const prisma = require("./prisma");
const createApp = require("./app");

const PORT = process.env.PORT || 5000;
const HOST =
  process.env.HOST ||
  (process.env.PORT || process.env.NODE_ENV === "production"
    ? "0.0.0.0"
    : "127.0.0.1");
const app = createApp({
  prisma,
  jwtSecret: process.env.JWT_SECRET,
  frontendUrl: process.env.FRONTEND_URL,
  nodeEnv: process.env.NODE_ENV,
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Marchel Store API listening on ${HOST}:${PORT}`);
});

// Menutup koneksi Prisma ketika server dihentikan
async function shutdown() {
  console.log("\nClosing database connection...");

  await prisma.$disconnect();
  server.close(() => {
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
