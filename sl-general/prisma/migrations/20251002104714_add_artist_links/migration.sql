/*
  Warnings:

  - You are about to drop the column `links` on the `Artist` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "LinkType" AS ENUM ('WEBSITE', 'INSTAGRAM', 'FACEBOOK', 'YOUTUBE', 'SPOTIFY');

-- AlterTable
ALTER TABLE "Artist" DROP COLUMN "links";

-- CreateTable
CREATE TABLE "ArtistLink" (
    "id" SERIAL NOT NULL,
    "type" "LinkType" NOT NULL,
    "url" TEXT NOT NULL,
    "artistId" INTEGER NOT NULL,

    CONSTRAINT "ArtistLink_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ArtistLink_artistId_type_key" ON "ArtistLink"("artistId", "type");

-- AddForeignKey
ALTER TABLE "ArtistLink" ADD CONSTRAINT "ArtistLink_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES "Artist"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
