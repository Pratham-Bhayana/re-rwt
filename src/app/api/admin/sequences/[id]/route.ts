import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireUser } from "@/lib/api";
import { canAccess } from "@/lib/permissions";
import { EmailSequence } from "@/models/EmailSequence";
import { SequenceEnrollment } from "@/models/SequenceEnrollment";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireUser();
    const { id } = await ctx.params;
    const item = await EmailSequence.findById(id).populate("steps.templateId", "name").lean();
    if (!item) return jsonError("Sequence not found.", 404);
    const enrollments = await SequenceEnrollment.find({ sequence: id }).populate("lead", "name email stage").lean();
    return jsonOk({ item, enrollments });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireUser();
    if (!canAccess(session.role, "sequences")) return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const body = await readJson(request);
    const item = await EmailSequence.findByIdAndUpdate(id, body, { new: true });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
