import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { deleteInvoices } from "@/lib/billing-delete";
import { clientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("invoices");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    const ids = Array.isArray(body.ids) ? body.ids.map(String) : [];
    if (!ids.length) return jsonError("Select at least one invoice.");
    const force = body.force === true || new URL(request.url).searchParams.get("force") === "1";
    const result = await deleteInvoices(ids, force);
    if (!result.deleted.length && result.blocked.length) {
      const payments = result.blocked.reduce((sum, item) => sum + item.payments, 0);
      return jsonError(`This invoice has ${payments} payment(s) and receipts. Deleting it removes them too.`, 409);
    }
    await writeAudit({
      user: session.sub,
      action: "bulk_delete",
      entity: "Invoice",
      diff: { deleted: result.deleted, blocked: result.blocked },
      ip: clientIp(request),
    });
    return jsonOk({ deleted: result.deleted.length, blocked: result.blocked.length });
  } catch (error) {
    return publicError(error);
  }
}
