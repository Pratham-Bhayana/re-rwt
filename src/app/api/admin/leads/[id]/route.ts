import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { canDeleteLeads, canMutateLeads, leadVisibility } from "@/lib/permissions";
import { clientIp } from "@/lib/rate-limit";
import { leadPatchSchema } from "@/lib/schemas";
import { notifyUser } from "@/lib/notify";
import { stopLeadSequences } from "@/lib/sequences";
import { Activity } from "@/models/Activity";
import { Lead } from "@/models/Lead";
import { SequenceEnrollment } from "@/models/SequenceEnrollment";
import { Task } from "@/models/Task";
import { deleteLeads } from "@/lib/lead-delete";

async function loadLead(id: string, role: "admin" | "sales" | "marketing", userId: string) {
  const lead = await Lead.findOne({ _id: id, ...leadVisibility(role, userId) })
    .populate("assignedTo", "name email")
    .populate("convertedClient", "name company")
    .populate("isDuplicateOf", "name email phone");
  return lead;
}

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    const { id } = await ctx.params;
    const lead = await loadLead(id, session.role, session.sub);
    if (!lead) return jsonError("Lead not found.", 404);
    const [activities, tasks, enrollments, duplicates] = await Promise.all([
      Activity.find({ lead: id }).sort({ createdAt: -1 }).populate("createdBy", "name").lean(),
      Task.find({ lead: id }).sort({ dueAt: 1 }).lean(),
      SequenceEnrollment.find({ lead: id }).populate("sequence", "name").lean(),
      Lead.find({ isDuplicateOf: id }).select("name email phone createdAt source").lean(),
    ]);
    return jsonOk({ item: lead, activities, tasks, enrollments, duplicates });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    if (!canMutateLeads(session.role)) return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const lead = await loadLead(id, session.role, session.sub);
    if (!lead) return jsonError("Lead not found.", 404);
    const parsed = leadPatchSchema.safeParse(await readJson(request));
    if (!parsed.success) return jsonError("Invalid update.");
    const before = { stage: lead.stage, assignedTo: lead.assignedTo, tags: lead.tags };

    if (parsed.data.stage) {
      if (parsed.data.stage === "lost" && !parsed.data.lostReason && !lead.lostReason) {
        return jsonError("Choose a lost reason.");
      }
      if (lead.stage !== parsed.data.stage) {
        await Activity.create({
          lead: lead._id,
          type: "stage_change",
          body: `Stage changed from ${lead.stage} to ${parsed.data.stage}`,
          createdBy: session.sub,
          meta: { from: lead.stage, to: parsed.data.stage, lostReason: parsed.data.lostReason },
        });
        if (!["new", "contacted"].includes(parsed.data.stage) || ["won", "lost"].includes(parsed.data.stage)) {
          await stopLeadSequences(String(lead._id), "stage_change");
        }
      }
      lead.stage = parsed.data.stage;
      if (parsed.data.lostReason) lead.lostReason = parsed.data.lostReason;
    }
    if (parsed.data.assignedTo !== undefined) {
      lead.assignedTo = parsed.data.assignedTo as unknown as typeof lead.assignedTo;
      await Activity.create({
        lead: lead._id,
        type: "assigned",
        body: "Lead assignment updated",
        createdBy: session.sub,
      });
      if (parsed.data.assignedTo) {
        await notifyUser({
          userId: parsed.data.assignedTo,
          type: "assigned",
          title: `Lead assigned: ${lead.name}`,
          link: `/admin/leads/${lead._id}`,
          push: true,
        });
      }
    }
    if (parsed.data.tags) lead.tags = parsed.data.tags;
    if (parsed.data.nextFollowUpAt !== undefined) {
      lead.nextFollowUpAt = parsed.data.nextFollowUpAt ? new Date(parsed.data.nextFollowUpAt) : undefined;
    }
    if (parsed.data.score !== undefined) lead.score = parsed.data.score;
    await lead.save();
    await writeAudit({
      user: session.sub,
      action: "update",
      entity: "Lead",
      entityId: id,
      diff: { before, after: parsed.data },
      ip: clientIp(request),
    });
    return jsonOk({ item: lead });
  } catch (error) {
    return publicError(error);
  }
}

export async function DELETE(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { session } = await requireArea("leads");
    if (!canDeleteLeads(session.role)) return jsonError("You do not have access.", 403);
    const { id } = await ctx.params;
    const result = await deleteLeads([id]);
    if (result.blocked.length) return jsonError(result.blocked[0].reason, 409);
    if (!result.deleted.length) return jsonError("Lead not found.", 404);
    const deleted = result.deleted;
    await writeAudit({
      user: session.sub,
      action: "delete",
      entity: "Lead",
      entityId: id,
      diff: { deleted },
      ip: clientIp(request),
    });
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
