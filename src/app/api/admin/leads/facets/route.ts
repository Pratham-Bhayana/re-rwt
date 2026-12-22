import { jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { LEAD_ORIGINS } from "@/lib/constants";
import { Types } from "mongoose";
import { Lead } from "@/models/Lead";

/** Counts for the leads screen: origin tabs, Meta campaigns, forms and ad sets. */
export async function GET() {
  try {
    const { session } = await requireArea("leads");
    // Aggregations do not cast ids, so build the sales-visibility rule with an ObjectId.
    const match: Record<string, unknown> =
      session.role === "admin" || session.role === "marketing"
        ? {}
        : { $or: [{ assignedTo: new Types.ObjectId(session.sub) }, { assignedTo: null }, { assignedTo: { $exists: false } }] };
    const [sources, campaigns, forms, adsets] = await Promise.all([
      Lead.aggregate([{ $match: match }, { $group: { _id: "$source", count: { $sum: 1 } } }]),
      Lead.aggregate([
        { $match: { ...match, "meta.campaignName": { $nin: [null, ""] } } },
        { $group: { _id: "$meta.campaignName", count: { $sum: 1 }, last: { $max: "$createdAt" } } },
        { $sort: { last: -1 } },
        { $limit: 100 },
      ]),
      Lead.aggregate([
        { $match: { ...match, "meta.formName": { $nin: [null, ""] } } },
        { $group: { _id: "$meta.formName", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 100 },
      ]),
      Lead.aggregate([
        { $match: { ...match, "meta.adsetName": { $nin: [null, ""] } } },
        { $group: { _id: "$meta.adsetName", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 100 },
      ]),
    ]);
    const bySource = Object.fromEntries(sources.map((s) => [s._id, s.count])) as Record<string, number>;
    const origins = Object.fromEntries(
      Object.entries(LEAD_ORIGINS).map(([origin, list]) => [origin, (list as readonly string[]).reduce((sum, s) => sum + (bySource[s] || 0), 0)]),
    );
    const all = Object.values(bySource).reduce((a, b) => a + b, 0);
    return jsonOk({
      origins: { all, ...origins },
      campaigns: campaigns.map((c) => ({ name: c._id as string, count: c.count as number })),
      forms: forms.map((c) => ({ name: c._id as string, count: c.count as number })),
      adsets: adsets.map((c) => ({ name: c._id as string, count: c.count as number })),
    });
  } catch (error) {
    return publicError(error);
  }
}
