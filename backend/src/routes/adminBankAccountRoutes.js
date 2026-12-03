const express = require("express");

function validateBankAccountInput(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Data rekening bank tidak valid." };
  }

  const data = {};
  const errors = [];

  for (const [field, label, maxLength] of [
    ["bankName", "Nama bank", 100],
    ["accountHolder", "Nama pemilik rekening", 150],
    ["accountNumber", "Nomor rekening", 64],
  ]) {
    if (partial && body[field] === undefined) continue;

    if (typeof body[field] !== "string" || body[field].trim().length === 0) {
      errors.push(`${label} wajib diisi.`);
      continue;
    }

    const value = body[field].trim();
    if (value.length > maxLength) {
      errors.push(`${label} terlalu panjang.`);
      continue;
    }
    data[field] = value;
  }

  if (body.isActive !== undefined) {
    if (typeof body.isActive !== "boolean") {
      errors.push("Status aktif harus berupa boolean.");
    } else {
      data.isActive = body.isActive;
    }
  } else if (!partial) {
    data.isActive = false;
  }

  if (partial && Object.keys(data).length === 0 && errors.length === 0) {
    errors.push("Setidaknya satu field rekening harus diubah.");
  }

  return { data, error: errors.length ? errors.join(" ") : null };
}

function serializeBankAccount(account) {
  return {
    id: account.id,
    bankName: account.bankName,
    accountHolder: account.accountHolder,
    accountNumber: account.accountNumber,
    isActive: account.isActive,
    createdAt: account.createdAt,
    updatedAt: account.updatedAt,
  };
}

function logDatabaseError(operation, error) {
  const safeField = (value, fallback) => (
    typeof value === "string" && /^[A-Za-z0-9_.-]{1,40}$/.test(value)
      ? value
      : fallback
  );
  const errorName = safeField(error?.name, "UnknownError");
  const errorCode = safeField(error?.code, "none");

  // Do not log message, stack, metadata, query parameters, or connection details.
  console.error(`[bank-accounts] operation=${operation} error=${errorName} code=${errorCode}`);
}

function createAdminBankAccountRoutes({ prisma, auth }) {
  const router = express.Router();
  router.use(auth.requireAuth, auth.requireAdmin);

  router.get("/", async (req, res) => {
    try {
      const accounts = await prisma.bankAccount.findMany({
        orderBy: [{ isActive: "desc" }, { createdAt: "desc" }],
      });
      return res.json({
        status: "OK",
        total: accounts.length,
        data: accounts.map(serializeBankAccount),
      });
    } catch (error) {
      logDatabaseError("list", error);
      return res.status(500).json({
        status: "ERROR",
        message: "Gagal mengambil data rekening bank.",
      });
    }
  });

  router.post("/", async (req, res) => {
    const validation = validateBankAccountInput(req.body);
    if (validation.error) {
      return res.status(400).json({ status: "ERROR", message: validation.error });
    }

    try {
      const account = await prisma.bankAccount.create({ data: validation.data });
      return res.status(201).json({
        status: "OK",
        data: serializeBankAccount(account),
      });
    } catch (error) {
      logDatabaseError("create", error);
      return res.status(500).json({
        status: "ERROR",
        message: "Gagal menambahkan rekening bank.",
      });
    }
  });

  router.patch("/:id", async (req, res) => {
    if (!req.params.id) {
      return res.status(400).json({ status: "ERROR", message: "ID rekening tidak valid." });
    }

    const validation = validateBankAccountInput(req.body, { partial: true });
    if (validation.error) {
      return res.status(400).json({ status: "ERROR", message: validation.error });
    }

    try {
      const account = await prisma.bankAccount.update({
        where: { id: req.params.id },
        data: validation.data,
      });
      return res.json({ status: "OK", data: serializeBankAccount(account) });
    } catch (error) {
      if (error.code === "P2025") {
        return res.status(404).json({ status: "ERROR", message: "Rekening bank tidak ditemukan." });
      }
      logDatabaseError("update", error);
      return res.status(500).json({
        status: "ERROR",
        message: "Gagal memperbarui rekening bank.",
      });
    }
  });

  // DELETE is intentionally a soft delete so historical order snapshots remain auditable.
  router.delete("/:id", async (req, res) => {
    if (!req.params.id) {
      return res.status(400).json({ status: "ERROR", message: "ID rekening tidak valid." });
    }

    try {
      const existing = await prisma.bankAccount.findUnique({
        where: { id: req.params.id },
      });
      if (!existing) {
        return res.status(404).json({ status: "ERROR", message: "Rekening bank tidak ditemukan." });
      }

      const account = existing.isActive
        ? await prisma.bankAccount.update({
            where: { id: req.params.id },
            data: { isActive: false },
          })
        : existing;
      return res.json({ status: "OK", data: serializeBankAccount(account) });
    } catch (error) {
      logDatabaseError("deactivate", error);
      return res.status(500).json({
        status: "ERROR",
        message: "Gagal menonaktifkan rekening bank.",
      });
    }
  });

  return router;
}

module.exports = createAdminBankAccountRoutes;
