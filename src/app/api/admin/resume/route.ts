import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { invalidatePortfolioCache } from "@/lib/portfolio-cache";
import { parseResumeExtras } from "@/lib/resume-extras";

export async function PUT(request: NextRequest) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = parseResumeExtras(await request.json().catch(() => null));
  if (!data) {
    return NextResponse.json(
      { error: "Invalid resume data. Check that every row is filled in and nothing is too long." },
      { status: 400 },
    );
  }

  await prisma.resumeExtras.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } });
  await invalidatePortfolioCache({ resume: true });
  return NextResponse.json({ ok: true });
}
