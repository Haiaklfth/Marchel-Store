require("dotenv").config();

const { Client } = require("pg");

const applyMode = process.argv.includes("--apply");
const tablePlans = [
  {
    table: "Category",
    columns: ["id", "name", "slug", "isActive", "createdAt", "updatedAt"],
    uniqueColumns: [["id"], ["name"], ["slug"]],
    existingMatchColumns: ["id", "name", "slug", "isActive"],
  },
  {
    table: "User",
    columns: ["id", "name", "email", "password", "role", "createdAt", "updatedAt"],
    uniqueColumns: [["id"], ["email"]],
  },
  {
    table: "Product",
    columns: [
      "id",
      "name",
      "description",
      "price",
      "stock",
      "image",
      "category",
      "createdAt",
      "updatedAt",
      "discount",
      "oldPrice",
      "rating",
      "reviews",
      "categoryId",
    ],
    uniqueColumns: [["id"], ["name"]],
  },
  {
    table: "Cart",
    columns: ["id", "userId"],
    uniqueColumns: [["id"], ["userId"]],
  },
  {
    table: "CartItem",
    columns: ["id", "cartId", "productId", "quantity"],
    uniqueColumns: [["id"], ["cartId", "productId"]],
  },
  {
    table: "Order",
    columns: ["id", "userId", "status", "total", "createdAt", "updatedAt"],
    uniqueColumns: [["id"]],
  },
  {
    table: "OrderItem",
    columns: ["id", "orderId", "productId", "quantity", "price"],
    uniqueColumns: [["id"]],
  },
];

const dateColumns = new Set(["createdAt", "updatedAt"]);
const decimalColumns = new Set(["oldPrice", "price", "total"]);

function quoteIdentifier(identifier) {
  return `"${identifier.replaceAll('"', '""')}"`;
}

function normalizeDecimal(value) {
  const text = String(value).trim();
  if (text === "0" || /^-0(?:\.0+)?$/.test(text)) return "0";

  const [wholePart, fractionPart = ""] = text.replace(/^\+/, "").split(".");
  const normalizedWhole = wholePart.replace(/^(-?)0+(?=\d)/, "$1");
  const normalizedFraction = fractionPart.replace(/0+$/, "");

  return normalizedFraction
    ? `${normalizedWhole}.${normalizedFraction}`
    : normalizedWhole;
}

function normalizeValue(value, column) {
  if (dateColumns.has(column)) {
    return new Date(value).toISOString();
  }
  if (value === null || value === undefined) return null;
  if (decimalColumns.has(column)) return normalizeDecimal(value);
  return String(value);
}

function rowsMatch(sourceRow, targetRow, columns) {
  return columns.every(
    (column) =>
      normalizeValue(sourceRow[column], column) ===
      normalizeValue(targetRow[column], column),
  );
}

function existingRowsMatch(sourceRow, targetRow, plan) {
  const columns = plan.existingMatchColumns || plan.columns;
  return rowsMatch(sourceRow, targetRow, columns);
}

async function loadRows(client, plan) {
  const columns = plan.columns.map(quoteIdentifier).join(", ");
  const result = await client.query(
    `SELECT ${columns} FROM ${quoteIdentifier(plan.table)} ORDER BY "id"`,
  );
  return result.rows;
}

async function inspectExistingRow(client, plan, id) {
  const result = await client.query(
    `SELECT * FROM ${quoteIdentifier(plan.table)} WHERE "id" = $1`,
    [id],
  );
  return result.rows[0] || null;
}

async function findUniqueConflict(client, plan, row, uniqueColumns) {
  const predicates = uniqueColumns.map(
    (column, index) =>
      `${quoteIdentifier(column)} IS NOT DISTINCT FROM $${index + 1}`,
  );
  const values = uniqueColumns.map((column) => row[column]);
  const result = await client.query(
    `SELECT * FROM ${quoteIdentifier(plan.table)} WHERE ${predicates.join(
      " AND ",
    )}`,
    values,
  );
  return result.rows[0] || null;
}

async function insertRow(client, plan, row) {
  const columns = plan.columns.map(quoteIdentifier).join(", ");
  const placeholders = plan.columns.map((_, index) => `$${index + 1}`).join(", ");
  const values = plan.columns.map((column) => row[column]);

  const result = await client.query(
    `INSERT INTO ${quoteIdentifier(plan.table)} (${columns}) VALUES (${placeholders}) RETURNING "id"`,
    values,
  );

  if (result.rowCount !== 1) {
    throw new Error(`Insert ${plan.table} tidak mengembalikan id.`);
  }

  return true;
}

async function migrateTable(sourceClient, targetClient, plan, writeChanges) {
  const sourceRows = await loadRows(sourceClient, plan);
  const seenUniqueValues = new Map(
    plan.uniqueColumns.map((columns) => [columns.join("\u0000"), new Set()]),
  );
  let inserted = 0;
  let skipped = 0;

  for (const sourceRow of sourceRows) {
    for (const uniqueColumns of plan.uniqueColumns) {
      const uniqueKey = uniqueColumns
        .map((column) => normalizeValue(sourceRow[column], column))
        .join("\u0001");
      const seen = seenUniqueValues.get(uniqueColumns.join("\u0000"));

      if (seen.has(uniqueKey)) {
        throw new Error(
          `Konflik unique key pada data lokal ${plan.table} (${uniqueColumns.join(
            ", ",
          )}).`,
        );
      }
      seen.add(uniqueKey);
    }

    const existingRow = await inspectExistingRow(targetClient, plan, sourceRow.id);

    if (existingRow) {
      if (!existingRowsMatch(sourceRow, existingRow, plan)) {
        throw new Error(
          `Konflik data pada ${plan.table} dengan id ${sourceRow.id}; kolom identitas atau data relevan berbeda.`,
        );
      }

      skipped += 1;
      continue;
    }

    for (const uniqueColumns of plan.uniqueColumns) {
      const conflictingRow = await findUniqueConflict(
        targetClient,
        plan,
        sourceRow,
        uniqueColumns,
      );
      if (conflictingRow) {
        throw new Error(
          `Konflik unique key pada ${plan.table} (${uniqueColumns.join(
            ", ",
          )}); data Neon tidak diubah.`,
        );
      }
    }

    if (writeChanges) {
      await insertRow(targetClient, plan, sourceRow);
    }
    inserted += 1;
  }

  return {
    source: sourceRows.length,
    inserted,
    skipped,
  };
}

async function main() {
  if (!process.env.DATABASE_URL || !process.env.NEON_DATABASE_URL) {
    throw new Error(
      "DATABASE_URL dan NEON_DATABASE_URL wajib dikonfigurasi pada environment.",
    );
  }

  const sourceClient = new Client({ connectionString: process.env.DATABASE_URL });
  const targetClient = new Client({
    connectionString: process.env.NEON_DATABASE_URL,
  });

  try {
    await sourceClient.connect();
    await targetClient.connect();

    if (applyMode) {
      await targetClient.query("BEGIN");
    }

    console.log(
      applyMode
        ? "Mode apply aktif: perubahan akan dilakukan dalam satu transaksi."
        : "Mode dry-run aktif: tidak ada perubahan yang akan dilakukan.",
    );

    const summary = {};
    for (const plan of tablePlans) {
      summary[plan.table] = await migrateTable(
        sourceClient,
        targetClient,
        plan,
        applyMode,
      );
    }

    for (const plan of tablePlans) {
      const result = summary[plan.table];
      console.log(
        `${plan.table}: lokal=${result.source}, siap ditambahkan=${result.inserted}, sudah ada=${result.skipped}`,
      );
    }

    if (applyMode) {
      await targetClient.query("COMMIT");
      console.log("Migrasi data selesai dan transaksi berhasil di-commit.");
    } else {
      console.log("Dry-run selesai. Jalankan dengan --apply hanya setelah ditinjau.");
    }
  } catch (error) {
    if (applyMode) {
      await targetClient.query("ROLLBACK").catch(() => {});
    }

    console.error("Migrasi data dibatalkan.");
    console.error(error.message || "Periksa koneksi dan konfigurasi database.");
    process.exitCode = 1;
  } finally {
    await sourceClient.end().catch(() => {});
    await targetClient.end().catch(() => {});
  }
}

main();
