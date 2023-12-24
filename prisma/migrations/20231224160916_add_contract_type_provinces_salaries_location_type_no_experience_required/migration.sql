/*
  Warnings:

  - You are about to drop the column `location` on the `jobs` table. All the data in the column will be lost.
  - Added the required column `contractTypesId` to the `jobs` table without a default value. This is not possible if the table is not empty.
  - Added the required column `locationTypesId` to the `jobs` table without a default value. This is not possible if the table is not empty.
  - Added the required column `noExperienceRequired` to the `jobs` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provincesId` to the `jobs` table without a default value. This is not possible if the table is not empty.
  - Added the required column `salariesId` to the `jobs` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "contractTypes" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "contract" TEXT NOT NULL,
    "createDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateDate" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "provinces" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "province" TEXT NOT NULL,
    "createDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateDate" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "salaries" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "salary" TEXT NOT NULL,
    "createDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateDate" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "locationTypes" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "location" TEXT NOT NULL,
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
    "jobcategoriesId" TEXT NOT NULL,
    "contractTypesId" TEXT NOT NULL,
    "provincesId" TEXT NOT NULL,
    "salariesId" TEXT NOT NULL,
    "locationTypesId" TEXT NOT NULL,
    "noExperienceRequired" BOOLEAN NOT NULL,
    CONSTRAINT "jobs_jobcategoriesId_fkey" FOREIGN KEY ("jobcategoriesId") REFERENCES "jobcategories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_contractTypesId_fkey" FOREIGN KEY ("contractTypesId") REFERENCES "contractTypes" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_provincesId_fkey" FOREIGN KEY ("provincesId") REFERENCES "provinces" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_salariesId_fkey" FOREIGN KEY ("salariesId") REFERENCES "salaries" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_locationTypesId_fkey" FOREIGN KEY ("locationTypesId") REFERENCES "locationTypes" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_jobs" ("companyName", "createDate", "description", "id", "jobTitle", "jobcategoriesId", "link", "updateDate") SELECT "companyName", "createDate", "description", "id", "jobTitle", "jobcategoriesId", "link", "updateDate" FROM "jobs";
DROP TABLE "jobs";
ALTER TABLE "new_jobs" RENAME TO "jobs";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
