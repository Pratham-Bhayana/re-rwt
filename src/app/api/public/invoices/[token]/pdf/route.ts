import { connectDb } from "@/lib/db";
import { invoiceData, pdfResponse } from "@/lib/doc-data";
import { invoicePdf } from "@/lib/pdf";
import { Invoice } from "@/models/Invoice";

export async function GET(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  await connectDb();
  const invoice = await Invoice.findOne({ publicToken: token }, { _id: 1 }).lean();
  if (!invoice) return new Response("Not found", { status: 404 });
  const data = await invoiceData(String(invoice._id));
  if (!data) return new Response("Not found", { status: 404 });
  return pdfResponse(await invoicePdf(data), `Invoice ${data.number}`);
}
