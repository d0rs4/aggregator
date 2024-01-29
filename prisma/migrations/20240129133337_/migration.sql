/*
  Warnings:

  - You are about to drop the `jobcategories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `jobcategoriesId` on the `jobs` table. All the data in the column will be lost.
  - Added the required column `jobCategoriesId` to the `jobs` table without a default value. This is not possible if the table is not empty.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "jobcategories";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "jobCategories" (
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
    "description" TEXT NOT NULL,
    "link" TEXT NOT NULL,
    "createDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateDate" DATETIME NOT NULL,
    "jobCategoriesId" TEXT NOT NULL,
    "contractTypesId" TEXT NOT NULL,
    "provincesId" TEXT NOT NULL,
    "salariesId" TEXT NOT NULL,
    "locationTypesId" TEXT NOT NULL,
    "noExperienceRequired" BOOLEAN NOT NULL,
    CONSTRAINT "jobs_jobCategoriesId_fkey" FOREIGN KEY ("jobCategoriesId") REFERENCES "jobCategories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_contractTypesId_fkey" FOREIGN KEY ("contractTypesId") REFERENCES "contractTypes" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_provincesId_fkey" FOREIGN KEY ("provincesId") REFERENCES "provinces" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_salariesId_fkey" FOREIGN KEY ("salariesId") REFERENCES "salaries" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_locationTypesId_fkey" FOREIGN KEY ("locationTypesId") REFERENCES "locationTypes" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_jobs" ("companyName", "contractTypesId", "createDate", "description", "id", "jobTitle", "link", "locationTypesId", "noExperienceRequired", "provincesId", "salariesId", "updateDate") SELECT "companyName", "contractTypesId", "createDate", "description", "id", "jobTitle", "link", "locationTypesId", "noExperienceRequired", "provincesId", "salariesId", "updateDate" FROM "jobs";
DROP TABLE "jobs";
ALTER TABLE "new_jobs" RENAME TO "jobs";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
