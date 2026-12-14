import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { DEFAULT_TEMPLATES } from "@/lib/email-templates";
import { clientIp } from "@/lib/rate-limit";
import { EmailTemplate } from "@/models/EmailTemplate";

/**
 * Install Rise With Tech branded templates.
 * body.mode: "missing" (default) adds templates that don't exist yet,
 *            "all" overwrites every default with the branded version,
 * body.slug: restore a single template to its branded default.
 */
export async function POST(request: Request) {
  try {
    const { session } = await requireArea("templates");
    if (session.role === "sales") return jsonError("You do not have access.", 403);
    const body = await readJson(request).catch(() => ({}) as Record<string, unknown>);
    const slug = typeof body.slug === "string" ? body.slug : "";
    const mode = body.mode === "all" ? "all" : "missing";
    const list = slug ? DEFAULT_TEMPLATES.filter((t) => t.slug === slug) : DEFAULT_TEMPLATES;
    if (slug && !list.length) return jsonError("No branded default for this template.");

    let created = 0;
    let updated = 0;
    for (const t of list) {
      const existing = await EmailTemplate.findOne({ slug: t.slug });
      if (existing && !slug && mode === "missing") continue;
      if (existing) {
        existing.set({ ...t, active: existing.active });
        await existing.save();
        updated++;
      } else {
        await EmailTemplate.create({ ...t, active: true });
        created++;
      }
    }
    await writeAudit({
      user: session.sub,
      action: "templates_install",
      entity: "EmailTemplate",
      entityId: slug || mode,
      diff: { created, updated },
      ip: clientIp(request),
    });
    return jsonOk({ created, updated });
  } catch (error) {
    return publicError(error);
  }
}
