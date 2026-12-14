import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { readUnsubscribe } from "@/lib/tokens";
import { Unsubscribe } from "@/models/Unsubscribe";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") || "";
  const email = readUnsubscribe(token);
  if (!email) return NextResponse.json({ ok: false, error: "Invalid link." }, { status: 400 });
  await connectDb();
  await Unsubscribe.findOneAndUpdate({ email }, { email, reason: "one-click" }, { upsert: true });
  return NextResponse.json({ ok: true, email });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { token?: string; reason?: string };
  const email = readUnsubscribe(String(body.token || ""));
  if (!email) return NextResponse.json({ ok: false, error: "Invalid link." }, { status: 400 });
  await connectDb();
  await Unsubscribe.findOneAndUpdate({ email }, { email, reason: body.reason || "form" }, { upsert: true });
  return NextResponse.json({ ok: true });
}
