import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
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
