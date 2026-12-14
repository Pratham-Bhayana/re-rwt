import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { paidAmount } from "@/lib/money";
import { notifyAdminsAndSales } from "@/lib/notify";
import { Activity } from "@/models/Activity";
import { Invoice } from "@/models/Invoice";

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("invoices");
    if (session.role !== "admin") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const invoice = await Invoice.findById(id);
    if (!invoice) return jsonError("Invoice not found.", 404);
    const body = await readJson(request);
    invoice.payments.push({
      amount: Number(body.amount || 0),
      date: body.date ? new Date(String(body.date)) : new Date(),
      method: String(body.method || ""),
      reference: String(body.reference || ""),
    });
    const paid = paidAmount(invoice.payments);
    invoice.status = paid >= invoice.total ? "paid" : "partially_paid";
    await invoice.save();
    await Activity.create({
      client: invoice.client,
      type: "payment",
      body: `Payment recorded on ${invoice.number}`,
      createdBy: session.sub,
    });
    if (invoice.status === "paid") {
      await notifyAdminsAndSales({ type: "invoice_paid", title: `Invoice paid: ${invoice.number}`, link: `/admin/invoices/${invoice._id}` });
    }
    return jsonOk({ item: invoice });
  } catch (error) {
    return publicError(error);
  }
}
