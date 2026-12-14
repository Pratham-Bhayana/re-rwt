import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { sanitizeHtml } from "@/lib/sanitize";
import { EmailTemplate } from "@/models/EmailTemplate";
import { EmailSequence } from "@/models/EmailSequence";
import { SYSTEM_SLUGS } from "@/lib/email-templates";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("templates");
    const { id } = await ctx.params;
    const item = await EmailTemplate.findById(id).lean();
    if (!item) return jsonError("Template not found.", 404);
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("templates");
    if (session.role === "sales") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const body = await readJson(request);
    const item = await EmailTemplate.findByIdAndUpdate(
      id,
      {
        name: body.name,
        subject: body.subject,
        preheader: body.preheader,
        description: body.description,
        html: body.html ? sanitizeHtml(String(body.html)) : undefined,
        category: body.category,
        marketing: body.marketing,
        active: body.active,
      },
      { new: true },
    );
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}

export async function DELETE(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("templates");
    if (session.role === "sales") return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const item = await EmailTemplate.findById(id);
    if (!item) return jsonError("Template not found.", 404);
    if (SYSTEM_SLUGS.includes(item.slug)) return jsonError("This template is sent automatically — deactivate or edit it instead.");
    const inUse = await EmailSequence.exists({ "steps.templateId": item._id });
    if (inUse) return jsonError("This template is used in a sequence. Remove it from the sequence first.");
    await item.deleteOne();
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
