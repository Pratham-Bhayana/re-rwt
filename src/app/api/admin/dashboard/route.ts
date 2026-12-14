import { jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { istDayBounds } from "@/lib/format";
import { leadVisibility } from "@/lib/permissions";
import { AnalyticsEvent } from "@/models/AnalyticsEvent";
import { Activity } from "@/models/Activity";
import { Invoice } from "@/models/Invoice";
import { Lead } from "@/models/Lead";
import { Task } from "@/models/Task";
import { paidAmount } from "@/lib/money";

function rangeFrom(url: URL) {
  const days = Number(url.searchParams.get("days") || 30);
  const to = new Date();
  const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const prevFrom = new Date(from.getTime() - days * 24 * 60 * 60 * 1000);
  return { from, to, prevFrom, days };
}

function pct(current: number, previous: number) {
  if (!previous) return current ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

export async function GET(request: Request) {
  try {
    const { session } = await requireArea("dashboard");
    const url = new URL(request.url);
    const { from, to, prevFrom } = rangeFrom(url);
    const vis = leadVisibility(session.role, session.sub);
    const today = istDayBounds();
    const monthStart = new Date(`${today.key.slice(0, 8)}01T00:00:00+05:30`);

    const salesScope = session.role === "sales" ? vis : {};

    const [
      leadsToday,
      leads7,
      leads30,
      prev30,
      won,
      total,
      pipeline,
      wonMonth,
      invoices,
      bySource,
      byUtm,
      overTime,
      funnel,
      visitors,
      pageViews,
      topPages,
      formViews,
      formSubmits,
      followUps,
      tasks,
      unassigned,
      activity,
    ] = await Promise.all([
      Lead.countDocuments({ ...salesScope, createdAt: { $gte: today.start, $lte: today.end } }),
      Lead.countDocuments({ ...salesScope, createdAt: { $gte: new Date(Date.now() - 7 * 86400000) } }),
      Lead.countDocuments({ ...salesScope, createdAt: { $gte: from, $lte: to } }),
      Lead.countDocuments({ ...salesScope, createdAt: { $gte: prevFrom, $lt: from } }),
      Lead.countDocuments({ ...salesScope, stage: "won" }),
      Lead.countDocuments(salesScope),
      Lead.aggregate([
        { $match: { ...salesScope, stage: { $nin: ["won", "lost"] } } },
        { $group: { _id: null, value: { $sum: "$score" } } },
      ]),
      Lead.find({ ...salesScope, stage: "won", updatedAt: { $gte: monthStart } }).lean(),
      Invoice.find({ status: { $in: ["sent", "partially_paid", "overdue"] } }).lean(),
      Lead.aggregate([{ $match: salesScope }, { $group: { _id: "$source", count: { $sum: 1 } } }]),
      Lead.aggregate([{ $match: salesScope }, { $group: { _id: "$utm.source", count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 8 }]),
      Lead.aggregate([
        { $match: { ...salesScope, createdAt: { $gte: from } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "Asia/Kolkata" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      Lead.aggregate([{ $match: salesScope }, { $group: { _id: "$stage", count: { $sum: 1 } } }]),
      AnalyticsEvent.distinct("visitorId", { timestamp: { $gte: from }, type: "page_view" }),
      AnalyticsEvent.countDocuments({ timestamp: { $gte: from }, type: "page_view" }),
      AnalyticsEvent.aggregate([
        { $match: { timestamp: { $gte: from }, type: "page_view" } },
        { $group: { _id: "$path", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      AnalyticsEvent.countDocuments({ timestamp: { $gte: from }, type: "form_view" }),
      AnalyticsEvent.countDocuments({ timestamp: { $gte: from }, type: "form_submit" }),
      Lead.find({
        ...salesScope,
        nextFollowUpAt: { $lte: today.end },
        stage: { $nin: ["won", "lost"] },
      })
        .sort({ nextFollowUpAt: 1 })
        .limit(8)
        .lean(),
      Task.find({ assignedTo: session.sub, done: false, dueAt: { $lte: today.end } }).sort({ dueAt: 1 }).limit(8).lean(),
      Lead.find({ assignedTo: null, stage: "new" }).sort({ createdAt: -1 }).limit(6).lean(),
      Activity.find().sort({ createdAt: -1 }).limit(12).populate("createdBy", "name").lean(),
    ]);

    const [prevOverTime, byService, heatmap, devices, recentLeads, openLeads] = await Promise.all([
      Lead.aggregate([
        { $match: { ...salesScope, createdAt: { $gte: prevFrom, $lt: from } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "Asia/Kolkata" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      Lead.aggregate([
        { $match: { ...salesScope, createdAt: { $gte: from, $lte: to } } },
        { $unwind: "$services" },
        { $group: { _id: "$services", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      AnalyticsEvent.aggregate([
        { $match: { timestamp: { $gte: from }, type: "page_view" } },
        {
          $project: {
            visitorId: 1,
            dow: { $isoDayOfWeek: { date: "$timestamp", timezone: "Asia/Kolkata" } },
            hour: { $hour: { date: "$timestamp", timezone: "Asia/Kolkata" } },
          },
        },
        {
          $group: {
            _id: { dow: "$dow", slot: { $floor: { $divide: ["$hour", 6] } } },
            visitors: { $addToSet: "$visitorId" },
          },
        },
        { $project: { _id: 0, dow: "$_id.dow", slot: "$_id.slot", count: { $size: "$visitors" } } },
      ]),
      AnalyticsEvent.aggregate([
        { $match: { timestamp: { $gte: from }, type: "page_view" } },
        { $group: { _id: "$device", visitors: { $addToSet: "$visitorId" } } },
        { $project: { _id: 1, count: { $size: "$visitors" } } },
        { $sort: { count: -1 } },
      ]),
      Lead.find({ ...salesScope })
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name services budget source stage createdAt")
        .lean(),
      Lead.countDocuments({ ...salesScope, stage: { $nin: ["won", "lost"] } }),
    ]);

    const outstanding = invoices.reduce((sum, inv) => sum + Math.max(0, (inv.total || 0) - paidAmount(inv.payments)), 0);
    const revenueWon = wonMonth.reduce((sum, lead) => sum + (lead.score || 0) * 1000, 0);

    return jsonOk({
      kpis: {
        leadsToday,
        leads7,
        leads30,
        leads30Change: pct(leads30, prev30),
        conversion: total ? Math.round((won / total) * 1000) / 10 : 0,
        pipeline: pipeline[0]?.value || 0,
        revenueWon,
        outstanding,
      },
      bySource,
      byUtm,
      overTime,
      prevOverTime,
      byService,
      heatmap,
      devices,
      recentLeads,
      openLeads,
      leadsTotal: total,
      funnel,
      website: {
        visitors: visitors.length,
        pageViews,
        topPages,
        formConversion: formViews ? Math.round((formSubmits / formViews) * 1000) / 10 : 0,
      },
      followUps,
      tasks,
      unassigned: session.role === "marketing" ? [] : unassigned,
      activity,
    });
  } catch (error) {
    return publicError(error);
  }
}
