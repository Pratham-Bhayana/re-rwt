import { jsonError, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { invoicePdf } from "@/lib/pdf";
import { Client } from "@/models/Client";
import { Invoice } from "@/models/Invoice";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("invoices");
    const { id } = await ctx.params;
    const invoice = await Invoice.findById(id);
    if (!invoice) return jsonError("Invoice not found.", 404);
    const client = await Client.findById(invoice.client);
    const buffer = await invoicePdf({
      number: invoice.number,
      title: "Tax invoice",
      party: client?.company || client?.name || "Client",
      items: invoice.lineItems as { description: string; qty: number; rate: number }[],
      discount: invoice.discount,
      total: invoice.total,
      notes: invoice.notes,
      dueDate: invoice.dueDate || undefined,
    });
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${invoice.number.replaceAll("/", "-")}.pdf"`,
      },
    });
  } catch (error) {
    return publicError(error);
  }
}
