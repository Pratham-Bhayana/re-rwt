import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { deleteProposals } from "@/lib/billing-delete";
import { clientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("proposals");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    const ids = Array.isArray(body.ids) ? body.ids.map(String) : [];
    if (!ids.length) return jsonError("Select at least one quotation.");
    const result = await deleteProposals(ids);
    if (!result.deleted.length && result.blocked.length) return jsonError("Delete the linked invoice first.", 409);
    await writeAudit({
      user: session.sub,
      action: "bulk_delete",
      entity: "Proposal",
      diff: { deleted: result.deleted, blocked: result.blocked },
      ip: clientIp(request),
    });
    return jsonOk({ deleted: result.deleted.length, blocked: result.blocked.length });
  } catch (error) {
    return publicError(error);
  }
}
