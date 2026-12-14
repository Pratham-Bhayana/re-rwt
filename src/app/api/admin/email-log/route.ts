import { jsonOk, parseListParams, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { EmailLog } from "@/models/EmailLog";

export async function GET(request: Request) {
  try {
    await requireArea("templates");
    const url = new URL(request.url);
    const { page, limit, skip, q } = parseListParams(url);
    const filter = q ? { $or: [{ to: new RegExp(q, "i") }, { subject: new RegExp(q, "i") }] } : {};
    const [items, total] = await Promise.all([
      EmailLog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      EmailLog.countDocuments(filter),
    ]);
    return jsonOk({ items, total, page, limit });
  } catch (error) {
    return publicError(error);
  }
}
