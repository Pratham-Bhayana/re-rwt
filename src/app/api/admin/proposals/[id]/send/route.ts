import { jsonError, jsonOk, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { applyVars, sendMail } from "@/lib/email";
import { leadVars } from "@/lib/sequences";
import { siteUrl } from "@/lib/tokens";
import { Activity } from "@/models/Activity";
import { EmailTemplate } from "@/models/EmailTemplate";
import { Lead } from "@/models/Lead";
import { Proposal } from "@/models/Proposal";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("proposals");
    const { id } = await ctx.params;
    const proposal = await Proposal.findById(id);
    if (!proposal) return jsonError("Proposal not found.", 404);
    const lead = proposal.lead ? await Lead.findById(proposal.lead) : null;
    const to = lead?.email;
    if (!to) return jsonError("Lead email is required to send.");
    const link = `${siteUrl()}/p/${proposal.publicToken}`;
    const template = await EmailTemplate.findOne({ slug: "proposal-sent", active: true });
    const vars = leadVars(lead, { proposal_link: link, proposal_number: proposal.number });
    await sendMail({
      to,
      subject: template ? applyVars(template.subject, vars) : `Proposal ${proposal.number}`,
      html: template ? applyVars(template.html, vars) : `<p>View your proposal: <a href="${link}">${link}</a></p>`,
      preheader: template ? applyVars(template.preheader || "", vars) : undefined,
      templateId: template ? String(template._id) : undefined,
      leadId: String(lead._id),
    });
    proposal.status = "sent";
    await proposal.save();
    lead.stage = "proposal_sent";
    await lead.save();
    await Activity.create({
      lead: lead._id,
      type: "proposal_sent",
      body: `Proposal ${proposal.number} sent`,
      createdBy: session.sub,
    });
    return jsonOk({ item: proposal, link });
  } catch (error) {
    return publicError(error);
  }
}
