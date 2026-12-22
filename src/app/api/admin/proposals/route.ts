import { jsonError, jsonOk, parseListParams, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { documentTotals } from "@/lib/money";
import { nextProposalNumber } from "@/lib/numbers";
import { randomToken } from "@/lib/tokens";
import { Proposal } from "@/models/Proposal";

export async function GET(request: Request) {
  try {
    await requireArea("proposals");
    const url = new URL(request.url);
    const { page, limit, skip, q } = parseListParams(url);
    const filter = q ? { $or: [{ number: new RegExp(q, "i") }, { title: new RegExp(q, "i") }] } : {};
    const [items, total] = await Promise.all([
      Proposal.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("lead", "name").populate("client", "name company").lean(),
      Proposal.countDocuments(filter),
    ]);
    return jsonOk({ items, total, page, limit });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("proposals");
    const body = await readJson(request);
    const lineItems = Array.isArray(body.lineItems) ? body.lineItems : [];
    const totals = documentTotals(lineItems as { qty: number; rate: number }[], Number(body.discount || 0));
    const item = await Proposal.create({
      number: await nextProposalNumber(),
      lead: body.lead ? String(body.lead) : undefined,
      client: body.client ? String(body.client) : undefined,
      title: String(body.title || "Proposal"),
      lineItems,
      discount: totals.discount,
      total: totals.total,
      validUntil: body.validUntil ? new Date(String(body.validUntil)) : new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      notes: String(body.notes || ""),
      terms: String(body.terms || ""),
      intro: String(body.intro || ""),
      deliveryText: String(body.deliveryText || ""),
      renewalText: String(body.renewalText || ""),
      advancePercent: Math.min(100, Math.max(0, Number(body.advancePercent ?? 60))),
      publicToken: randomToken(24),
      createdBy: session.sub,
    });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
