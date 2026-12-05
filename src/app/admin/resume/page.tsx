import AdminShell from "@/components/AdminShell";
import AdminResumeClient from "@/components/AdminResumeClient";
import { requireAdminPage } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { fallbackResumeProfiles, parseResumeProfile, resumeProfileToForm, type ResumeProfile } from "@/lib/resume-profiles";

// ?v=<slug> edits that resume; ?v=new starts a new one as a copy of the first.
export default async function AdminResumePage({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  await requireAdminPage();
  const { v } = await searchParams;
  const rows = await prisma.resumeProfile.findMany({ orderBy: [{ sortOrder: "asc" }, { slug: "asc" }] });
  const saved = rows.map(parseResumeProfile).filter((p): p is ResumeProfile => p !== null);
  // Before anything is saved, show the built-in resumes so saving them creates the rows.
  const resumes = saved.length ? saved : fallbackResumeProfiles;
  const isNew = v === "new";
  const selected = (!isNew && resumes.find((r) => r.slug === v)) || resumes[0];
  const initial = isNew
    ? { ...resumeProfileToForm(selected), slug: "", label: "", sortOrder: String(resumes.length) }
    : resumeProfileToForm(selected);

  return (
    <AdminShell>
      <AdminResumeClient
        key={isNew ? "new" : selected.slug}
        tabs={resumes.map(({ slug, label }) => ({ slug, label }))}
        initial={initial}
        isNew={isNew}
      />
    </AdminShell>
  );
}
