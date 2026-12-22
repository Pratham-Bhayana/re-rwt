import { connectDb } from "@/lib/db";
import { pdfResponse, receiptData } from "@/lib/doc-data";
import { receiptPdf } from "@/lib/pdf";
import { Invoice } from "@/models/Invoice";

export async function GET(_: Request, ctx: { params: Promise<{ token: string; index: string }> }) {
  const { token, index } = await ctx.params;
  await connectDb();
  const invoice = await Invoice.findOne({ publicToken: token }, { _id: 1 }).lean();
  if (!invoice) return new Response("Not found", { status: 404 });
  const data = await receiptData(String(invoice._id), Number(index));
  if (!data) return new Response("Not found", { status: 404 });
  return pdfResponse(await receiptPdf(data), `Receipt ${data.number}`);
}
