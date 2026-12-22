import { jsonError, jsonOk, parseListParams, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { canMutateLeads } from "@/lib/permissions";
import { clientIp } from "@/lib/rate-limit";
import { buildLeadFilter } from "@/lib/leads-query";
import { followUpLead, ingestLead } from "@/lib/ingest-lead";
import { Lead } from "@/models/Lead";

export async function GET(request: Request) {
  try {
    const { session } = await requireArea("leads");
    const url = new URL(request.url);
    const { page, limit, skip, sort, dir } = parseListParams(url);
    const filter = buildLeadFilter(url, session.role, session.sub);
    const allowedSort = new Set(["createdAt", "score", "name", "stage", "nextFollowUpAt"]);
    const sortKey = allowedSort.has(sort) ? sort : "createdAt";
    const [items, total] = await Promise.all([
      Lead.find(filter, { answers: 0, details: 0, userAgent: 0, ip: 0, referrer: 0, pageUrl: 0, landingPage: 0 })
        .sort({ [sortKey]: dir })
        .skip(skip)
        .limit(limit)
        .populate("assignedTo", "name email")
        .lean(),
      Lead.countDocuments(filter),
    ]);
    return jsonOk({ items, total, page, limit });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    if (name.length < 2 || phone.length < 8) return jsonError("Name and phone are required.");
    const result = await ingestLead({
      name,
      phone,
      whatsappOk: Boolean(body.whatsappOk),
      email: String(body.email || ""),
      company: String(body.company || ""),
      services: Array.isArray(body.services) ? body.services.map(String) : [],
      budget: String(body.budget || ""),
      timeline: String(body.timeline || ""),
      details: String(body.details || ""),
      heardFrom: String(body.heardFrom || ""),
      consent: true,
      source: "manual",
      utm: {},
    });
    await followUpLead(result);
    await writeAudit({
      user: session.sub,
      action: "create",
      entity: "Lead",
      entityId: String(result.lead._id),
      ip: clientIp(request),
    });
    return jsonOk({ item: result.lead });
  } catch (error) {
    return publicError(error);
  }
}
