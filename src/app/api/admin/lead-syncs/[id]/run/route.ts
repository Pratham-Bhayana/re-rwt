import { jsonError, jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { canMutateLeads } from "@/lib/permissions";
import { syncGoogleSheet, syncMetaApi } from "@/lib/lead-sync";
import { LeadSync } from "@/models/LeadSync";

/** "Sync now" button. */
export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const source = await LeadSync.findById(id).lean();
    if (!source) return jsonError("Source not found.", 404);
    try {
      const result = source.kind === "meta_api" ? await syncMetaApi(id) : source.kind === "google_sheet" ? await syncGoogleSheet(id) : null;
      if (!result) return jsonError("This source receives rows from Apps Script; it cannot be pulled.");
      return jsonOk({ result });
    } catch (error) {
      return jsonError(error instanceof Error ? error.message : "Sync failed", 400);
    }
  } catch (error) {
    return publicError(error);
  }
}
