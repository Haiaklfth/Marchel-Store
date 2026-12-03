const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

function createPrismaClient(connectionString) {
  if (typeof connectionString !== "string" || connectionString.trim() === "") {
    throw new Error("Prisma connection string wajib dikonfigurasi.");
  }

  const adapter = new PrismaPg({
    connectionString,
  });

  return new PrismaClient({
    adapter,
  });
}

module.exports = {
  createPrismaClient,
};
