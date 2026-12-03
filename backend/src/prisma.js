require("dotenv").config();

const { createPrismaClient } = require("./prismaClient");

const prisma = createPrismaClient(process.env.DEVELOPMENT_DATABASE_URL);

module.exports = prisma;
module.exports.createPrismaClient = createPrismaClient;
