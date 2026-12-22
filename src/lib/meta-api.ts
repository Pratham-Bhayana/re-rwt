import crypto from "crypto";
import type { TableRow } from "@/lib/table-parse";

/**
 * Meta Graph API: bulk-read leads from every lead form on the Page, and read
 * single leads for the realtime webhook.
 *
 * Env:
 *   META_PAGE_ID               Facebook Page id
 *   META_PAGE_ACCESS_TOKEN     long-lived Page access token (leads_retrieval, pages_manage_ads, pages_read_engagement)
 *   META_APP_SECRET            app secret, used to verify webhook signatures
 *   META_WEBHOOK_VERIFY_TOKEN  any string; paste the same value in the app's Webhooks settings
 *   META_GRAPH_VERSION         optional, defaults to v25.0
 */

const VERSION = () => process.env.META_GRAPH_VERSION || "v25.0";
const LEAD_FIELDS = "id,created_time,field_data,ad_id,ad_name,adset_id,adset_name,campaign_id,campaign_name,form_id,platform,is_organic";

export function metaConfigured() {
  return Boolean(process.env.META_PAGE_ID && process.env.META_PAGE_ACCESS_TOKEN);
}

async function graph<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const url = path.startsWith("https://") ? new URL(path) : new URL(`https://graph.facebook.com/${VERSION()}/${path}`);
  if (!path.startsWith("https://")) {
    url.searchParams.set("access_token", process.env.META_PAGE_ACCESS_TOKEN || "");
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  }
  const res = await fetch(url, { cache: "no-store" });
  const json = (await res.json().catch(() => ({}))) as T & { error?: { message?: string } };
  if (!res.ok || json.error) throw new Error(`Meta API: ${json.error?.message || res.statusText}`);
  return json;
}

type GraphLead = {
  id: string;
  created_time: string;
  field_data?: { name: string; values?: string[] }[];
  ad_id?: string;
  ad_name?: string;
  adset_id?: string;
  adset_name?: string;
  campaign_id?: string;
  campaign_name?: string;
  form_id?: string;
  platform?: string;
  is_organic?: boolean;
};

/** Same column names as the Meta → Google Sheets integration, so one normaliser handles both. */
function toRow(lead: GraphLead, formName?: string): TableRow {
  const row: TableRow = {
    id: lead.id,
    created_time: lead.created_time,
    ad_id: lead.ad_id || "",
    ad_name: lead.ad_name || "",
    adset_id: lead.adset_id || "",
    adset_name: lead.adset_name || "",
    campaign_id: lead.campaign_id || "",
    campaign_name: lead.campaign_name || "",
    form_id: lead.form_id || "",
    form_name: formName || "",
    platform: lead.platform || "",
    is_organic: String(Boolean(lead.is_organic)),
  };
  for (const f of lead.field_data || []) row[f.name] = (f.values || []).join(", ");
  return row;
}

export async function listLeadForms() {
  const forms: { id: string; name: string; status: string; leads_count?: number }[] = [];
  let next: string | undefined = `${process.env.META_PAGE_ID}/leadgen_forms`;
  let first = true;
  while (next && forms.length < 200) {
    const json: { data: typeof forms; paging?: { next?: string } } = await graph(next, first ? { fields: "id,name,status,leads_count", limit: "100" } : {});
    forms.push(...(json.data || []));
    next = json.paging?.next;
    first = false;
  }
  return forms;
}

export async function fetchMetaLeads({ since, max = 600 }: { since?: Date; max?: number } = {}) {
  const forms = await listLeadForms();
  const rows: TableRow[] = [];
  for (const form of forms) {
    let next: string | undefined = `${form.id}/leads`;
    let first = true;
    while (next && rows.length < max) {
      const params: Record<string, string> = { fields: LEAD_FIELDS, limit: "100" };
      if (since) {
        params.filtering = JSON.stringify([{ field: "time_created", operator: "GREATER_THAN", value: Math.floor(since.getTime() / 1000) }]);
      }
      const json: { data: GraphLead[]; paging?: { next?: string } } = await graph(next, first ? params : {});
      rows.push(...(json.data || []).map((l) => toRow(l, form.name)));
      next = json.paging?.next;
      first = false;
    }
    if (rows.length >= max) break;
  }
  // Oldest first so ids and dates land in order.
  return rows.sort((a, b) => new Date(a.created_time).getTime() - new Date(b.created_time).getTime());
}

const formNameCache = new Map<string, string>();

export async function fetchMetaLead(leadId: string) {
  const lead = await graph<GraphLead>(leadId, { fields: LEAD_FIELDS });
  let formName = lead.form_id ? formNameCache.get(lead.form_id) : undefined;
  if (lead.form_id && !formName) {
    try {
      const form = await graph<{ name: string }>(lead.form_id, { fields: "name" });
      formName = form.name;
      formNameCache.set(lead.form_id, form.name);
    } catch {
      formName = "";
    }
  }
  return toRow(lead, formName);
}

export function verifyMetaSignature(rawBody: string, header: string | null) {
  const secret = process.env.META_APP_SECRET;
  if (!secret || !header?.startsWith("sha256=")) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const given = header.slice(7);
  return expected.length === given.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(given));
}
