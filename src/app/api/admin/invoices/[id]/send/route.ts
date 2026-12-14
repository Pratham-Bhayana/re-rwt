import { jsonError, jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { applyVars, sendMail } from "@/lib/email";
import { siteUrl } from "@/lib/tokens";
import { Activity } from "@/models/Activity";
import { Client } from "@/models/Client";
import { EmailTemplate } from "@/models/EmailTemplate";
import { Invoice } from "@/models/Invoice";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("invoices");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const invoice = await Invoice.findById(id);
    if (!invoice) return jsonError("Invoice not found.", 404);
    const client = await Client.findById(invoice.client);
    if (!client?.email) return jsonError("Client email is required.");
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
    await sendMail({
      to: client.email,
      subject: template ? applyVars(template.subject, vars) : `Invoice ${invoice.number}`,
      html: template ? applyVars(template.html, vars) : `<p>View invoice: <a href="${link}">${link}</a></p>`,
      preheader: template ? applyVars(template.preheader || "", vars) : undefined,
      clientId: String(client._id),
      templateId: template ? String(template._id) : undefined,
    });
    invoice.status = invoice.status === "draft" ? "sent" : invoice.status;
    await invoice.save();
    await Activity.create({ client: client._id, type: "invoice_sent", body: `Invoice ${invoice.number} sent`, createdBy: session.sub });
    return jsonOk({ link });
  } catch (error) {
    return publicError(error);
  }
}
