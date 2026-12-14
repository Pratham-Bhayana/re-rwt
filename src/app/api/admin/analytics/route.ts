import { jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { cached } from "@/lib/analytics-cache";
import { AnalyticsEvent } from "@/models/AnalyticsEvent";
import { Lead } from "@/models/Lead";

export async function GET(request: Request) {
  try {
    await requireArea("analytics");
    const url = new URL(request.url);
    const days = Number(url.searchParams.get("days") || 30);
    const key = `analytics:${days}`;
    const data = await cached(key, 3 * 60 * 1000, async () => {
      const from = new Date(Date.now() - days * 86400000);
      const prevFrom = new Date(from.getTime() - days * 86400000);
      const match = { timestamp: { $gte: from } };
      const [
        visitors,
        sessions,
        pageViews,
        prevVisitors,
        sources,
        campaigns,
        pages,
        devices,
        formViews,
        formSubmits,
        popupViews,
        popupCloses,
        popupSubmits,
        ctas,
        leads,
      ] = await Promise.all([
        AnalyticsEvent.distinct("visitorId", { ...match, type: "page_view" }),
        AnalyticsEvent.distinct("sessionId", { ...match, type: "page_view" }),
        AnalyticsEvent.countDocuments({ ...match, type: "page_view" }),
        AnalyticsEvent.distinct("visitorId", { timestamp: { $gte: prevFrom, $lt: from }, type: "page_view" }),
        AnalyticsEvent.aggregate([
          { $match: { ...match, type: "page_view" } },
          { $group: { _id: { ref: "$referrer", utm: "$utm.source" }, count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 12 },
        ]),
        AnalyticsEvent.aggregate([
          { $match: { ...match, type: "page_view" } },
          { $group: { _id: "$utm.campaign", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 12 },
        ]),
        AnalyticsEvent.aggregate([
          { $match: { ...match, type: "page_view" } },
          { $group: { _id: "$path", views: { $sum: 1 } } },
          { $sort: { views: -1 } },
          { $limit: 15 },
        ]),
        AnalyticsEvent.aggregate([{ $match: match }, { $group: { _id: "$device", count: { $sum: 1 } } }]),
        AnalyticsEvent.countDocuments({ ...match, type: "form_view" }),
        AnalyticsEvent.countDocuments({ ...match, type: "form_submit" }),
        AnalyticsEvent.countDocuments({ ...match, type: "popup_view" }),
        AnalyticsEvent.countDocuments({ ...match, type: "popup_close" }),
        AnalyticsEvent.countDocuments({ ...match, type: "popup_submit" }),
        AnalyticsEvent.aggregate([
          { $match: { ...match, type: "cta_click" } },
          { $group: { _id: "$meta.name", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
        ]),
        Lead.aggregate([
          { $match: { createdAt: { $gte: from } } },
          { $group: { _id: "$utm.campaign", leads: { $sum: 1 } } },
        ]),
      ]);

      const popupByTrigger = await AnalyticsEvent.aggregate([
        { $match: { ...match, type: { $in: ["popup_view", "popup_close", "popup_submit"] } } },
        { $group: { _id: { type: "$type", trigger: "$meta.trigger" }, count: { $sum: 1 } } },
      ]);

      const leadsByPage = await Lead.aggregate([
        { $match: { createdAt: { $gte: from } } },
        { $group: { _id: "$pageUrl", leads: { $sum: 1 } } },
      ]);

      return {
        visitors: visitors.length,
        sessions: sessions.length,
        pageViews,
        pagesPerSession: sessions.length ? Math.round((pageViews / sessions.length) * 10) / 10 : 0,
        visitorChange: prevVisitors.length ? Math.round(((visitors.length - prevVisitors.length) / prevVisitors.length) * 100) : 0,
        sources,
        campaigns,
        pages,
        devices,
        form: {
          views: formViews,
          submits: formSubmits,
          conversion: formViews ? Math.round((formSubmits / formViews) * 1000) / 10 : 0,
        },
        popup: {
          views: popupViews,
          closes: popupCloses,
          submits: popupSubmits,
          conversion: popupViews ? Math.round((popupSubmits / popupViews) * 1000) / 10 : 0,
          byTrigger: popupByTrigger,
        },
        ctas,
        leadsByCampaign: leads,
        leadsByPage,
      };
    });
    return jsonOk(data as Record<string, unknown>);
  } catch (error) {
    return publicError(error);
  }
}
