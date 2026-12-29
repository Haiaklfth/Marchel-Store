function createUserRepository(prisma) {
  if (!prisma?.user) {
    throw new Error("Prisma User model wajib dikonfigurasi.");
  }

  return {
    create(data) {
      return prisma.user.create({ data });
    },
    findByEmail(email) {
      return prisma.user.findUnique({ where: { email } });
    },
    findById(id) {
      return prisma.user.findUnique({ where: { id } });
    },
    findAuthIdentity(id) {
      return prisma.user.findUnique({
        where: { id },
        select: { id: true, role: true, tokenVersion: true },
      });
    },
    incrementTokenVersion(id, tokenVersion) {
      return prisma.user.updateMany({
        where: { id, tokenVersion },
        data: { tokenVersion: { increment: 1 } },
      });
    },
  };
}

module.exports = { createUserRepository };
