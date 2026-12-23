import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { deleteLeads } from "@/lib/lead-delete";
import { canDeleteLeads } from "@/lib/permissions";
import { clientIp } from "@/lib/rate-limit";
import { Lead } from "@/models/Lead";

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("leads");
    if (!canDeleteLeads(session.role)) return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    let ids = Array.isArray(body.ids) ? body.ids.map(String) : [];
    if (body.testLeads === true) {
      const testLeads = await Lead.find({ tags: "Test lead" }).select("_id").lean();
      ids = testLeads.map((lead) => String(lead._id));
    }
    if (!ids.length) return jsonError(body.testLeads === true ? "No test leads to delete." : "Select at least one lead.");
    const result = await deleteLeads(ids);
    if (!result.deleted.length && result.blocked.length) {
      return jsonError("This lead has a linked quotation or invoice. Delete those first.", 409);
    }
    await writeAudit({
      user: session.sub,
      action: body.testLeads === true ? "delete_test_leads" : "bulk_delete",
      entity: "Lead",
      diff: { deleted: result.deleted, blocked: result.blocked },
      ip: clientIp(request),
    });
    return jsonOk({ deleted: result.deleted.length, blocked: result.blocked.length });
  } catch (error) {
    return publicError(error);
  }
}
