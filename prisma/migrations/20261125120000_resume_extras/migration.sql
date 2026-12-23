-- CreateTable
CREATE TABLE "ResumeExtras" (
    "id" INTEGER NOT NULL,
    "phone" TEXT NOT NULL DEFAULT '',
    "skills" JSONB NOT NULL,
    "education" JSONB NOT NULL,
    "highlights" JSONB NOT NULL,
    "projects" JSONB NOT NULL,
    "publications" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ResumeExtras_pkey" PRIMARY KEY ("id")
);
