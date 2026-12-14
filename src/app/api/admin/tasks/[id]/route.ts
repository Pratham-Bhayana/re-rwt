import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { Task } from "@/models/Task";

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("leads");
    const { id } = await ctx.params;
    const body = await readJson(request);
    const task = await Task.findById(id);
    if (!task) return jsonError("Task not found.", 404);
    if (typeof body.done === "boolean") {
      task.done = body.done;
      task.doneAt = body.done ? new Date() : undefined;
    }
    await task.save();
    return jsonOk({ item: task });
  } catch (error) {
    return publicError(error);
  }
}
