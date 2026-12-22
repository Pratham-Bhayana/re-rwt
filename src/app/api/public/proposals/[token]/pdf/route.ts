import { connectDb } from "@/lib/db";
import { pdfResponse, quotationData } from "@/lib/doc-data";
import { quotationPdf } from "@/lib/pdf";
import { Proposal } from "@/models/Proposal";

export async function GET(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  await connectDb();
  const proposal = await Proposal.findOne({ publicToken: token }, { _id: 1 }).lean();
  if (!proposal) return new Response("Not found", { status: 404 });
  const data = await quotationData(String(proposal._id));
  if (!data) return new Response("Not found", { status: 404 });
  return pdfResponse(await quotationPdf(data), `Quotation ${data.number}`);
}
