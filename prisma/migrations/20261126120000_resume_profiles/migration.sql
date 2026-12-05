-- Turn the single ResumeExtras row into the first of many resume profiles, keeping its data.
ALTER TABLE "ResumeExtras" RENAME TO "ResumeProfile";
ALTER TABLE "ResumeProfile" DROP CONSTRAINT "ResumeExtras_pkey";

ALTER TABLE "ResumeProfile"
  ADD COLUMN "slug" TEXT,
  ADD COLUMN "label" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "role" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "summary" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "sortOrder" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN "experience" JSONB NOT NULL DEFAULT '[]';

-- The existing row becomes the "data-engineer" resume, with the title, summary and visible experience
-- it used to read from the Profile and Experience tables copied in.
UPDATE "ResumeProfile" SET
  "slug" = 'data-engineer',
  "label" = 'Data Engineer',
  "role" = COALESCE((SELECT "role" FROM "Profile" WHERE "id" = 1), ''),
  "summary" = COALESCE((SELECT "summary" FROM "Profile" WHERE "id" = 1), ''),
  "experience" = COALESCE(
    (SELECT jsonb_agg(
       jsonb_build_object('title', "title", 'role', "role", 'period', "period", 'bullets', "bullets")
       ORDER BY "sortOrder", "id")
     FROM "Experience" WHERE "visibleToPublic"),
    '[]'::jsonb)
WHERE "id" = 1;
DELETE FROM "ResumeProfile" WHERE "slug" IS NULL;

ALTER TABLE "ResumeProfile" DROP COLUMN "id";
ALTER TABLE "ResumeProfile"
  ALTER COLUMN "slug" SET NOT NULL,
  ALTER COLUMN "label" DROP DEFAULT,
  ALTER COLUMN "role" DROP DEFAULT,
  ALTER COLUMN "summary" DROP DEFAULT,
  ALTER COLUMN "experience" DROP DEFAULT;
ALTER TABLE "ResumeProfile" ADD CONSTRAINT "ResumeProfile_pkey" PRIMARY KEY ("slug");
