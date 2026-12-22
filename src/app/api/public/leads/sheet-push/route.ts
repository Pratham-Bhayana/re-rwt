import { NextResponse } from "next/server";
import { syncPushedRows } from "@/lib/lead-sync";
import { rateLimit } from "@/lib/rate-limit";
import type { TableRow } from "@/lib/table-parse";

/**
 * Receives rows from the Google Apps Script snippet shown in
 * Admin → Leads → Import & sync (for sheets that are not shared by link).
 */
export async function POST(request: Request) {
  const url = new URL(request.url);
  const token = request.headers.get("x-rwt-token") || url.searchParams.get("token") || "";
  if (!token || !rateLimit(`sheet-push:${token}`, 60, 60 * 60 * 1000).ok) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json().catch(() => ({}))) as { rows?: TableRow[] };
    const rows = Array.isArray(body.rows) ? body.rows.slice(0, 500) : [];
    const result = await syncPushedRows(token, rows);
    if (!result) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    console.error("[sheet-push]", error);
    return NextResponse.json({ ok: false, error: "Import failed" }, { status: 500 });
  }
}
