import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { canMutateLeads, leadVisibility } from "@/lib/permissions";
import { stopLeadSequences } from "@/lib/sequences";
import { Activity } from "@/models/Activity";
import { Lead } from "@/models/Lead";

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const lead = await Lead.findOne({ _id: id, ...leadVisibility(session.role, session.sub) });
    if (!lead) return jsonError("Lead not found.", 404);
    const body = await readJson(request);
    const type = String(body.type || "note");
    const text = String(body.body || "").trim();
    if (!text) return jsonError("Add a note.");
    const activity = await Activity.create({
      lead: lead._id,
      type: type === "call" ? "call" : "note",
      body: text,
      meta: { outcome: body.outcome || "" },
      createdBy: session.sub,
    });
    lead.lastContactedAt = new Date();
    if (lead.stage === "new") lead.stage = "contacted";
    await lead.save();
    if (type === "call") await stopLeadSequences(String(lead._id), "sales_contact");
    return jsonOk({ item: activity });
  } catch (error) {
    return publicError(error);
  }
}
