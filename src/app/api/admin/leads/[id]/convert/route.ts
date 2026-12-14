import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { canMutateLeads, leadVisibility } from "@/lib/permissions";
import { stopLeadSequences } from "@/lib/sequences";
import { sendMail, applyVars } from "@/lib/email";
import { leadVars } from "@/lib/sequences";
import { Activity } from "@/models/Activity";
import { Client } from "@/models/Client";
import { EmailTemplate } from "@/models/EmailTemplate";
import { Lead } from "@/models/Lead";
import { Project } from "@/models/Project";

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const lead = await Lead.findOne({ _id: id, ...leadVisibility(session.role, session.sub) });
    if (!lead) return jsonError("Lead not found.", 404);
    const body = await readJson(request);
    const client = await Client.create({
      name: lead.name,
      company: lead.company,
      email: lead.email,
      phone: lead.phone,
      fromLead: lead._id,
      assignedTo: lead.assignedTo || session.sub,
      notes: lead.details,
    });
    let project = null;
    if (body.createProject !== false) {
      project = await Project.create({
        client: client._id,
        name: String(body.projectName || `${lead.company || lead.name} project`),
        services: lead.services,
        status: "not_started",
        value: Number(body.value || 0),
      });
    }
    lead.stage = "won";
    lead.convertedClient = client._id;
    await lead.save();
    await stopLeadSequences(String(lead._id), "won");
    await Activity.create({
      lead: lead._id,
      client: client._id,
      type: "stage_change",
      body: "Converted to client",
      createdBy: session.sub,
    });
    if (lead.email) {
      const template = await EmailTemplate.findOne({ slug: "welcome-client", active: true });
      if (template) {
        const vars = leadVars(lead);
        await sendMail({
          to: lead.email,
          subject: applyVars(template.subject, vars),
          html: applyVars(template.html, vars),
        preheader: applyVars(template.preheader || "", vars),
          templateId: String(template._id),
          leadId: String(lead._id),
          clientId: String(client._id),
        });
      }
    }
    return jsonOk({ client, project });
  } catch (error) {
    return publicError(error);
  }
}
