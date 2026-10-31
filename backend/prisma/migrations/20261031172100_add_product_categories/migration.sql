-- CreateTable
CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "Product" ADD COLUMN "categoryId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Category_name_key" ON "Category"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Category_slug_key" ON "Category"("slug");

-- Seed target categories for the existing catalog. Sepatu is retained but inactive.
INSERT INTO "Category" ("id", "name", "slug", "isActive", "createdAt", "updatedAt")
VALUES
    ('cat_smartphone_tablet', 'Smartphone & Tablet', 'smartphone-tablet', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_laptop_komputer', 'Laptop & Komputer', 'laptop-komputer', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_audio_headphone', 'Audio & Headphone', 'audio-headphone', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_gaming', 'Gaming', 'gaming', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_wearable_smartwatch', 'Wearable & Smartwatch', 'wearable-smartwatch', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_aksesoris_gadget', 'Aksesoris Gadget', 'aksesoris-gadget', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_sepatu', 'Sepatu', 'sepatu', false, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Backfill relations using the approved mapping for the existing products.
UPDATE "Product"
SET "categoryId" = CASE "name"
    WHEN 'iPhone 15 Pro 128GB' THEN 'cat_smartphone_tablet'
    WHEN 'MacBook Air M2' THEN 'cat_laptop_komputer'
    WHEN 'Gaming Mouse RGB' THEN 'cat_gaming'
    WHEN 'Sony WH-1000XM5' THEN 'cat_audio_headphone'
    WHEN 'Wireless Headphones' THEN 'cat_audio_headphone'
    WHEN 'Smartwatch Sport' THEN 'cat_wearable_smartwatch'
    WHEN 'Nike Air Jordan' THEN 'cat_sepatu'
END
WHERE "name" IN (
    'iPhone 15 Pro 128GB',
    'MacBook Air M2',
    'Gaming Mouse RGB',
    'Sony WH-1000XM5',
    'Wireless Headphones',
    'Smartwatch Sport',
    'Nike Air Jordan'
);

-- Fail rather than leave an existing product without its new category relation.
DO $$
DECLARE
    unmapped_products INTEGER;
BEGIN
    SELECT COUNT(*)
    INTO unmapped_products
    FROM "Product"
    WHERE "categoryId" IS NULL;

    IF unmapped_products > 0 THEN
        RAISE EXCEPTION 'Category backfill incomplete: % product(s) have no categoryId', unmapped_products;
    END IF;
END
$$;

-- AddForeignKey
ALTER TABLE "Product"
ADD CONSTRAINT "Product_categoryId_fkey"
FOREIGN KEY ("categoryId") REFERENCES "Category"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
