/*
  Warnings:

  - You are about to drop the column `type` on the `ArtistLink` table. All the data in the column will be lost.
  - Made the column `photoUrl` on table `Artist` required. This step will fail if there are existing NULL values in that column.
  - Made the column `description` on table `Artist` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "ArtistLink_artistId_type_key";

-- AlterTable
ALTER TABLE "Artist" ALTER COLUMN "photoUrl" SET NOT NULL,
ALTER COLUMN "description" SET NOT NULL;

-- AlterTable
ALTER TABLE "ArtistLink" DROP COLUMN "type";

-- DropEnum
DROP TYPE "LinkType";
