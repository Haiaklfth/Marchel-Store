require("dotenv").config();

const app = require("./app");
const prisma = require("./prisma");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Marchel Store API running at http://localhost:${PORT}`);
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
