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

/** vCard text escaping (RFC 6350). */
function v(value: unknown) {
  return String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

type ExportLead = {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  city?: string;
  website?: string;
  services?: string[];
  budget?: string;
  timeline?: string;
  source?: string;
  stage?: string;
  score?: number;
  createdAt?: Date;
  meta?: { campaignName?: string; adsetName?: string; adName?: string; formName?: string; platform?: string };
};

function vcard(lead: ExportLead) {
  const phone = lead.phone.startsWith("+") ? lead.phone : `+91${lead.phone.replace(/\D/g, "").slice(-10)}`;
  const note = [
    lead.company && `Practice: ${lead.company}`,
    lead.services?.length && `Services: ${lead.services.join(", ")}`,
    lead.budget && `Budget: ${lead.budget}`,
    lead.timeline && `Timeline: ${lead.timeline}`,
    lead.meta?.campaignName && `Campaign: ${lead.meta.campaignName}`,
    lead.stage && `Stage: ${lead.stage}`,
  ]
    .filter(Boolean)
    .join(" | ");
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${v(lead.name)}`,
    `N:${v(lead.name)};;;;`,
    lead.company ? `ORG:${v(lead.company)}` : "",
    `TEL;TYPE=CELL:${phone}`,
    lead.email ? `EMAIL;TYPE=INTERNET:${v(lead.email)}` : "",
    lead.city ? `ADR;TYPE=WORK:;;;${v(lead.city)};;;India` : "",
    lead.website ? `URL:${v(lead.website)}` : "",
    `CATEGORIES:RWT Lead${lead.meta?.campaignName ? `,${v(lead.meta.campaignName)}` : ""}`,
    note ? `NOTE:${v(note)}` : "",
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\r\n");
}

export async function GET(request: Request) {
  try {
    const { session } = await requireArea("leads");
    if (!canExportLeads(session.role)) return jsonError("You do not have access.", 403);
    const url = new URL(request.url);
    const format = url.searchParams.get("format") || "csv";
    const filter = buildLeadFilter(url, session.role, session.sub);
    const items = (await Lead.find(filter).sort({ createdAt: -1 }).limit(5000).lean()) as unknown as ExportLead[];
    await writeAudit({ user: session.sub, action: "export", entity: "Lead", diff: { format, count: items.length }, ip: clientIp(request) });

    if (format === "vcf") {
      return new Response(items.map(vcard).join("\r\n") + "\r\n", {
        headers: {
          "Content-Type": "text/vcard; charset=utf-8",
          "Content-Disposition": "attachment; filename=rwt-lead-contacts.vcf",
        },
      });
    }

    const header = [
      "name",
      "phone",
      "email",
      "company",
      "city",
      "website",
      "services",
      "budget",
      "timeline",
      "source",
      "campaign",
      "adset",
      "ad",
      "form",
      "platform",
      "stage",
      "score",
      "createdAt",
    ];
    const rows = [
      header.join(","),
      ...items.map((lead) =>
        [
          lead.name,
          lead.phone,
          lead.email,
          lead.company,
          lead.city,
          lead.website,
          lead.services,
          lead.budget,
          lead.timeline,
          lead.source,
          lead.meta?.campaignName,
          lead.meta?.adsetName,
          lead.meta?.adName,
          lead.meta?.formName,
          lead.meta?.platform,
          lead.stage,
          lead.score,
          lead.createdAt ? new Date(lead.createdAt).toISOString() : "",
        ]
          .map(csv)
          .join(","),
      ),
    ];
    return new Response("\uFEFF" + rows.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=leads.csv",
      },
    });
  } catch (error) {
    return publicError(error);
  }
}
