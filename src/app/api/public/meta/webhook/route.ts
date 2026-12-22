import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { importRows } from "@/lib/meta-leads";
import { fetchMetaLead, metaConfigured, verifyMetaSignature } from "@/lib/meta-api";
import { LeadSync } from "@/models/LeadSync";

/** Meta webhook verification (GET) — paste this URL and META_WEBHOOK_VERIFY_TOKEN in the Meta app. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge") || "";
  if (mode === "subscribe" && token && token === process.env.META_WEBHOOK_VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }
  return new Response("Forbidden", { status: 403 });
}

type LeadgenChange = { field?: string; value?: { leadgen_id?: string; form_id?: string; page_id?: string } };

/** Realtime "leadgen" events: fetch the full lead and add it to the CRM. */
export async function POST(request: Request) {
  const raw = await request.text();
  if (!verifyMetaSignature(raw, request.headers.get("x-hub-signature-256"))) {
    return new Response("Invalid signature", { status: 401 });
  }
  if (!metaConfigured()) return NextResponse.json({ ok: true, skipped: "not configured" });
  try {
    const body = JSON.parse(raw) as { entry?: { changes?: LeadgenChange[] }[] };
    const ids = (body.entry || [])
      .flatMap((e) => e.changes || [])
      .filter((c) => c.field === "leadgen" && c.value?.leadgen_id)
      .map((c) => String(c.value!.leadgen_id));
    if (!ids.length) return NextResponse.json({ ok: true });
    await connectDb();
    const source = await LeadSync.findOne({ kind: "meta_api" }).lean();
    const rows = [];
    for (const id of ids.slice(0, 20)) {
      try {
        rows.push(await fetchMetaLead(id));
      } catch (error) {
        console.error("[meta webhook] fetch", id, error);
      }
    }
    const summary = await importRows(rows, {
      tags: source?.tags || [],
      notify: source ? source.notifyNew : true,
      syncSource: "Meta webhook",
    });
    return NextResponse.json({ ok: true, ...summary });
  } catch (error) {
    console.error("[meta webhook]", error);
    // 200 so Meta does not disable the subscription; the scheduled sync will catch up.
    return NextResponse.json({ ok: false });
  }
}
