-- AlterTable
ALTER TABLE "paiements" ADD COLUMN "reference" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "paiements_reference_key" ON "paiements"("reference");
