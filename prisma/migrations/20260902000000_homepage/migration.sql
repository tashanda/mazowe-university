CREATE TABLE "Homepage" (
  "id" TEXT PRIMARY KEY,
  "title" TEXT NOT NULL,
  "introduction" TEXT NOT NULL,
  "updatedBy" TEXT NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL
);
ALTER TABLE "Homepage" ENABLE ROW LEVEL SECURITY;
