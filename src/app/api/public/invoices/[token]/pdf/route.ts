import { connectDb } from "@/lib/db";
import { invoicePdf } from "@/lib/pdf";
import { Invoice } from "@/models/Invoice";

export async function GET(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  await connectDb();
  const invoice = await Invoice.findOne({ publicToken: token });
  if (!invoice) return new Response("Not found", { status: 404 });
  const buffer = await invoicePdf({
    number: invoice.number,
    title: "Invoice",
    party: "Client",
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
}
