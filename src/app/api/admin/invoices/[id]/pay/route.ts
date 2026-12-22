import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { paidAmount } from "@/lib/money";
import { nextReceiptNumber } from "@/lib/numbers";
import { notifyAdminsAndSales } from "@/lib/notify";
import { emailReceipt } from "@/lib/billing-email";
import { Activity } from "@/models/Activity";
import { Invoice } from "@/models/Invoice";

/** Records a payment and gives it a receipt number (RWT/RCPT/FY/NNN). */
export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("invoices");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const invoice = await Invoice.findById(id);
    if (!invoice) return jsonError("Invoice not found.", 404);
    const body = await readJson(request);
    const amount = Number(body.amount || 0);
    if (!(amount > 0)) return jsonError("Enter the amount received.");
    const receiptNumber = await nextReceiptNumber();
    invoice.payments.push({
      amount,
      date: body.date ? new Date(String(body.date)) : new Date(),
      method: String(body.method || ""),
      reference: String(body.reference || ""),
      note: String(body.note || ""),
      receiptNumber,
      recordedBy: session.sub,
    });
    const paid = paidAmount(invoice.payments);
    invoice.status = paid >= invoice.total ? "paid" : "partially_paid";
    await invoice.save();
    await Activity.create({
      client: invoice.client,
      type: "payment",
      body: `Payment of ₹${amount.toLocaleString("en-IN")} recorded on ${invoice.number} (receipt ${receiptNumber})`,
      createdBy: session.sub,
    });
    if (invoice.status === "paid") {
      await notifyAdminsAndSales({ type: "invoice_paid", title: `Invoice paid: ${invoice.number}`, link: `/admin/invoices/${invoice._id}` });
    }
    let emailed = "";
    let emailError = "";
    if (body.emailReceipt) {
      try {
        emailed = (await emailReceipt(id, invoice.payments.length - 1, { userId: session.sub })).to;
      } catch (error) {
        emailError = error instanceof Error ? error.message : "Receipt email failed";
      }
    }
    return jsonOk({ item: invoice, receiptIndex: invoice.payments.length - 1, receiptNumber, emailed, emailError });
  } catch (error) {
    return publicError(error);
  }
}

/** Removes a payment recorded by mistake: DELETE ?index=N */
export async function DELETE(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("invoices");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const index = Number(new URL(request.url).searchParams.get("index"));
    const invoice = await Invoice.findById(id);
    if (!invoice || !invoice.payments[index]) return jsonError("Payment not found.", 404);
    const removed = invoice.payments[index];
    invoice.payments.splice(index, 1);
    const paid = paidAmount(invoice.payments);
    invoice.status = paid <= 0 ? "sent" : paid >= invoice.total ? "paid" : "partially_paid";
    await invoice.save();
    await writeAudit({ user: session.sub, action: "delete", entity: "Payment", entityId: id, diff: { amount: removed.amount, receipt: removed.receiptNumber } });
    return jsonOk({ item: invoice });
  } catch (error) {
    return publicError(error);
  }
}
