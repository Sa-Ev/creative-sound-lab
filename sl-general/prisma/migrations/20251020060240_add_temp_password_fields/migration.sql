-- AlterTable
ALTER TABLE "Admin" ADD COLUMN     "tempPassword" TEXT,
ADD COLUMN     "tempPasswordExpiry" TIMESTAMP(3);
