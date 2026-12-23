import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { deleteInvoices } from "@/lib/billing-delete";
import { clientIp } from "@/lib/rate-limit";
import { Invoice } from "@/models/Invoice";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("invoices");
    const { id } = await ctx.params;
    const item = await Invoice.findById(id).populate("client", "name company email").lean();
    if (!item) return jsonError("Invoice not found.", 404);
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("invoices");
    const { id } = await ctx.params;
    const item = await Invoice.findByIdAndUpdate(id, await readJson(request), { new: true });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}

export async function DELETE(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("invoices");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const force = new URL(request.url).searchParams.get("force") === "1";
    const invoice = await Invoice.findById(id).select("number payments");
    if (!invoice) return jsonError("Invoice not found.", 404);
    const payments = invoice.payments?.length || 0;
    if (payments && !force) {
      return jsonError(`This invoice has ${payments} payment(s) and receipts. Deleting it removes them too.`, 409);
    }
    await deleteInvoices([id], true);
    await writeAudit({
      user: session.sub,
      action: "delete",
      entity: "Invoice",
      entityId: id,
      diff: { number: invoice.number, payments },
      ip: clientIp(request),
    });
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
