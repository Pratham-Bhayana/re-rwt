import { Activity } from "@/models/Activity";
import { EmailTemplate } from "@/models/EmailTemplate";
import { Lead } from "@/models/Lead";
import { User } from "@/models/User";
import { nextAssignee } from "@/lib/assign";
import { escapeHtml, formatInr } from "@/lib/format";
import { applyVars, sendMail } from "@/lib/email";
import { notifyAdminsAndSales } from "@/lib/notify";
import { scoreLead } from "@/lib/scoring";
import { enrollLeadCreated, leadVars } from "@/lib/sequences";
import type { LeadSource } from "@/lib/constants";

export type IngestInput = {
  name: string;
  phone: string;
  whatsappOk: boolean;
  email: string;
  company: string;
  services: string[];
  budget: string;
  timeline: string;
  details: string;
  heardFrom: string;
  consent: boolean;
  selectedPlan?: string;
  preferredDate?: string;
  preferredTime?: string;
  source: LeadSource;
  utm: { source?: string; medium?: string; campaign?: string; term?: string; content?: string };
  landingPage?: string;
  pageUrl?: string;
  referrer?: string;
  ip?: string;
  userAgent?: string;
  /** Extra fields used by Meta / sheet imports. */
  city?: string;
  website?: string;
  extraTags?: string[];
  answers?: { question: string; answer: string }[];
  meta?: {
    leadId?: string;
    formId?: string;
    formName?: string;
    campaignId?: string;
    campaignName?: string;
    adsetId?: string;
    adsetName?: string;
    adId?: string;
    adName?: string;
    platform?: string;
    isOrganic?: boolean;
    createdTime?: Date;
    syncSource?: string;
    lastSyncedAt?: Date;
  };
  /** Original submission time (e.g. Meta created_time) so imported leads keep their real date. */
  createdAt?: Date;
};

function digits(phone: string) {
  return phone.replace(/\D/g, "").slice(-10);
}

function notifyTable(lead: IngestInput & { score: number }) {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["WhatsApp", lead.whatsappOk ? "Yes" : "No"],
    ["Email", lead.email || "—"],
    ["Company", lead.company || "—"],
    ["Services", lead.services.join(", ") || "—"],
    ["Budget", lead.budget || "—"],
    ["Timeline", lead.timeline || "—"],
    ["Details", lead.details || "—"],
    ["Heard from", lead.heardFrom || "—"],
    ["Plan", lead.selectedPlan || "—"],
    ["Preferred", [lead.preferredDate, lead.preferredTime].filter(Boolean).join(" ") || "—"],
    ["Source", lead.source],
    ["Score", String(lead.score)],
    ["UTM source", lead.utm.source || "—"],
    ["UTM medium", lead.utm.medium || "—"],
    ["UTM campaign", lead.utm.campaign || "—"],
    ["UTM term", lead.utm.term || "—"],
    ["UTM content", lead.utm.content || "—"],
    ["Landing", lead.landingPage || "—"],
    ["Page", lead.pageUrl || "—"],
    ["Referrer", lead.referrer || "—"],
  ];
  const tel = lead.phone.replace(/\D/g, "");
  return `
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 8px;border-bottom:1px solid #eee;color:#6b6b6b">${escapeHtml(k)}</td><td style="padding:6px 8px;border-bottom:1px solid #eee">${escapeHtml(v)}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="margin-top:16px">
      <a href="tel:+91${escapeHtml(digits(lead.phone))}">Call</a> ·
      <a href="https://wa.me/91${escapeHtml(digits(lead.phone))}">WhatsApp</a>
      ${lead.email ? ` · <a href="mailto:${escapeHtml(lead.email)}">Email</a>` : ""}
    </p>
  `;
}

export async function ingestLead(input: IngestInput) {
  const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
  const phone = input.phone.startsWith("+") ? input.phone : `+91${digits(input.phone)}`;
  const email = input.email.trim().toLowerCase();
  const duplicate = await Lead.findOne({
    createdAt: { $gte: since },
    isDuplicateOf: { $exists: false },
    $or: [...(email ? [{ email }] : []), { phone }, { phone: digits(phone) }, { phone: `+91${digits(phone)}` }],
  }).sort({ createdAt: 1 });

  const score = scoreLead({ ...input, source: input.source });
  const assignee = await nextAssignee();

  const lead = await Lead.create({
    name: input.name,
    phone,
    whatsappOk: input.whatsappOk,
    email,
    company: input.company,
    services: input.services,
    budget: input.budget,
    timeline: input.timeline,
    details: input.details,
    heardFrom: input.heardFrom,
    consent: input.consent,
    selectedPlan: input.selectedPlan || "",
    preferredDate: input.preferredDate || "",
    preferredTime: input.preferredTime || "",
    source: input.source,
    stage: "new",
    score,
    tags: [
      ...(input.source === "quick_popup" ? ["Quick popup"] : input.source === "full_form" ? ["Full form"] : input.source === "meta_ads" ? ["Meta ads"] : []),
      ...(input.extraTags || []),
    ].filter((tag, i, all) => tag && all.indexOf(tag) === i),
    city: input.city || "",
    website: input.website || "",
    answers: input.answers || [],
    ...(input.meta ? { meta: input.meta } : {}),
    ...(input.createdAt ? { createdAt: input.createdAt } : {}),
    assignedTo: assignee?._id,
    utm: input.utm,
    landingPage: input.landingPage,
    pageUrl: input.pageUrl,
    referrer: input.referrer,
    ip: input.ip,
    userAgent: input.userAgent,
    isDuplicateOf: duplicate?._id,
  });

  await Activity.create({
    lead: lead._id,
    type: "created",
    body: duplicate ? "Duplicate enquiry received" : "Lead created",
    meta: { source: input.source, score },
  });

  if (duplicate) {
    await Activity.create({
      lead: duplicate._id,
      type: "note",
      body: `Repeat enquiry from ${input.name} (${input.source}). Linked lead ${lead._id}.`,
      meta: { duplicateId: String(lead._id) },
    });
  }

  return {
    lead,
    duplicate: Boolean(duplicate),
    assignee: assignee ? String(assignee._id) : null,
    assigneeEmail: assignee?.email || "",
    input: { ...input, phone, email },
    score,
  };
}

export async function followUpLead(result: Awaited<ReturnType<typeof ingestLead>>) {
  const { lead, input, score, assignee, assigneeEmail } = result;
  const email = input.email;
  const subject = `New lead: ${input.name} — ${input.services.join(", ") || "enquiry"} — ${input.budget || "budget n/a"}`;
  const html = notifyTable({ ...input, score });
  const notifyTo = process.env.LEAD_NOTIFY_TO || "sale@risewithtech.com";
  const recipients = new Set<string>([notifyTo]);
  if (assigneeEmail) recipients.add(assigneeEmail);

  await Promise.all(
    [...recipients].map((to) =>
      sendMail({
        to,
        subject,
        html,
        replyTo: email || undefined,
        leadId: String(lead._id),
      }),
    ),
  );

  if (email) {
    const template = await EmailTemplate.findOne({ slug: "lead-auto-reply", active: true });
    const vars = leadVars({ name: input.name, company: input.company, services: input.services });
    if (template) {
      await sendMail({
        to: email,
        subject: applyVars(template.subject, vars),
        html: applyVars(template.html, vars),
        preheader: applyVars(template.preheader || "", vars),
        templateId: String(template._id),
        leadId: String(lead._id),
        marketing: false,
      });
    }
  }

  const where = input.meta?.campaignName ? "Meta ads" : input.source === "meta_ads" ? "Meta ads" : input.source === "quick_popup" ? "Website popup" : input.source === "full_form" ? "Website form" : "";
  await notifyAdminsAndSales({
    type: "new_lead",
    title: `New lead: ${input.name}`,
    body: [
      [input.company, input.city].filter(Boolean).join(", "),
      input.services.join(", "),
      input.budget,
      input.timeline,
      where,
    ]
      .filter(Boolean)
      .join(" · ") || input.phone,
    link: `/admin/leads/${lead._id}`,
    assignedTo: assignee || undefined,
  });

  try {
    await enrollLeadCreated(String(lead._id));
  } catch (error) {
    console.error("[sequence]", error);
  }
}

export { formatInr, User };
