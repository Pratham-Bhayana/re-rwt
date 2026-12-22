import { DEFAULT_ADVANCE_PERCENT, DEFAULT_INVOICE_NOTES, DEFAULT_SCOPE, defaultTerms } from "@/lib/business";
import { paidAmount } from "@/lib/money";
import type { DocLine, InvoiceData, Party, QuotationData, ReceiptData } from "@/lib/pdf";
import { nextReceiptNumber } from "@/lib/numbers";
import { Client } from "@/models/Client";
import { Invoice } from "@/models/Invoice";
import { Lead } from "@/models/Lead";
import { Proposal } from "@/models/Proposal";

type LeadLike = { name?: string; company?: string; city?: string; phone?: string; email?: string } | null;
type ClientLike = { name?: string; company?: string; address?: string; phone?: string; email?: string } | null;

function partyFrom(client: ClientLike, lead: LeadLike, title: string): Party {
  if (client) {
    const company = client.company?.trim();
    return {
      title,
      name: company || client.name || "Client",
      lines: [company ? client.name || "" : "", client.address || "", client.phone || "", client.email || ""],
    };
  }
  if (lead) {
    const company = lead.company?.trim();
    return {
      title,
      name: company || lead.name || "Client",
      lines: [company ? lead.name || "" : "", lead.city || "", lead.phone || "", lead.email || ""],
    };
  }
  return { title, name: "Client", lines: [] };
}

const lines = (items: unknown) => ((items as DocLine[]) || []).map((l) => ({ description: l.description, details: l.details, qty: l.qty, rate: l.rate }));
const splitLines = (text: string) =>
  text
    .split(/\r?\n/)
    .map((t) => t.replace(/^\s*(\d+[.)]|[-•])\s*/, "").trim())
    .filter(Boolean);

export async function quotationData(proposalId: string): Promise<QuotationData | null> {
  const p = await Proposal.findById(proposalId).lean();
  if (!p) return null;
  const [lead, client] = await Promise.all([
    p.lead ? Lead.findById(p.lead).lean() : null,
    p.client ? Client.findById(p.client).lean() : null,
  ]);
  const advance = p.advancePercent ?? DEFAULT_ADVANCE_PERCENT;
  const greeting = (client?.name || lead?.name || "Sir/Madam").trim();
  return {
    number: p.number,
    date: p.createdAt as Date,
    validUntil: p.validUntil,
    title: p.title,
    client: partyFrom(client, lead, "Prepared for"),
    greetingName: greeting,
    intro: p.intro || "",
    items: lines(p.lineItems),
    discount: p.discount || 0,
    total: p.total || 0,
    advancePercent: advance,
    delivery: p.deliveryText || "",
    renewal: p.renewalText || "",
    scope: DEFAULT_SCOPE,
    terms: splitLines(p.terms || defaultTerms(advance)),
    notes: p.notes || "",
  };
}

async function invoiceParty(invoice: { client?: unknown; proposal?: unknown }, title: string) {
  const client = invoice.client ? await Client.findById(invoice.client).lean() : null;
  let lead = null;
  let quotationRef = "";
  if (invoice.proposal) {
    const proposal = await Proposal.findById(invoice.proposal).lean();
    quotationRef = proposal?.number || "";
    if (!client && proposal?.lead) lead = await Lead.findById(proposal.lead).lean();
  }
  return { party: partyFrom(client, lead, title), quotationRef };
}

export async function invoiceData(invoiceId: string): Promise<InvoiceData | null> {
  const inv = await Invoice.findById(invoiceId).lean();
  if (!inv) return null;
  const { party, quotationRef } = await invoiceParty(inv, "Billed to");
  return {
    number: inv.number,
    date: (inv.issueDate || inv.createdAt) as Date,
    dueDate: inv.dueDate,
    quotationRef,
    client: party,
    items: lines(inv.lineItems),
    discount: inv.discount || 0,
    total: inv.total || 0,
    paid: paidAmount(inv.payments),
    notes: splitLines(inv.notes || DEFAULT_INVOICE_NOTES),
  };
}

/** Receipt for payment #index on an invoice. Gives old payments a receipt number the first time. */
export async function receiptData(invoiceId: string, index: number): Promise<ReceiptData | null> {
  const inv = await Invoice.findById(invoiceId);
  if (!inv) return null;
  const payment = inv.payments[index];
  if (!payment) return null;
  if (!payment.receiptNumber) {
    payment.receiptNumber = await nextReceiptNumber();
    await inv.save();
  }
  const { party } = await invoiceParty(inv, "Received from");
  const paidBefore = inv.payments.slice(0, index).reduce((sum, p) => sum + (p.amount || 0), 0);
  return {
    number: payment.receiptNumber,
    date: payment.date || new Date(),
    against: inv.number,
    client: party,
    amount: payment.amount,
    method: payment.method || "",
    reference: payment.reference || "",
    purpose: payment.note || (index === 0 && inv.payments.length > 1 ? "Advance payment" : `Payment against invoice ${inv.number}`),
    projectTotal: inv.total || 0,
    paidBefore,
  };
}

export function pdfResponse(buffer: Buffer | Uint8Array, filename: string, inline = false) {
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${filename.replace(/[/\\"]/g, "-")}.pdf"`,
    },
  });
}
