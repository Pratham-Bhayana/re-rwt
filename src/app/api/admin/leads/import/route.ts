import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { canMutateLeads } from "@/lib/permissions";
import { clientIp } from "@/lib/rate-limit";
import { importRows, IMPORT_FIELDS, type ImportField } from "@/lib/meta-leads";
import type { TableRow } from "@/lib/table-parse";

/** Imports up to 50 rows per call; the import screen sends big files in chunks. */
export async function POST(request: Request) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    const rows = (Array.isArray(body.rows) ? body.rows : []).slice(0, 50) as TableRow[];
    const rawMapping = (body.mapping || {}) as Record<string, string>;
    const mapping = Object.fromEntries(
      Object.entries(rawMapping).filter(([field, header]) => IMPORT_FIELDS.includes(field as ImportField) && header),
    ) as Partial<Record<ImportField, string>>;
    const tags = (Array.isArray(body.tags) ? body.tags : String(body.tags || "").split(","))
      .map((t) => String(t).trim())
      .filter(Boolean);
    const summary = await importRows(rows, {
      mapping,
      tags,
      notify: Boolean(body.notify),
      source: body.mode === "meta" ? "meta_ads" : body.mode === "generic" ? "import" : undefined,
      syncSource: String(body.fileName || "File import"),
    });
    await writeAudit({ user: session.sub, action: "import", entity: "Lead", diff: summary, ip: clientIp(request) });
    return jsonOk({ ...summary });
  } catch (error) {
    return publicError(error);
  }
}
