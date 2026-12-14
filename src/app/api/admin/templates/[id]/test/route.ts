import { jsonError, jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { applyVars, sendMail } from "@/lib/email";
import { EmailTemplate } from "@/models/EmailTemplate";
import { SAMPLE_VARS } from "@/lib/email-brand";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("templates");
    const { id } = await ctx.params;
    const template = await EmailTemplate.findById(id);
    if (!template) return jsonError("Template not found.", 404);
    const vars = {
      ...SAMPLE_VARS,
      first_name: session.name.split(" ")[0] || "there",
      name: session.name,
    };
    await sendMail({
      to: session.email,
      subject: `[Test] ${applyVars(template.subject, vars)}`,
      html: applyVars(template.html, vars),
        preheader: applyVars(template.preheader || "", vars),
      templateId: String(template._id),
      marketing: Boolean(template.marketing),
    });
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
