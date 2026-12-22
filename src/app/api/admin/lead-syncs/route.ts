import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { parseSheetUrl } from "@/lib/lead-sync";
import { metaConfigured } from "@/lib/meta-api";
import { randomToken, siteUrl } from "@/lib/tokens";
import { LeadSync } from "@/models/LeadSync";

export async function GET() {
  try {
    await requireArea("leads");
    const items = await LeadSync.find().sort({ createdAt: -1 }).lean();
    return jsonOk({
      items,
      meta: {
        configured: metaConfigured(),
        webhookReady: Boolean(process.env.META_APP_SECRET && process.env.META_WEBHOOK_VERIFY_TOKEN),
        webhookUrl: `${siteUrl()}/api/public/meta/webhook`,
      },
      pushUrl: `${siteUrl()}/api/public/leads/sheet-push`,
      cronReady: Boolean(process.env.CRON_SECRET),
    });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("leads");
    if (session.role !== "admin") return jsonError("Only admins can connect lead sources.", 403);
    const body = await readJson(request);
    const kind = String(body.kind || "");
    const name = String(body.name || "").trim();
    if (!name) return jsonError("Give this source a name.");
    const tags = (Array.isArray(body.tags) ? body.tags : String(body.tags || "").split(","))
      .map((t) => String(t).trim())
      .filter(Boolean);
    const base = {
      name,
      tags,
      autoSync: body.autoSync !== false,
      intervalMinutes: Math.max(5, Number(body.intervalMinutes || 15)),
      notifyNew: body.notifyNew !== false,
      createdBy: session.sub,
    };
    let item;
    if (kind === "google_sheet") {
      const sheetUrl = String(body.sheetUrl || "").trim();
      const { sheetId, gid } = parseSheetUrl(sheetUrl);
      if (!sheetId) return jsonError("Paste the full Google Sheets link.");
      item = await LeadSync.create({ ...base, kind, sheetUrl, sheetId, gid });
    } else if (kind === "sheet_push") {
      item = await LeadSync.create({ ...base, kind, autoSync: false, pushToken: randomToken(20) });
    } else if (kind === "meta_api") {
      if (!metaConfigured()) return jsonError("Add META_PAGE_ID and META_PAGE_ACCESS_TOKEN to the environment first.");
      const existing = await LeadSync.findOne({ kind: "meta_api" });
      if (existing) return jsonError("Meta API is already connected.");
      item = await LeadSync.create({ ...base, kind });
    } else {
      return jsonError("Unknown source type.");
    }
    await writeAudit({ user: session.sub, action: "create", entity: "LeadSync", entityId: String(item._id) });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
