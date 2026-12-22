import { connectDb } from "@/lib/db";
import { importRows, normalizeRow, realignByTestLeads, type ImportSummary } from "@/lib/meta-leads";
import { fetchMetaLeads, metaConfigured } from "@/lib/meta-api";
import { parseTable, type TableRow } from "@/lib/table-parse";
import { Lead } from "@/models/Lead";
import { LeadSync } from "@/models/LeadSync";

/** Max new leads handled per run, so a sync fits inside one serverless request. */
const PER_RUN = 60;

export function parseSheetUrl(url: string) {
  const trimmed = url.trim();
  const published = /\/spreadsheets\/d\/e\/([\w-]+)/.exec(trimmed);
  const id = /\/spreadsheets\/d\/([\w-]+)/.exec(trimmed)?.[1] || "";
  const gid = /[#&?]gid=(\d+)/.exec(trimmed)?.[1] || "";
  if (published) return { sheetId: `e/${published[1]}`, gid };
  return { sheetId: id, gid };
}

export function sheetCsvUrl(sheetId: string, gid: string) {
  if (sheetId.startsWith("e/")) {
    return `https://docs.google.com/spreadsheets/d/${sheetId}/pub?output=csv${gid ? `&gid=${gid}` : ""}`;
  }
  return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv${gid ? `&gid=${gid}` : ""}`;
}

export async function fetchSheetRows(sheetId: string, gid: string): Promise<{ headers: string[]; rows: TableRow[] }> {
  if (!sheetId) throw new Error("That does not look like a Google Sheets link.");
  const res = await fetch(sheetCsvUrl(sheetId, gid), { redirect: "follow", cache: "no-store" });
  const type = res.headers.get("content-type") || "";
  if (!res.ok || type.includes("text/html")) {
    throw new Error(
      "Could not read the sheet. In Google Sheets click Share → General access → “Anyone with the link” (Viewer), or use the private Apps Script option.",
    );
  }
  return parseTable(await res.text());
}

/** Keeps only rows that are not in the CRM yet (by Meta lead id), oldest first. */
async function onlyNewRows(input: TableRow[], tags: string[]) {
  const rows = realignByTestLeads(input);
  const ids = rows.map((r) => {
    const n = normalizeRow(r, { tags });
    return "error" in n ? "" : n.meta?.leadId || "";
  });
  const known = new Set(
    (await Lead.find({ "meta.leadId": { $in: ids.filter(Boolean) } }, { "meta.leadId": 1 }).lean()).map((l) => l.meta?.leadId || ""),
  );
  const fresh = rows.filter((_, i) => !ids[i] || !known.has(ids[i]));
  return { fresh, alreadySynced: rows.length - fresh.length };
}

async function record(sourceId: unknown, summary: ImportSummary | null, error?: string) {
  await LeadSync.updateOne(
    { _id: String(sourceId) },
    {
      $set: {
        lastSyncedAt: new Date(),
        lastStatus: error ? "error" : "ok",
        lastMessage: error
          ? error.slice(0, 300)
          : `${summary?.created || 0} new · ${summary?.updated || 0} refreshed · ${summary?.duplicates || 0} duplicates · ${summary?.skipped || 0} skipped${
              summary?.errors?.length ? ` (row ${summary.errors[0].row}: ${summary.errors[0].reason})` : ""
            }`,
      },
      $inc: {
        "stats.runs": 1,
        "stats.created": summary?.created || 0,
        "stats.updated": summary?.updated || 0,
        "stats.skipped": summary?.skipped || 0,
      },
    },
  );
}

export async function syncGoogleSheet(sourceId: string) {
  await connectDb();
  const source = await LeadSync.findById(sourceId).lean();
  if (!source || source.kind !== "google_sheet") throw new Error("Sync source not found.");
  try {
    const { rows } = await fetchSheetRows(source.sheetId, source.gid);
    const { fresh, alreadySynced } = await onlyNewRows(rows, source.tags);
    const summary = await importRows(fresh, {
      tags: source.tags,
      notify: source.notifyNew && (source.stats?.runs || 0) > 0,
      syncSource: source.name,
    }, PER_RUN);
    await record(source._id, summary);
    return { ...summary, alreadySynced, totalRows: rows.length, remaining: Math.max(0, fresh.length - PER_RUN) };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Sync failed";
    await record(source._id, null, message);
    throw error;
  }
}

/** Rows pushed by the Google Apps Script snippet (private sheets). */
export async function syncPushedRows(token: string, rows: TableRow[]) {
  await connectDb();
  const source = await LeadSync.findOne({ kind: "sheet_push", pushToken: token }).lean();
  if (!source || !token) return null;
  const { fresh, alreadySynced } = await onlyNewRows(rows, source.tags);
  const summary = await importRows(fresh, { tags: source.tags, notify: source.notifyNew && (source.stats?.runs || 0) > 0, syncSource: source.name }, PER_RUN);
  await record(source._id, summary);
  return { ...summary, alreadySynced };
}

export async function syncMetaApi(sourceId?: string) {
  await connectDb();
  if (!metaConfigured()) throw new Error("Meta API is not configured. Add META_PAGE_ID and META_PAGE_ACCESS_TOKEN.");
  const source = sourceId
    ? await LeadSync.findById(sourceId).lean()
    : await LeadSync.findOne({ kind: "meta_api" }).lean();
  if (!source) throw new Error("Meta sync source not found.");
  try {
    // Re-read a small overlap so nothing is missed between runs.
    const since = source.lastSyncedAt ? new Date(new Date(source.lastSyncedAt).getTime() - 2 * 60 * 60 * 1000) : undefined;
    const rows = await fetchMetaLeads({ since, max: 600 });
    const { fresh, alreadySynced } = await onlyNewRows(rows, source.tags);
    const summary = await importRows(fresh, {
      tags: source.tags,
      notify: source.notifyNew && (source.stats?.runs || 0) > 0,
      syncSource: source.name,
    }, PER_RUN);
    await record(source._id, summary);
    return { ...summary, alreadySynced, totalRows: rows.length, remaining: Math.max(0, fresh.length - PER_RUN) };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Sync failed";
    await record(source._id, null, message);
    throw error;
  }
}

/** Called from the cron: runs every auto-sync source whose interval has passed. */
export async function runDueLeadSyncs() {
  const sources = await LeadSync.find({ autoSync: true, kind: { $in: ["google_sheet", "meta_api"] } }).lean();
  const now = Date.now();
  const results: { name: string; ok: boolean; message: string }[] = [];
  for (const source of sources.slice(0, 5)) {
    const due = !source.lastSyncedAt || now - new Date(source.lastSyncedAt).getTime() >= (source.intervalMinutes || 15) * 60 * 1000;
    if (!due) continue;
    try {
      const r = source.kind === "google_sheet" ? await syncGoogleSheet(String(source._id)) : await syncMetaApi(String(source._id));
      results.push({ name: source.name, ok: true, message: `${r.created} new` });
    } catch (error) {
      results.push({ name: source.name, ok: false, message: error instanceof Error ? error.message : "failed" });
    }
  }
  return results;
}
