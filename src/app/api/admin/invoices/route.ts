import { jsonError, jsonOk, parseListParams, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { documentTotals, paidAmount } from "@/lib/money";
import { nextInvoiceNumber } from "@/lib/numbers";
import { randomToken } from "@/lib/tokens";
import { Invoice } from "@/models/Invoice";
import { Proposal } from "@/models/Proposal";

export async function GET(request: Request) {
  try {
    await requireArea("invoices");
    const url = new URL(request.url);
    const { page, limit, skip, q } = parseListParams(url);
    const filter: Record<string, unknown> = q ? { number: new RegExp(q, "i") } : {};
    const status = url.searchParams.get("status");
    if (status) filter.status = status;
    const [items, total, all] = await Promise.all([
      Invoice.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("client", "name company").lean(),
      Invoice.countDocuments(filter),
      Invoice.find({ status: { $ne: "cancelled" } }).lean(),
    ]);
    const billed = all.reduce((s, i) => s + (i.total || 0), 0);
    const received = all.reduce((s, i) => s + paidAmount(i.payments), 0);
    return jsonOk({ items, total, page, limit, totals: { billed, received, outstanding: billed - received } });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("invoices");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    let lineItems = Array.isArray(body.lineItems) ? body.lineItems : [];
    let client = body.client;
    let discount = Number(body.discount || 0);
    if (body.proposalId) {
      const proposal = await Proposal.findById(body.proposalId);
      if (proposal) {
        lineItems = proposal.lineItems;
        discount = proposal.discount;
        client = proposal.client || client;
      }
    }
    const totals = documentTotals(lineItems as { qty: number; rate: number }[], discount);
    const item = await Invoice.create({
      number: await nextInvoiceNumber(),
      client: String(client || ""),
      proposal: body.proposalId ? String(body.proposalId) : undefined,
      lineItems,
      subtotal: totals.subtotal,
      discount: totals.discount,
      tax: totals.tax,
      total: totals.total,
      dueDate: body.dueDate ? new Date(String(body.dueDate)) : undefined,
      notes: String(body.notes || ""),
      publicToken: randomToken(24),
      createdBy: session.sub,
    });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
