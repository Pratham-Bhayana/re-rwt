import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireUser } from "@/lib/api";
import { canAccess } from "@/lib/permissions";
import { EmailSequence } from "@/models/EmailSequence";
import { SequenceEnrollment } from "@/models/SequenceEnrollment";

export async function GET() {
  try {
    const { session } = await requireUser();
    if (!canAccess(session.role, "sequences") && session.role !== "sales") {
      return jsonError("You do not have access.", 403);
    }
    const items = await EmailSequence.find().sort({ createdAt: -1 }).lean();
    const stats = await SequenceEnrollment.aggregate([
      { $group: { _id: { sequence: "$sequence", status: "$status" }, count: { $sum: 1 } } },
    ]);
    return jsonOk({ items, stats });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireUser();
    if (!canAccess(session.role, "sequences")) return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    const item = await EmailSequence.create({
      name: String(body.name || "Sequence"),
      trigger: (body.trigger as "lead_created") || "lead_created",
      triggerConfig: (body.triggerConfig || {}) as never,
      steps: (Array.isArray(body.steps) ? body.steps : []) as never,
      stopOnReply: body.stopOnReply !== false,
      stopOnStageChange: body.stopOnStageChange !== false,
      active: body.active !== false,
    });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
