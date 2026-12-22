import { BUSINESS } from "@/lib/business";
import { invoiceData, receiptData } from "@/lib/doc-data";
import { block } from "@/lib/email-brand";
import { sendMail } from "@/lib/email";
import { escapeHtml, formatInr, formatIst } from "@/lib/format";
import { invoicePdf, receiptPdf } from "@/lib/pdf";
import { siteUrl } from "@/lib/tokens";
import { Activity } from "@/models/Activity";
import { Client } from "@/models/Client";
import { Invoice } from "@/models/Invoice";
import { Lead } from "@/models/Lead";
import { Proposal } from "@/models/Proposal";

const fileName = (s: string) => s.replace(/[/\\:*?"<>|]/g, "-");

/** Who to email for an invoice: the client, or the lead behind its quotation. */
export async function billingContact(invoiceId: string) {
  const invoice = await Invoice.findById(invoiceId).lean();
  if (!invoice) return null;
  const client = invoice.client ? await Client.findById(invoice.client).lean() : null;
  if (client?.email) return { email: client.email, name: client.name, clientId: String(client._id) };
  if (invoice.proposal) {
    const proposal = await Proposal.findById(invoice.proposal).lean();
    const lead = proposal?.lead ? await Lead.findById(proposal.lead).lean() : null;
    if (lead?.email) return { email: lead.email, name: lead.name, clientId: client ? String(client._id) : undefined };
  }
  return { email: "", name: client?.name || "", clientId: client ? String(client._id) : undefined };
}

export async function emailReceipt(invoiceId: string, index: number, opts: { to?: string; userId?: string } = {}) {
  const data = await receiptData(invoiceId, index);
  if (!data) throw new Error("Payment not found.");
  const contact = await billingContact(invoiceId);
  const to = (opts.to || contact?.email || "").trim();
  if (!to) throw new Error("No email on this client. Add one on the client page, or type an address.");
  const invoice = await Invoice.findById(invoiceId);
  if (!invoice) throw new Error("Invoice not found.");
  const pdf = await receiptPdf(data);
  const first = (contact?.name || data.client.name).split(" ")[0];
  const balance = Math.max(0, data.projectTotal - data.paidBefore - data.amount);
  const link = `${siteUrl()}/i/${invoice.publicToken}`;
  const html = [
    block.eyebrow("Payment received"),
    block.heading("Thank you, we've received your payment"),
    block.p(`Hi ${escapeHtml(first)}, this confirms we have received ${formatInr(data.amount)} from ${escapeHtml(data.client.name)}. Your receipt is attached as a PDF.`),
    block.card(
      [
        ["Receipt no.", escapeHtml(data.number)],
        ["Amount", formatInr(data.amount)],
        ["Date", formatIst(data.date, false)],
        ["Mode", escapeHtml(data.method || "—")],
        ...(data.reference ? ([["Reference", escapeHtml(data.reference)]] as [string, string][]) : []),
        ["Invoice", escapeHtml(data.against)],
        ["Balance remaining", balance ? formatInr(balance) : "Paid in full ✓"],
      ],
      "Receipt",
    ),
    block.button("View invoice", link),
    block.signoff(),
  ].join("");
  const result = await sendMail({
    to,
    subject: `Payment received – receipt ${data.number}`,
    preheader: `We've received ${formatInr(data.amount)}. Your receipt is attached.`,
    html,
    clientId: contact?.clientId,
    attachments: [{ filename: `${fileName(`Receipt ${data.number}`)}.pdf`, content: pdf, contentType: "application/pdf" }],
  });
  if (!result.ok) throw new Error(result.error || "Email could not be sent.");
  if (invoice.payments[index]) {
    invoice.payments[index].emailedAt = new Date();
    await invoice.save();
  }
  await Activity.create({
    client: invoice.client,
    type: "email_sent",
    body: `Receipt ${data.number} emailed to ${to}`,
    createdBy: opts.userId,
  });
  return { to, skipped: "skipped" in result && result.skipped };
}

/** Invoice PDF to attach to the "invoice sent" email. */
export async function invoiceAttachment(invoiceId: string) {
  const data = await invoiceData(invoiceId);
  if (!data) return [];
  return [{ filename: `${fileName(`Invoice ${data.number}`)}.pdf`, content: await invoicePdf(data), contentType: "application/pdf" }];
}

export { BUSINESS };
