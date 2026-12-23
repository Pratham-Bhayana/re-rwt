import { paidAmount } from "@/lib/money";
import { Invoice } from "@/models/Invoice";
import { Proposal } from "@/models/Proposal";

export function statusAfterPayments(invoice: {
  status: string;
  total: number;
  dueDate?: Date | string | null;
  payments?: { amount: number }[];
}) {
  const paid = paidAmount(invoice.payments || []);
  if (invoice.status === "cancelled") return "cancelled";
  if (paid >= invoice.total && invoice.total > 0) return "paid";
  if (paid > 0) return "partially_paid";
  if (invoice.status === "draft") return "draft";
  if (invoice.dueDate && new Date(invoice.dueDate).getTime() < Date.now()) return "overdue";
  return "sent";
}

export async function deleteInvoices(ids: string[], force: boolean) {
  const invoices = await Invoice.find({ _id: { $in: ids } }).select("number payments");
  const deleted: string[] = [];
  const blocked: { id: string; number: string; payments: number }[] = [];

  for (const invoice of invoices) {
    const payments = invoice.payments?.length || 0;
    if (payments && !force) {
      blocked.push({ id: String(invoice._id), number: invoice.number, payments });
      continue;
    }
    await invoice.deleteOne();
    deleted.push(invoice.number);
  }

  return { deleted, blocked };
}

export async function deleteProposals(ids: string[]) {
  const proposals = await Proposal.find({ _id: { $in: ids } }).select("number");
  const deleted: string[] = [];
  const blocked: { id: string; number: string }[] = [];

  for (const proposal of proposals) {
    const linked = await Invoice.exists({ proposal: proposal._id });
    if (linked) {
      blocked.push({ id: String(proposal._id), number: proposal.number });
      continue;
    }
    await proposal.deleteOne();
    deleted.push(proposal.number);
  }

  return { deleted, blocked };
}
