-- Add merchant bank account management and immutable per-order transfer instructions.
CREATE TABLE "BankAccount" (
    "id" TEXT NOT NULL,
    "bankName" TEXT NOT NULL,
    "accountHolder" TEXT NOT NULL,
    "accountNumber" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BankAccount_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "BankAccount_isActive_createdAt_idx"
ON "BankAccount"("isActive", "createdAt");

ALTER TABLE "Order"
ADD COLUMN "paymentMethod" TEXT,
ADD COLUMN "transferAccountSnapshot" JSONB;
