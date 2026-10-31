const assert = require("node:assert/strict");
const test = require("node:test");

const adminProductRoutes = require("../src/routes/adminProductRoutes");

const {
  legacyCategorySlugs,
  validateCategory,
  validateProductInput,
} = adminProductRoutes;

test("legacy categories map to the agreed category slugs", () => {
  assert.equal(legacyCategorySlugs.get("Aksesoris"), "aksesoris-gadget");
  assert.equal(legacyCategorySlugs.get("Accessories"), "aksesoris-gadget");
  assert.equal(legacyCategorySlugs.get("Elektronik"), "smartphone-tablet");
  assert.equal(legacyCategorySlugs.get("Smartphone"), "smartphone-tablet");
  assert.equal(legacyCategorySlugs.get("Laptop"), "laptop-komputer");
  assert.equal(legacyCategorySlugs.get("Gaming"), "gaming");
  assert.equal(legacyCategorySlugs.get("Sepatu"), "sepatu");
});

test("categoryId null and empty string are rejected on update", async () => {
  assert.equal(
    (await validateCategory({ categoryId: null }, { partial: true })).status,
    400,
  );
  assert.equal(
    (
      await validateCategory({ categoryId: "   " }, { partial: true })
    ).status,
    400,
  );
});

test("empty legacy category is rejected on update", async () => {
  const result = await validateCategory(
    { category: null },
    {
      partial: true,
      currentCategory: { id: "cat_gaming", isActive: true },
    },
  );

  assert.equal(result.status, 400);
});

test("update without category fields preserves an active current category", async () => {
  const result = await validateCategory(
    { name: "Updated name" },
    {
      partial: true,
      currentCategory: { id: "cat_gaming", isActive: true },
    },
  );

  assert.deepEqual(result, { data: { name: "Updated name" } });
});

test("update without category fields rejects a missing or inactive current category", async () => {
  const missing = await validateCategory(
    { name: "Updated name" },
    { partial: true, currentCategory: null },
  );
  const inactive = await validateCategory(
    { name: "Updated name" },
    {
      partial: true,
      currentCategory: { id: "cat_sepatu", isActive: false },
    },
  );

  assert.equal(missing.status, 400);
  assert.equal(inactive.status, 400);
});

test("product input preserves an explicit categoryId null for validation", () => {
  const result = validateProductInput(
    { name: "Product", description: "Description", price: 10, categoryId: null },
    { partial: true },
  );

  assert.equal(result.error, null);
  assert.equal(result.data.categoryId, null);
});
