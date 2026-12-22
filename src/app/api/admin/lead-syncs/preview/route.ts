import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { fetchSheetRows, parseSheetUrl } from "@/lib/lead-sync";
import { looksLikeMetaLeads } from "@/lib/table-parse";

/** Checks a Google Sheet link before connecting it. */
export async function POST(request: Request) {
  try {
    await requireArea("leads");
    const body = await readJson(request);
    const { sheetId, gid } = parseSheetUrl(String(body.sheetUrl || ""));
    if (!sheetId) return jsonError("Paste the full Google Sheets link.");
    try {
      const { headers, rows } = await fetchSheetRows(sheetId, gid);
      return jsonOk({ headers, sample: rows.slice(0, 5), total: rows.length, meta: looksLikeMetaLeads(headers) });
    } catch (error) {
      return jsonError(error instanceof Error ? error.message : "Could not read the sheet.");
    }
  } catch (error) {
    return publicError(error);
  }
}
