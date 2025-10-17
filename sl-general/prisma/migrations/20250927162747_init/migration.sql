/*
  Warnings:

  - You are about to drop the `Booking` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Category` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Guide` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Payment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Photo` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PhotoDiary` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PromoCode` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Review` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Tag` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Tour` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TourDate` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TourMaterial` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `UserProcessedPhoto` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Video` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_TourCategories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_TourTags` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_tourId_fkey";

-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_userId_fkey";

-- DropForeignKey
ALTER TABLE "Guide" DROP CONSTRAINT "Guide_userId_fkey";

-- DropForeignKey
ALTER TABLE "Payment" DROP CONSTRAINT "Payment_bookingId_fkey";

-- DropForeignKey
ALTER TABLE "Photo" DROP CONSTRAINT "Photo_tourId_fkey";

-- DropForeignKey
ALTER TABLE "PhotoDiary" DROP CONSTRAINT "PhotoDiary_userId_fkey";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "Review_tourId_fkey";

-- DropForeignKey
ALTER TABLE "Review" DROP CONSTRAINT "Review_userId_fkey";

-- DropForeignKey
ALTER TABLE "Tour" DROP CONSTRAINT "Tour_guideId_fkey";

-- DropForeignKey
ALTER TABLE "TourDate" DROP CONSTRAINT "TourDate_tourId_fkey";

-- DropForeignKey
ALTER TABLE "TourMaterial" DROP CONSTRAINT "TourMaterial_tourId_fkey";

-- DropForeignKey
ALTER TABLE "UserProcessedPhoto" DROP CONSTRAINT "UserProcessedPhoto_userId_fkey";

-- DropForeignKey
ALTER TABLE "Video" DROP CONSTRAINT "Video_tourId_fkey";

-- DropForeignKey
ALTER TABLE "_TourCategories" DROP CONSTRAINT "_TourCategories_A_fkey";

-- DropForeignKey
ALTER TABLE "_TourCategories" DROP CONSTRAINT "_TourCategories_B_fkey";

-- DropForeignKey
ALTER TABLE "_TourTags" DROP CONSTRAINT "_TourTags_A_fkey";

-- DropForeignKey
ALTER TABLE "_TourTags" DROP CONSTRAINT "_TourTags_B_fkey";

-- DropTable
DROP TABLE "Booking";

-- DropTable
DROP TABLE "Category";

-- DropTable
DROP TABLE "Guide";

-- DropTable
DROP TABLE "Payment";

-- DropTable
DROP TABLE "Photo";

-- DropTable
DROP TABLE "PhotoDiary";

-- DropTable
DROP TABLE "PromoCode";

-- DropTable
DROP TABLE "Review";

-- DropTable
DROP TABLE "Tag";

-- DropTable
DROP TABLE "Tour";

-- DropTable
DROP TABLE "TourDate";

-- DropTable
DROP TABLE "TourMaterial";

-- DropTable
DROP TABLE "User";

-- DropTable
DROP TABLE "UserProcessedPhoto";

-- DropTable
DROP TABLE "Video";

-- DropTable
DROP TABLE "_TourCategories";

-- DropTable
DROP TABLE "_TourTags";

-- DropEnum
DROP TYPE "BookingStatus";

-- DropEnum
DROP TYPE "DifficultyLevel";

-- DropEnum
DROP TYPE "MaterialType";

-- DropEnum
DROP TYPE "PaymentMethod";

-- DropEnum
DROP TYPE "PaymentStatus";

-- DropEnum
DROP TYPE "ProcessingStatus";

-- DropEnum
DROP TYPE "Role";

-- CreateTable
CREATE TABLE "Artist" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "photoUrl" TEXT,
    "description" TEXT,
    "links" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Artist_pkey" PRIMARY KEY ("id")
);
