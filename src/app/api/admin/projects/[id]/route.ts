import { jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { Project } from "@/models/Project";

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("projects");
    const { id } = await ctx.params;
    const item = await Project.findByIdAndUpdate(id, await readJson(request), { new: true });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
