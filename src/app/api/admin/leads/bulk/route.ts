import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { canDeleteLeads, canMutateLeads } from "@/lib/permissions";
import { clientIp } from "@/lib/rate-limit";
import { SequenceEnrollment } from "@/models/SequenceEnrollment";
import { Lead } from "@/models/Lead";
import { deleteLeads } from "@/lib/lead-delete";

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    const ids = Array.isArray(body.ids) ? body.ids.map(String) : [];
    if (!ids.length) return jsonError("Select at least one lead.");
    const action = String(body.action || "");

    if (action === "assign") {
      await Lead.updateMany({ _id: { $in: ids } }, { $set: { assignedTo: body.assignedTo || null } });
    } else if (action === "stage") {
      await Lead.updateMany({ _id: { $in: ids } }, { $set: { stage: body.stage, lostReason: body.lostReason || "" } });
    } else if (action === "tag") {
      await Lead.updateMany({ _id: { $in: ids } }, { $addToSet: { tags: String(body.tag || "") } });
    } else if (action === "enroll") {
      for (const id of ids) {
        await SequenceEnrollment.findOneAndUpdate(
          { lead: id, sequence: String(body.sequenceId || "") },
          { lead: id, sequence: String(body.sequenceId || ""), currentStep: 0, nextRunAt: new Date(), status: "active" },
          { upsert: true },
        );
      }
    } else if (action === "delete") {
      if (!canDeleteLeads(session.role)) return jsonError("You do not have access.", 403);
      const result = await deleteLeads(ids);
      if (!result.deleted.length && result.blocked.length) {
        return jsonError("This lead has a linked quotation or invoice. Delete those first.", 409);
      }
      await writeAudit({ user: session.sub, action: "bulk_delete", entity: "Lead", diff: { deleted: result.deleted, blocked: result.blocked }, ip: clientIp(request) });
      return jsonOk({ deleted: result.deleted.length, blocked: result.blocked.length });
    } else {
      return jsonError("Unknown action.");
    }

    await writeAudit({
      user: session.sub,
      action: `bulk_${action}`,
      entity: "Lead",
      diff: { ids, body },
      ip: clientIp(request),
    });
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
