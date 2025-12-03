-- AlterTable
ALTER TABLE "Artist" ADD COLUMN     "country" TEXT,
ADD COLUMN     "genre" TEXT,
ADD COLUMN     "languages" TEXT,
ADD COLUMN     "photos" TEXT[] DEFAULT ARRAY[]::TEXT[];
