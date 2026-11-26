import AdminShell from "@/components/AdminShell";
import AdminResumeClient from "@/components/AdminResumeClient";
import { requireAdminPage } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { fallbackResumeExtras, parseResumeExtras, resumeExtrasToForm } from "@/lib/resume-extras";

export default async function AdminResumePage() {
  await requireAdminPage();
  const row = await prisma.resumeExtras.findUnique({ where: { id: 1 } });
  const extras = (row && parseResumeExtras(row)) || fallbackResumeExtras;

  return (
    <AdminShell>
      <AdminResumeClient initial={resumeExtrasToForm(extras)} />
    </AdminShell>
  );
}
