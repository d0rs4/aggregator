/*
  Warnings:

  - You are about to drop the column `jobCategory` on the `jobs` table. All the data in the column will be lost.
  - Added the required column `jobcategoriesId` to the `jobs` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updateDate` to the `jobs` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "jobcategories" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "jobCategory" TEXT NOT NULL,
    "createDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateDate" DATETIME NOT NULL
);

-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_jobs" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "jobTitle" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "link" TEXT NOT NULL,
    "createDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateDate" DATETIME NOT NULL,
    "jobcategoriesId" TEXT NOT NULL,
    CONSTRAINT "jobs_jobcategoriesId_fkey" FOREIGN KEY ("jobcategoriesId") REFERENCES "jobcategories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_jobs" ("companyName", "description", "id", "jobTitle", "link", "location") SELECT "companyName", "description", "id", "jobTitle", "link", "location" FROM "jobs";
DROP TABLE "jobs";
ALTER TABLE "new_jobs" RENAME TO "jobs";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
