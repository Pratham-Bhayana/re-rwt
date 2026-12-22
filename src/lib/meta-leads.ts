import { followUpLead, ingestLead, type IngestInput } from "@/lib/ingest-lead";
import type { LeadSource } from "@/lib/constants";
import type { TableRow } from "@/lib/table-parse";
import { Lead } from "@/models/Lead";

/**
 * Turns rows from the Meta lead-ads Google Sheet, a Meta "Download leads" CSV,
 * the Graph API, or any generic contact list into CRM leads.
 */

export type ImportField =
  | "name"
  | "phone"
  | "email"
  | "company"
  | "city"
  | "website"
  | "services"
  | "budget"
  | "timeline"
  | "details";

export const IMPORT_FIELDS: ImportField[] = ["name", "phone", "email", "company", "city", "website", "services", "budget", "timeline", "details"];

export type ImportOptions = {
  source?: LeadSource;
  tags?: string[];
  notify?: boolean;
  syncSource?: string;
  /** Manual column choices from the import screen: field -> header. */
  mapping?: Partial<Record<ImportField, string>>;
};

export type ImportSummary = {
  created: number;
  updated: number;
  duplicates: number;
  skipped: number;
  errors: { row: number; reason: string }[];
};

const SYSTEM_KEYS = new Set([
  "id",
  "lead_id",
  "leadgen_id",
  "created_time",
  "ad_id",
  "ad_name",
  "adset_id",
  "adset_name",
  "campaign_id",
  "campaign_name",
  "form_id",
  "form_name",
  "is_organic",
  "platform",
  "lead_status",
  "inbox_url",
  "page_id",
  "page_name",
  "retailer_item_id",
  "vehicle",
  "home_listing",
]);

const key = (h: string) =>
  h
    .replace(/^\uFEFF/, "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

/** "l:1234" / "ag:1234" / "c:1234" (Meta export prefixes) -> "1234" */
const stripPrefix = (v: string) => v.replace(/^[a-z]{1,3}:/i, "").trim();

/** Only trust ids that survived the spreadsheet intact (no 1.23E+15). */
const cleanId = (v: string) => {
  const id = stripPrefix(v || "");
  return /^\d{6,}$/.test(id) ? id : "";
};

/** "rs_10,000_to_20,000" -> "Rs 10,000 to 20,000" */
export function humanize(value: string) {
  const v = String(value ?? "").trim();
  if (!v) return "";
  if (/^[a-z0-9_,.+()&?-]+$/i.test(v) && v.includes("_")) {
    const spaced = v.replace(/_/g, " ").replace(/\s+/g, " ").trim();
    return spaced.charAt(0).toUpperCase() + spaced.slice(1);
  }
  // Single lowercase option values from Meta forms ("doctor", "dental").
  if (/^[a-z]+$/.test(v)) return v.charAt(0).toUpperCase() + v.slice(1);
  return v;
}

function questionLabel(header: string) {
  const text = header.replace(/_/g, " ").replace(/\s+/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function parseDate(v: string) {
  if (!v) return undefined;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function cleanPhone(v: string) {
  const raw = stripPrefix(String(v || "")).replace(/[^\d+]/g, "");
  if (!raw) return "";
  if (raw.startsWith("+")) return raw;
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  return digits;
}

/**
 * Meta test leads say which field each cell really is ("<test lead: dummy data for full_name>").
 * If the sheet's header row is out of line with the data (a column added or moved by hand),
 * use those rows to put every column back under the right name.
 */
export function realignByTestLeads(rows: TableRow[]): TableRow[] {
  const rename = new Map<string, string>();
  for (const row of rows) {
    for (const [header, value] of Object.entries(row)) {
      const m = /dummy data for ([^>]+)>/i.exec(String(value || ""));
      if (m && !rename.has(header)) rename.set(header, m[1].trim());
    }
  }
  const moved = [...rename.entries()].filter(([from, to]) => key(from) !== key(to));
  if (!moved.length) return rows;
  return rows.map((row) => {
    const out: TableRow = {};
    for (const [header, value] of Object.entries(row)) {
      if (!rename.has(header)) out[header] = value;
    }
    for (const [header, value] of Object.entries(row)) {
      const target = rename.get(header);
      if (target) out[target] = value;
    }
    return out;
  });
}

/** Last resort: find a phone number anywhere in the row. */
function findPhone(row: Record<string, string>) {
  for (const v of Object.values(row)) {
    const t = String(v || "").trim();
    if (/^(p:)?\+?\d[\d\s-]{8,}$/.test(t)) return cleanPhone(t);
  }
  return "";
}

export type NormalizedLead = IngestInput & { meta?: NonNullable<IngestInput["meta"]> };

/** Picks the CRM field for a free-form Meta question key. */
function fieldForQuestion(k: string): ImportField | "describes" | null {
  if (/budget/.test(k)) return "budget";
  if (/how_soon|timeline|when_do_you|go_live|want_your_website_live|start_date/.test(k)) return "timeline";
  if (/specialit|specialt|service|treatment|department/.test(k)) return "services";
  if (/maps|instagram|website_link|link|url/.test(k)) return "website";
  if (/(clinic|hospital|business|company|practice|organisation|organization)/.test(k) && /name/.test(k)) return "company";
  if (/^city$|your_city|_city$/.test(k)) return "city";
  if (/describes_you|you_are|type_of/.test(k)) return "describes";
  return null;
}

export function normalizeRow(row: TableRow, opts: ImportOptions = {}): NormalizedLead | { error: string } {
  const byKey: Record<string, string> = {};
  for (const [h, v] of Object.entries(row)) byKey[key(h)] = String(v ?? "").trim();

  const pick = (field: ImportField, ...candidates: string[]) => {
    const mapped = opts.mapping?.[field];
    if (mapped) return String(row[mapped] ?? "").trim();
    for (const c of candidates) if (byKey[c]) return byKey[c];
    return "";
  };

  let name = pick("name", "full_name", "name", "fullname", "contact_name", "client_name");
  if (!name && (byKey.first_name || byKey.last_name)) name = `${byKey.first_name || ""} ${byKey.last_name || ""}`.trim();
  const phone =
    cleanPhone(pick("phone", "phone_number", "phone", "mobile", "mobile_number", "whatsapp_number", "contact_number")) || findPhone(byKey);
  const rawEmail = pick("email", "email", "email_address", "work_email").toLowerCase();
  const email = /^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/.test(rawEmail) ? rawEmail : "";
  let company = pick("company", "company_name", "company", "business_name", "clinic_name", "hospital_name");
  let city = pick("city", "city", "location");
  let website = pick("website", "website", "website_url");
  const services: string[] = pick("services", "services", "service").split(/[;,]/).map((s) => s.trim()).filter(Boolean);
  let budget = humanize(pick("budget", "budget"));
  let timeline = humanize(pick("timeline", "timeline"));
  let details = pick("details", "details", "message", "notes", "requirements");
  const tags = [...(opts.tags || [])];

  // Custom questions from Meta instant forms (and any other unknown columns).
  const answers: { question: string; answer: string }[] = [];
  const mappedHeaders = new Set(Object.values(opts.mapping || {}).filter(Boolean).map((h) => key(String(h))));
  for (const [k, raw] of Object.entries(byKey)) {
    if (!raw || SYSTEM_KEYS.has(k) || mappedHeaders.has(k)) continue;
    if (["full_name", "name", "first_name", "last_name", "phone_number", "phone", "email", "city", "company_name"].includes(k)) continue;
    const answer = humanize(raw);
    answers.push({ question: questionLabel(k), answer });
    if (/<test lead/i.test(raw)) continue;
    const field = fieldForQuestion(k);
    if (field === "budget" && !budget) budget = answer;
    else if (field === "timeline" && !timeline) timeline = answer;
    else if (field === "services" && !services.length) services.push(answer);
    else if (field === "website" && !website) website = raw;
    else if (field === "company" && !company) company = answer;
    else if (field === "city" && !city) city = answer;
    else if (field === "describes") tags.push(answer);
    else if (!field && !/^(lead_status|status)$/.test(k)) details = details ? `${details}\n${questionLabel(k)}: ${answer}` : `${questionLabel(k)}: ${answer}`;
  }

  // Meta's Lead Ads Testing Tool fills fields with "<test lead: dummy data for …>".
  const isTestLead = Object.values(byKey).some((v) => /<test lead/i.test(v));
  if (isTestLead) {
    const leadKey = (byKey.id || "").replace(/\D/g, "").slice(-6) || String(Date.now()).slice(-6);
    if (/<test lead/i.test(name)) name = `Meta test lead ${leadKey}`;
    tags.push("Test lead");
  }
  const testPhone = isTestLead && !phone ? "+910000000000" : "";
  if (!name && !phone && !email && !isTestLead) return { error: "No name, phone or email" };
  if (!phone && !testPhone) return { error: `No phone number for ${name || email}` };

  const leadId = cleanId(byKey.id || byKey.lead_id || byKey.leadgen_id || "");
  const campaignName = byKey.campaign_name || "";
  const hasMeta = Boolean(leadId || campaignName || byKey.form_name || byKey.form_id);
  const createdTime = parseDate(byKey.created_time || byKey.date || byKey.submitted_at || "");
  const platform = (byKey.platform || "").toLowerCase();
  const isOrganic = /^(true|1|yes)$/i.test(byKey.is_organic || "");

  const meta = hasMeta
    ? {
        ...(leadId ? { leadId } : {}),
        formId: cleanId(byKey.form_id || "") || undefined,
        formName: byKey.form_name || undefined,
        campaignId: cleanId(byKey.campaign_id || "") || undefined,
        campaignName: campaignName || undefined,
        adsetId: cleanId(byKey.adset_id || "") || undefined,
        adsetName: byKey.adset_name || undefined,
        adId: cleanId(byKey.ad_id || "") || undefined,
        adName: byKey.ad_name || undefined,
        platform: platform === "ig" ? "instagram" : platform === "fb" ? "facebook" : platform || undefined,
        isOrganic,
        createdTime,
        syncSource: opts.syncSource,
        lastSyncedAt: new Date(),
      }
    : undefined;

  if (meta?.platform) tags.push(meta.platform === "instagram" ? "Instagram" : meta.platform === "facebook" ? "Facebook" : meta.platform);

  return {
    name: name || phone,
    phone: phone || testPhone,
    whatsappOk: true,
    email,
    company,
    services,
    budget,
    timeline,
    details,
    heardFrom: meta ? "Meta ads" : "",
    consent: true,
    source: opts.source || (meta ? "meta_ads" : "import"),
    utm: meta
      ? { source: meta.platform || "meta", medium: isOrganic ? "organic" : "paid", campaign: campaignName || undefined, content: meta.adName }
      : {},
    city,
    website,
    extraTags: tags,
    answers,
    meta,
    createdAt: createdTime,
  };
}

const last10 = (phone: string) => phone.replace(/\D/g, "").slice(-10);

/**
 * Imports rows. Meta rows are matched on their lead id, so running the same
 * sheet again only adds new leads and refreshes campaign details on old ones.
 * Rows without a Meta id are matched on phone / email.
 */
export async function importRows(rows: TableRow[], opts: ImportOptions = {}, limit = 400): Promise<ImportSummary> {
  const summary: ImportSummary = { created: 0, updated: 0, duplicates: 0, skipped: 0, errors: [] };
  const normalized = realignByTestLeads(rows)
    .slice(0, limit)
    .map((row, i) => ({ i, n: normalizeRow(row, opts) }));

  const leadIds = normalized.flatMap(({ n }) => ("error" in n ? [] : n.meta?.leadId ? [n.meta.leadId] : []));
  const phones = normalized.flatMap(({ n }) => ("error" in n ? [] : [last10(n.phone)])).filter(Boolean);
  const emails = normalized.flatMap(({ n }) => ("error" in n || !n.email ? [] : [n.email]));

  const existingByMetaId = new Map<string, string>();
  if (leadIds.length) {
    const found = await Lead.find({ "meta.leadId": { $in: leadIds } }, { _id: 1, "meta.leadId": 1 }).lean();
    for (const l of found) if (l.meta?.leadId) existingByMetaId.set(l.meta.leadId, String(l._id));
  }
  const existingContacts = new Set<string>();
  if (phones.length || emails.length) {
    const rx = phones.length ? new RegExp(`(${[...new Set(phones)].join("|")})$`) : null;
    const found = await Lead.find(
      { $or: [...(rx ? [{ phone: rx }] : []), ...(emails.length ? [{ email: { $in: emails } }] : [])] },
      { phone: 1, email: 1 },
    ).lean();
    for (const l of found) {
      existingContacts.add(`p:${last10(l.phone || "")}`);
      if (l.email) existingContacts.add(`e:${l.email}`);
    }
  }

  for (const { i, n } of normalized) {
    if ("error" in n) {
      summary.skipped += 1;
      if (summary.errors.length < 25) summary.errors.push({ row: i + 2, reason: n.error });
      continue;
    }
    try {
      const metaId = n.meta?.leadId;
      if (metaId && existingByMetaId.has(metaId)) {
        // Refresh campaign details and answers; keep anything the team edited.
        const id = existingByMetaId.get(metaId)!;
        const set: Record<string, unknown> = {
          "meta.campaignName": n.meta?.campaignName,
          "meta.adsetName": n.meta?.adsetName,
          "meta.adName": n.meta?.adName,
          "meta.formName": n.meta?.formName,
          "meta.lastSyncedAt": new Date(),
        };
        if (n.answers?.length) set.answers = n.answers;
        await Lead.updateOne({ _id: id }, { $set: Object.fromEntries(Object.entries(set).filter(([, v]) => v !== undefined)) });
        summary.updated += 1;
        continue;
      }
      if (!metaId) {
        const dup = existingContacts.has(`p:${last10(n.phone)}`) || (n.email && existingContacts.has(`e:${n.email}`));
        if (dup) {
          summary.duplicates += 1;
          continue;
        }
      }
      const result = await ingestLead(n);
      existingContacts.add(`p:${last10(n.phone)}`);
      if (n.email) existingContacts.add(`e:${n.email}`);
      if (metaId) existingByMetaId.set(metaId, String(result.lead._id));
      if (opts.notify) {
        try {
          await followUpLead(result);
        } catch (error) {
          console.error("[import notify]", error);
        }
      }
      summary.created += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (/E11000/.test(message)) {
        summary.updated += 1;
        continue;
      }
      summary.skipped += 1;
      if (summary.errors.length < 25) summary.errors.push({ row: i + 2, reason: message.slice(0, 140) });
    }
  }
  summary.skipped += Math.max(0, rows.length - limit);
  return summary;
}
