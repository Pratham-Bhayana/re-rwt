import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { Campaign } from "@/models/Campaign";
import { EmailLog } from "@/models/EmailLog";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("campaigns");
    const { id } = await ctx.params;
    const item = await Campaign.findById(id).populate("templateId", "name").lean();
    if (!item) return jsonError("Campaign not found.", 404);
    const logs = await EmailLog.find({ campaign: id }).sort({ createdAt: -1 }).limit(200).lean();
    return jsonOk({ item, logs });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("campaigns");
    const { id } = await ctx.params;
    const body = await readJson(request);
    const item = await Campaign.findByIdAndUpdate(id, body, { new: true });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
