import { jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { Invoice } from "@/models/Invoice";

/** Every recorded payment across invoices, newest first — the receipts register. */
export async function GET(request: Request) {
  try {
    await requireArea("invoices");
    const url = new URL(request.url);
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const invoices = await Invoice.find({ "payments.0": { $exists: true } })
      .populate("client", "name company")
      .sort({ updatedAt: -1 })
      .limit(500)
      .lean();
    const items = invoices
      .flatMap((inv) =>
        (inv.payments || []).map((p, index) => {
          const client = inv.client as unknown as { name?: string; company?: string } | null;
          return {
            invoiceId: String(inv._id),
            invoiceNumber: inv.number,
            index,
            receiptNumber: p.receiptNumber || "",
            amount: p.amount,
            date: p.date,
            method: p.method || "",
            reference: p.reference || "",
            client: client?.company || client?.name || "Client",
          };
        }),
      )
      .filter((r) => !q || [r.receiptNumber, r.invoiceNumber, r.client, r.reference].join(" ").toLowerCase().includes(q))
      .sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
    const total = items.reduce((sum, r) => sum + (r.amount || 0), 0);
    return jsonOk({ items, total });
  } catch (error) {
    return publicError(error);
  }
}
