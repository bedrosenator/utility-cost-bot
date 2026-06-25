/*
  Warnings:

  - You are about to drop the column `apartment` on the `Address` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Address" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "street" TEXT NOT NULL,
    "streetNumber" TEXT NOT NULL
);
INSERT INTO "new_Address" ("id", "street", "streetNumber") SELECT "id", "street", "streetNumber" FROM "Address";
DROP TABLE "Address";
ALTER TABLE "new_Address" RENAME TO "Address";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
