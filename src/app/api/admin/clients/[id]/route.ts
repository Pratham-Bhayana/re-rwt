import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { paidAmount } from "@/lib/money";
import { Activity } from "@/models/Activity";
import { Client } from "@/models/Client";
import { Invoice } from "@/models/Invoice";
import { Project } from "@/models/Project";
import { Proposal } from "@/models/Proposal";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("clients");
    const { id } = await ctx.params;
    const item = await Client.findById(id).lean();
    if (!item) return jsonError("Client not found.", 404);
    if (session.role === "sales" && String(item.assignedTo || "") !== session.sub) {
      return jsonError("You do not have access.", 403);
    }
    const [projects, proposals, invoices, activities] = await Promise.all([
      Project.find({ client: id }).lean(),
      Proposal.find({ client: id }).lean(),
      Invoice.find({ client: id }).lean(),
      Activity.find({ client: id }).sort({ createdAt: -1 }).lean(),
    ]);
    const billed = invoices.reduce((s, i) => s + (i.total || 0), 0);
    const paid = invoices.reduce((s, i) => s + paidAmount(i.payments), 0);
    return jsonOk({ item, projects, proposals, invoices, activities, totals: { billed, paid, outstanding: billed - paid } });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("clients");
    const { id } = await ctx.params;
    const item = await Client.findByIdAndUpdate(id, await readJson(request), { new: true });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
