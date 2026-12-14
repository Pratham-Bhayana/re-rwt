import { jsonOk, parseListParams, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { AuditLog } from "@/models/AuditLog";

export async function GET(request: Request) {
  try {
    await requireArea("audit");
    const { page, limit, skip } = parseListParams(new URL(request.url));
    const [items, total] = await Promise.all([
      AuditLog.find().sort({ timestamp: -1 }).skip(skip).limit(limit).populate("user", "name email").lean(),
      AuditLog.countDocuments(),
    ]);
    return jsonOk({ items, total, page, limit });
  } catch (error) {
    return publicError(error);
  }
}
