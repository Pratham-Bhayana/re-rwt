import { jsonError, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { proposalPdf } from "@/lib/pdf";
import { Lead } from "@/models/Lead";
import { Proposal } from "@/models/Proposal";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("proposals");
    const { id } = await ctx.params;
    const proposal = await Proposal.findById(id);
    if (!proposal) return jsonError("Proposal not found.", 404);
    const lead = proposal.lead ? await Lead.findById(proposal.lead) : null;
    const buffer = await proposalPdf({
      number: proposal.number,
      title: proposal.title,
      party: lead?.company || lead?.name || "Client",
      items: proposal.lineItems as { description: string; qty: number; rate: number }[],
      discount: proposal.discount,
      total: proposal.total,
      notes: proposal.terms || proposal.notes,
      validUntil: proposal.validUntil || undefined,
    });
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${proposal.number}.pdf"`,
      },
    });
  } catch (error) {
    return publicError(error);
  }
}
