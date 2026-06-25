/*
  Warnings:

  - You are about to drop the column `apartament` on the `Address` table. All the data in the column will be lost.
  - Added the required column `apartment` to the `Address` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Address" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "street" TEXT NOT NULL,
    "streetNumber" TEXT NOT NULL,
    "apartment" INTEGER NOT NULL
);
INSERT INTO "new_Address" ("id", "street", "streetNumber") SELECT "id", "street", "streetNumber" FROM "Address";
DROP TABLE "Address";
ALTER TABLE "new_Address" RENAME TO "Address";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
