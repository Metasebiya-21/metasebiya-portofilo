import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getClientIp, isRateLimited, SESSION_ID_PATTERN } from "@/lib/rate-limit";

type Body = { path?: unknown; sessionId?: unknown };

const PATH_PATTERN = /^\/[A-Za-z0-9\-._~/%]{0,199}$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Body;
  const path = typeof body.path === "string" ? body.path.trim() : "";
  const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";

  if (!PATH_PATTERN.test(path) || !SESSION_ID_PATTERN.test(sessionId)) {
    return NextResponse.json({ error: "Invalid path or sessionId." }, { status: 400 });
  }
  if (await isRateLimited("visit", request, 60)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  try {
    await prisma.visitorEvent.create({
      data: {
        sessionId,
        path,
        ip: getClientIp(request),
        country: request.headers.get("x-vercel-ip-country")?.slice(0, 8),
        city: request.headers.get("x-vercel-ip-city")?.slice(0, 100),
        userAgent: request.headers.get("user-agent")?.slice(0, 500),
      },
    });
  } catch {
    // Keep UX non-blocking when analytics insert fails.
  }

  return NextResponse.json({ ok: true });
}
