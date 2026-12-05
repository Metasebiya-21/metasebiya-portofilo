import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { isAdminRequest } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { invalidatePortfolioCache } from "@/lib/portfolio-cache";
import { parseResumeProfile } from "@/lib/resume-profiles";

// Body: { profile, isNew }. isNew refuses to overwrite an existing slug; otherwise the slug's profile is upserted.
export async function PUT(request: NextRequest) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = record(await request.json().catch(() => null));
  const data = parseResumeProfile(body.profile);
  if (!data) {
    return NextResponse.json(
      { error: "Invalid resume data. Check that every row is filled in and nothing is too long." },
      { status: 400 },
    );
  }

  if (body.isNew === true) {
    try {
      await prisma.resumeProfile.create({ data });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        return NextResponse.json({ error: `A resume with the URL key "${data.slug}" already exists.` }, { status: 409 });
      }
      throw error;
    }
  } else {
    await prisma.resumeProfile.upsert({ where: { slug: data.slug }, update: data, create: data });
  }
  await invalidatePortfolioCache({ resume: true });
  return NextResponse.json({ ok: true, slug: data.slug });
}

export async function DELETE(request: NextRequest) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const slug = request.nextUrl.searchParams.get("slug") ?? "";
  if ((await prisma.resumeProfile.count()) <= 1) {
    return NextResponse.json({ error: "Keep at least one resume." }, { status: 400 });
  }
  await prisma.resumeProfile.deleteMany({ where: { slug } });
  await invalidatePortfolioCache({ resume: true });
  return NextResponse.json({ ok: true });
}

function record(value: unknown) {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}
