import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { documentTotals } from "@/lib/money";
import { Proposal } from "@/models/Proposal";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("proposals");
    const { id } = await ctx.params;
    const item = await Proposal.findById(id).populate("lead", "name email").populate("client", "name company email").lean();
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
