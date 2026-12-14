import { jsonError, jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { SequenceEnrollment } from "@/models/SequenceEnrollment";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("leads");
    const { id } = await ctx.params;
    const item = await SequenceEnrollment.findById(id);
    if (!item) return jsonError("Enrollment not found.", 404);
    item.status = "stopped";
    item.stopReason = "manual";
    await item.save();
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
