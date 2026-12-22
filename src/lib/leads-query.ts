import { leadVisibility } from "@/lib/permissions";
import { LEAD_ORIGINS, type LeadOrigin, type Role } from "@/lib/constants";

export function buildLeadFilter(url: URL, role: Role, userId: string) {
  const filter: Record<string, unknown> = { ...leadVisibility(role, userId) };
  const and: Record<string, unknown>[] = [];
  if (Object.keys(filter).length) and.push(filter);

  const q = (url.searchParams.get("q") || "").trim();
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    and.push({ $or: [{ name: rx }, { email: rx }, { phone: rx }, { company: rx }, { city: rx }, { "meta.campaignName": rx }] });
  }

  const stage = url.searchParams.get("stage");
  if (stage) and.push({ stage });
  const source = url.searchParams.get("source");
  if (source) and.push({ source });
  const origin = url.searchParams.get("origin") as LeadOrigin | null;
  if (origin && origin in LEAD_ORIGINS) and.push({ source: { $in: [...LEAD_ORIGINS[origin]] } });
  const metaCampaign = url.searchParams.get("metaCampaign");
  if (metaCampaign) and.push({ "meta.campaignName": metaCampaign });
  const metaForm = url.searchParams.get("metaForm");
  if (metaForm) and.push({ "meta.formName": metaForm });
  const metaAdset = url.searchParams.get("metaAdset");
  if (metaAdset) and.push({ "meta.adsetName": metaAdset });
  const platform = url.searchParams.get("platform");
  if (platform) and.push({ "meta.platform": platform });
  const budget = url.searchParams.get("budget");
  if (budget) and.push({ budget });
  const timeline = url.searchParams.get("timeline");
  if (timeline) and.push({ timeline });
  const assignedTo = url.searchParams.get("assignedTo");
  if (assignedTo === "unassigned") and.push({ $or: [{ assignedTo: null }, { assignedTo: { $exists: false } }] });
  else if (assignedTo) and.push({ assignedTo });
  const tag = url.searchParams.get("tag");
  if (tag) and.push({ tags: tag });
  const service = url.searchParams.get("service");
  if (service) and.push({ services: service });
  const campaign = url.searchParams.get("campaign");
  if (campaign) and.push({ "utm.campaign": campaign });
  const scoreMin = url.searchParams.get("scoreMin");
  const scoreMax = url.searchParams.get("scoreMax");
  if (scoreMin || scoreMax) {
    and.push({
      score: {
        ...(scoreMin ? { $gte: Number(scoreMin) } : {}),
        ...(scoreMax ? { $lte: Number(scoreMax) } : {}),
      },
    });
  }
  const from = url.searchParams.get("from");
  const to = url.searchParams.get("to");
  if (from || to) {
    and.push({
      createdAt: {
        ...(from ? { $gte: new Date(from) } : {}),
        ...(to ? { $lte: new Date(`${to}T23:59:59.999+05:30`) } : {}),
      },
    });
  }

  return and.length ? { $and: and } : {};
}
