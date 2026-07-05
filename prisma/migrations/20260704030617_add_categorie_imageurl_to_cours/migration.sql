/*
  Warnings:

  - Added the required column `categorie` to the `cours` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "cours" ADD COLUMN     "categorie" TEXT NOT NULL,
ADD COLUMN     "imageUrl" TEXT;
