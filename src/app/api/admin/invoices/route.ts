import { jsonError, jsonOk, parseListParams, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { documentTotals } from "@/lib/money";
import { nextInvoiceNumber } from "@/lib/numbers";
import { randomToken } from "@/lib/tokens";
import { Invoice } from "@/models/Invoice";
import { Proposal } from "@/models/Proposal";
import { Client } from "@/models/Client";
import { Lead } from "@/models/Lead";
import { DEFAULT_INVOICE_NOTES } from "@/lib/business";

export async function GET(request: Request) {
  try {
    await requireArea("invoices");
    const url = new URL(request.url);
    const { page, limit, skip, q } = parseListParams(url);
    const filter: Record<string, unknown> = q ? { number: new RegExp(q, "i") } : {};
    const status = url.searchParams.get("status");
    if (status) filter.status = status;
    const [items, total, sums] = await Promise.all([
      Invoice.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("client", "name company").lean(),
      Invoice.countDocuments(filter),
      Invoice.aggregate<{ billed: number; received: number }>([
        { $match: { status: { $ne: "cancelled" } } },
        { $group: { _id: null, billed: { $sum: "$total" }, received: { $sum: { $sum: "$payments.amount" } } } },
      ]),
    ]);
    const billed = sums[0]?.billed || 0;
    const received = sums[0]?.received || 0;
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
        // Quotation made for a lead: turn the lead into a client so the invoice has someone to bill.
        if (!client && proposal.lead) {
          const lead = await Lead.findById(proposal.lead);
          if (lead) {
            const existing = lead.convertedClient ? await Client.findById(lead.convertedClient) : null;
            const created =
              existing ||
              (await Client.create({
                name: lead.name,
                company: lead.company || "",
                email: lead.email || "",
                phone: lead.phone || "",
                address: lead.city || "",
                fromLead: lead._id,
                assignedTo: lead.assignedTo,
              }));
            if (!existing) {
              lead.convertedClient = created._id;
              await lead.save();
            }
            client = created._id;
            proposal.client = created._id;
            await proposal.save();
          }
        }
      }
    }
    if (!client) return jsonError("Choose a client for this invoice.");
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
      notes: String(body.notes || DEFAULT_INVOICE_NOTES),
      issueDate: body.issueDate ? new Date(String(body.issueDate)) : new Date(),
      publicToken: randomToken(24),
      createdBy: session.sub,
    });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
