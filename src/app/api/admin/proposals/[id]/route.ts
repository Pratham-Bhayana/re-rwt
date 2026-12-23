import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { deleteProposals } from "@/lib/billing-delete";
import { documentTotals } from "@/lib/money";
import { clientIp } from "@/lib/rate-limit";
import { Invoice } from "@/models/Invoice";
import { Proposal } from "@/models/Proposal";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("proposals");
    const { id } = await ctx.params;
    const item = await Proposal.findById(id).populate("lead", "name email phone company city").populate("client", "name company email").lean();
    if (!item) return jsonError("Proposal not found.", 404);
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("proposals");
    const { id } = await ctx.params;
    const body = await readJson(request);
    const current = await Proposal.findById(id);
    if (!current) return jsonError("Proposal not found.", 404);
    if (body.lineItems) current.lineItems = body.lineItems as typeof current.lineItems;
    if (body.title) current.title = String(body.title);
    if (body.notes !== undefined) current.notes = String(body.notes);
    if (body.terms !== undefined) current.terms = String(body.terms);
    if (body.validUntil) current.validUntil = new Date(String(body.validUntil));
    if (body.intro !== undefined) current.intro = String(body.intro);
    if (body.deliveryText !== undefined) current.deliveryText = String(body.deliveryText);
    if (body.renewalText !== undefined) current.renewalText = String(body.renewalText);
    if (body.advancePercent !== undefined) current.advancePercent = Math.min(100, Math.max(0, Number(body.advancePercent)));
    if (body.status) current.status = body.status as typeof current.status;
    const totals = documentTotals(current.lineItems as { qty: number; rate: number }[], Number(body.discount ?? current.discount));
    current.discount = totals.discount;
    current.total = totals.total;
    await current.save();
    return jsonOk({ item: current });
  } catch (error) {
    return publicError(error);
  }
}

export async function DELETE(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("proposals");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const proposal = await Proposal.findById(id).select("number");
    if (!proposal) return jsonError("Quotation not found.", 404);
    if (await Invoice.exists({ proposal: id })) return jsonError("Delete the linked invoice first.", 409);
    await deleteProposals([id]);
    await writeAudit({
      user: session.sub,
      action: "delete",
      entity: "Proposal",
      entityId: id,
      diff: { number: proposal.number },
      ip: clientIp(request),
    });
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
