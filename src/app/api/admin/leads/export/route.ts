import { jsonError, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { canExportLeads } from "@/lib/permissions";
import { clientIp } from "@/lib/rate-limit";
import { buildLeadFilter } from "@/lib/leads-query";
import { Lead } from "@/models/Lead";

function csv(value: unknown) {
  const text = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  try {
    const { session } = await requireArea("leads");
    if (!canExportLeads(session.role)) return jsonError("You do not have access.", 403);
    const url = new URL(request.url);
    const filter = buildLeadFilter(url, session.role, session.sub);
    const items = await Lead.find(filter).sort({ createdAt: -1 }).limit(5000).lean();
    const header = ["name", "phone", "email", "company", "services", "budget", "timeline", "source", "stage", "score", "createdAt"];
    const rows = [
      header.join(","),
      ...items.map((lead) =>
        [
          csv(lead.name),
          csv(lead.phone),
          csv(lead.email),
          csv(lead.company),
          csv(lead.services),
          csv(lead.budget),
          csv(lead.timeline),
          csv(lead.source),
          csv(lead.stage),
          csv(lead.score),
          csv(lead.createdAt),
        ].join(","),
      ),
    ];
    await writeAudit({ user: session.sub, action: "export", entity: "Lead", ip: clientIp(request) });
    return new Response(rows.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=leads.csv",
      },
    });
  } catch (error) {
    return publicError(error);
  }
}
