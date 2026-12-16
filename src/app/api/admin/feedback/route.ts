import { jsonOk, parseListParams, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { Feedback } from "@/models/Feedback";

export async function GET(request: Request) {
  try {
    await requireArea("feedback");
    const url = new URL(request.url);
    const { page, limit, skip } = parseListParams(url);
    const rating = Number(url.searchParams.get("rating") || 0);
    const q = (url.searchParams.get("q") || "").trim();
    const filter: Record<string, unknown> = {};
    if (rating >= 1 && rating <= 5) filter.rating = rating;
    if (q) {
      const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ name: rx }, { email: rx }, { business: rx }, { message: rx }];
    }

    const [items, total, stats] = await Promise.all([
      Feedback.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Feedback.countDocuments(filter),
      Feedback.aggregate<{ _id: null; avg: number; count: number }>([
        { $group: { _id: null, avg: { $avg: "$rating" }, count: { $sum: 1 } } },
      ]),
    ]);

    return jsonOk({
      items,
      total,
      page,
      limit,
      average: stats[0] ? Math.round(stats[0].avg * 10) / 10 : 0,
      count: stats[0]?.count || 0,
    });
  } catch (error) {
    return publicError(error);
  }
}
