import { jsonError, jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { nextProposalNumber } from "@/lib/numbers";
import { randomToken } from "@/lib/tokens";
import { Proposal } from "@/models/Proposal";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("proposals");
    const { id } = await ctx.params;
    const source = await Proposal.findById(id).lean();
    if (!source) return jsonError("Proposal not found.", 404);
    const item = await Proposal.create({
      ...source,
      _id: undefined,
      number: await nextProposalNumber(),
      status: "draft",
      publicToken: randomToken(24),
      viewedAt: undefined,
      acceptedAt: undefined,
      createdBy: session.sub,
    });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
