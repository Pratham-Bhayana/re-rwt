import { jsonError, jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { applyVars, sendMail } from "@/lib/email";
import { siteUrl } from "@/lib/tokens";
import { Activity } from "@/models/Activity";
import { Client } from "@/models/Client";
import { EmailTemplate } from "@/models/EmailTemplate";
import { Invoice } from "@/models/Invoice";
import { billingContact, invoiceAttachment } from "@/lib/billing-email";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("invoices");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const invoice = await Invoice.findById(id);
    if (!invoice) return jsonError("Invoice not found.", 404);
    const client = await Client.findById(invoice.client);
    const contact = await billingContact(id);
    if (!client || !contact?.email) return jsonError("Add an email address on the client first.");
    const link = `${siteUrl()}/i/${invoice.publicToken}`;
    const template = await EmailTemplate.findOne({ slug: "invoice-sent", active: true });
    const vars = {
      first_name: client.name.split(" ")[0],
      name: client.name,
      company: client.company || client.name,
      services: "",
      book_call_link: `${siteUrl()}/contact`,
      proposal_link: "",
      invoice_link: link,
      invoice_number: invoice.number,
    };
    const sent = await sendMail({
      to: contact.email,
      subject: template ? applyVars(template.subject, vars) : `Invoice ${invoice.number}`,
      html: template ? applyVars(template.html, vars) : `<p>View invoice: <a href="${link}">${link}</a></p>`,
      preheader: template ? applyVars(template.preheader || "", vars) : undefined,
      clientId: String(client._id),
      templateId: template ? String(template._id) : undefined,
      attachments: await invoiceAttachment(id),
    });
    if (!sent.ok) return jsonError(sent.error || "Email could not be sent.");
    invoice.status = invoice.status === "draft" ? "sent" : invoice.status;
    await invoice.save();
    await Activity.create({ client: client._id, type: "invoice_sent", body: `Invoice ${invoice.number} sent`, createdBy: session.sub });
    return jsonOk({ link });
  } catch (error) {
    return publicError(error);
  }
}
