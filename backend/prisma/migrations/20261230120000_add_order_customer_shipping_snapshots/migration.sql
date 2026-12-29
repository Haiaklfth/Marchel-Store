-- Store checkout recipient and shipping details as order-time snapshots.
ALTER TABLE "Order"
ADD COLUMN "customerSnapshot" JSONB,
ADD COLUMN "shippingSnapshot" JSONB,
ADD COLUMN "shippingCost" DECIMAL(12, 2);
