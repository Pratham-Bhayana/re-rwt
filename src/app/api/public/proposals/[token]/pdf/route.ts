import { connectDb } from "@/lib/db";
import { proposalPdf } from "@/lib/pdf";
import { Proposal } from "@/models/Proposal";

export async function GET(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  await connectDb();
  const proposal = await Proposal.findOne({ publicToken: token });
  if (!proposal) return new Response("Not found", { status: 404 });
  const buffer = await proposalPdf({
    number: proposal.number,
    title: proposal.title,
    party: "Client",
    items: proposal.lineItems as { description: string; qty: number; rate: number }[],
    discount: proposal.discount,
    total: proposal.total,
    notes: proposal.terms || proposal.notes,
    validUntil: proposal.validUntil || undefined,
  });
  return new Response(new Uint8Array(buffer), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${proposal.number}.pdf"` },
  });
}
