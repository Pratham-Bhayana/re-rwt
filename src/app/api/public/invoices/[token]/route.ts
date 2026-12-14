import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { Invoice } from "@/models/Invoice";

export async function GET(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  await connectDb();
  const item = await Invoice.findOne({ publicToken: token }).lean();
  if (!item) return NextResponse.json({ ok: false }, { status: 404 });
  return NextResponse.json({ ok: true, item });
}
