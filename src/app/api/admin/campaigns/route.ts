import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { audienceCount } from "@/lib/campaigns";
import { Campaign } from "@/models/Campaign";

export async function GET() {
  try {
    await requireArea("campaigns");
    const items = await Campaign.find().sort({ createdAt: -1 }).populate("templateId", "name").lean();
    return jsonOk({ items });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireArea("campaigns");
    const body = await readJson(request);
    if (body.countOnly) {
      const count = await audienceCount((body.audience || {}) as Record<string, unknown>);
      return jsonOk({ count });
    }
    const item = await Campaign.create({
      name: String(body.name || "Campaign"),
      templateId: String(body.templateId || ""),
      audience: (body.audience || {}) as never,
      status: body.scheduledAt ? "scheduled" : "draft",
      scheduledAt: body.scheduledAt ? new Date(String(body.scheduledAt)) : undefined,
    });
    if (body.sendNow) {
      item.status = "sending";
      await item.save();
    }
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
