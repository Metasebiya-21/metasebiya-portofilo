import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getClientIp, isRateLimited, SESSION_ID_PATTERN } from "@/lib/rate-limit";

type Body = { projectId?: unknown; sessionId?: unknown };

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Body;
  const projectId = body.projectId;
  const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";

  if (!Number.isSafeInteger(projectId) || (projectId as number) < 1 || !SESSION_ID_PATTERN.test(sessionId)) {
    return NextResponse.json({ error: "Invalid projectId or sessionId." }, { status: 400 });
  }
  if (await isRateLimited("project-click", request, 30)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  try {
    // Title and link come from the database so clients cannot inject arbitrary values.
    const project = await prisma.project.findUnique({
      where: { id: projectId as number },
      select: { id: true, title: true, link: true },
    });
    if (!project) return NextResponse.json({ error: "Unknown project." }, { status: 404 });

    await prisma.projectClick.create({
      data: {
        projectId: project.id,
        projectTitle: project.title,
        projectLink: project.link || null,
        sessionId,
        ip: getClientIp(request),
        country: request.headers.get("x-vercel-ip-country")?.slice(0, 8),
      },
    });
  } catch {
    // Keep UX non-blocking when analytics insert fails.
  }

  return NextResponse.json({ ok: true });
}
