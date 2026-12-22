import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { parseSheetUrl } from "@/lib/lead-sync";
import { randomToken } from "@/lib/tokens";
import { LeadSync } from "@/models/LeadSync";

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    if (session.role !== "admin") return jsonError("Only admins can change lead sources.", 403);
    const { id } = await ctx.params;
    const item = await LeadSync.findById(id);
    if (!item) return jsonError("Source not found.", 404);
    const body = await readJson(request);
    if (body.name !== undefined) item.name = String(body.name).trim() || item.name;
    if (body.autoSync !== undefined) item.autoSync = Boolean(body.autoSync);
    if (body.notifyNew !== undefined) item.notifyNew = Boolean(body.notifyNew);
    if (body.intervalMinutes !== undefined) item.intervalMinutes = Math.max(5, Number(body.intervalMinutes) || 15);
    if (body.tags !== undefined) {
      item.tags = (Array.isArray(body.tags) ? body.tags : String(body.tags).split(","))
        .map((t) => String(t).trim())
        .filter(Boolean);
    }
    if (body.sheetUrl !== undefined && item.kind === "google_sheet") {
      const parsed = parseSheetUrl(String(body.sheetUrl));
      if (!parsed.sheetId) return jsonError("Paste the full Google Sheets link.");
      item.sheetUrl = String(body.sheetUrl);
      item.sheetId = parsed.sheetId;
      item.gid = parsed.gid;
    }
    if (body.rotateToken && item.kind === "sheet_push") item.pushToken = randomToken(20);
    await item.save();
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}

export async function DELETE(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    if (session.role !== "admin") return jsonError("Only admins can remove lead sources.", 403);
    const { id } = await ctx.params;
    await LeadSync.findByIdAndDelete(id);
    await writeAudit({ user: session.sub, action: "delete", entity: "LeadSync", entityId: id });
    return jsonOk({ deleted: true });
  } catch (error) {
    return publicError(error);
  }
}
