import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { canMutateLeads } from "@/lib/permissions";
import { followUpLead, ingestLead } from "@/lib/ingest-lead";
import { Lead } from "@/models/Lead";

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    const rows = Array.isArray(body.rows) ? body.rows : [];
    const mapping = (body.mapping || {}) as Record<string, string>;
    let created = 0;
    let duplicates = 0;
    for (const row of rows as Record<string, unknown>[]) {
      const name = String(row[mapping.name] || row.name || "").trim();
      const phone = String(row[mapping.phone] || row.phone || "").trim();
      const email = String(row[mapping.email] || row.email || "").trim().toLowerCase();
      if (!name || !phone) continue;
      const existing = await Lead.findOne({
        $or: [...(email ? [{ email }] : []), { phone }],
      }).lean();
      if (existing) {
        duplicates += 1;
        continue;
      }
      const result = await ingestLead({
        name,
        phone,
        whatsappOk: false,
        email,
        company: String(row[mapping.company] || row.company || ""),
        services: String(row[mapping.services] || row.services || "")
          .split(/[;,]/)
          .map((s) => s.trim())
          .filter(Boolean),
        budget: String(row[mapping.budget] || row.budget || ""),
        timeline: String(row[mapping.timeline] || row.timeline || ""),
        details: String(row[mapping.details] || row.details || ""),
        heardFrom: "",
        consent: true,
        source: "import",
        utm: {},
      });
      await followUpLead(result);
      created += 1;
    }
    return jsonOk({ created, duplicates });
  } catch (error) {
    return publicError(error);
  }
}
