import { NextResponse } from "next/server";
import { runCron } from "@/lib/cron";

function authorized(request: Request) {
  const header = request.headers.get("authorization") || "";
  const bearer = header.startsWith("Bearer ") ? header.slice(7) : "";
  const alt = request.headers.get("x-cron-secret") || "";
  const secret = process.env.CRON_SECRET;
  return Boolean(secret && (bearer === secret || alt === secret));
}

export async function POST(request: Request) {
  if (!authorized(request)) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  try {
    const result = await runCron();
    return NextResponse.json(result);
  } catch (error) {
    console.error("[cron]", error);
    return NextResponse.json({ ok: false, error: "Cron failed" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  return POST(request);
}
