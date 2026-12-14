import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { sanitizeHtml } from "@/lib/sanitize";
import { EmailTemplate } from "@/models/EmailTemplate";

export async function GET() {
  try {
    const { session } = await requireArea("templates");
    const items = await EmailTemplate.find().sort({ name: 1 }).lean();
    return jsonOk({ items, canEdit: session.role !== "sales" });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("templates");
    if (session.role === "sales") return jsonError("You do not have access.", 403);
    const body = await readJson(request);
    const name = String(body.name || "").trim();
    const base = String(body.slug || name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    let slug = base || "template";
    for (let i = 2; await EmailTemplate.exists({ slug }); i++) slug = `${base}-${i}`;
    if (!name) return jsonError("Name is required.");
    const item = await EmailTemplate.create({
      name,
      slug,
      subject: String(body.subject || ""),
      preheader: String(body.preheader || ""),
      description: String(body.description || ""),
      html: sanitizeHtml(String(body.html || "")),
      category: String(body.category || "marketing"),
      marketing: Boolean(body.marketing),
      active: body.active !== false,
    });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
