import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { canMutateLeads, leadVisibility } from "@/lib/permissions";
import { Lead } from "@/models/Lead";
import { Task } from "@/models/Task";

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const lead = await Lead.findOne({ _id: id, ...leadVisibility(session.role, session.sub) });
    if (!lead) return jsonError("Lead not found.", 404);
    const body = await readJson(request);
    const title = String(body.title || "").trim();
    if (!title) return jsonError("Task title is required.");
    const task = await Task.create({
      title,
      lead: lead._id,
      dueAt: body.dueAt ? new Date(String(body.dueAt)) : undefined,
      assignedTo: String(body.assignedTo || session.sub),
    });
    return jsonOk({ item: task });
  } catch (error) {
    return publicError(error);
  }
}
