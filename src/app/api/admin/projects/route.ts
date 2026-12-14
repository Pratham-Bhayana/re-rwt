import { jsonOk, parseListParams, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { Project } from "@/models/Project";

export async function GET(request: Request) {
  try {
    await requireArea("projects");
    const url = new URL(request.url);
    const { page, limit, skip } = parseListParams(url);
    const filter: Record<string, unknown> = {};
    const status = url.searchParams.get("status");
    if (status) filter.status = status;
    if (url.searchParams.get("renewals") === "1") {
      const soon = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      filter.renewalDate = { $lte: soon, $gte: new Date() };
    }
    const [items, total] = await Promise.all([
      Project.find(filter).sort({ dueDate: 1 }).skip(skip).limit(limit).populate("client", "name company").lean(),
      Project.countDocuments(filter),
    ]);
    return jsonOk({ items, total, page, limit });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireArea("projects");
    const item = await Project.create(await readJson(request));
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
