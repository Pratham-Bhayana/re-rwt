import { Activity } from "@/models/Activity";
import { Invoice } from "@/models/Invoice";
import { Lead } from "@/models/Lead";
import { Notification } from "@/models/Notification";
import { Proposal } from "@/models/Proposal";
import { SequenceEnrollment } from "@/models/SequenceEnrollment";
import { Task } from "@/models/Task";

const LINKED_MESSAGE = "This lead has a linked quotation or invoice. Delete those first.";

async function linkedLeadIds(ids: string[]) {
  const leads = await Lead.find({ _id: { $in: ids } }).select("tags convertedClient").lean();
  const blocked = new Set<string>();
  const open = leads.filter((lead) => !(lead.tags || []).includes("Test lead"));
  if (!open.length) return blocked;

  const openIds = open.map((lead) => String(lead._id));
  const proposals = await Proposal.find({ lead: { $in: openIds } }).select("_id lead").lean();
  for (const proposal of proposals) blocked.add(String(proposal.lead));

  const proposalIds = proposals.map((proposal) => proposal._id);
  if (proposalIds.length) {
    const invoices = await Invoice.find({ proposal: { $in: proposalIds } }).select("proposal").lean();
    const proposalLead = new Map(proposals.map((proposal) => [String(proposal._id), String(proposal.lead)]));
    for (const invoice of invoices) {
      const leadId = proposalLead.get(String(invoice.proposal));
      if (leadId) blocked.add(leadId);
    }
  }

  const clients = open.map((lead) => lead.convertedClient).filter((id): id is NonNullable<typeof id> => Boolean(id));
  if (clients.length) {
    const invoices = await Invoice.find({ client: { $in: clients } }).select("client").lean();
    const byClient = new Map(open.map((lead) => [String(lead.convertedClient), String(lead._id)]));
    for (const invoice of invoices) {
      const leadId = byClient.get(String(invoice.client));
      if (leadId) blocked.add(leadId);
    }
  }

  return blocked;
}

/**
 * Permanently deletes leads and everything that only exists for them:
 * timeline activities, tasks, email-sequence enrollments (so no more follow-ups go out)
 * and in-app notifications pointing at the lead.
 * A lead with a linked quotation or invoice is kept, unless it is tagged "Test lead".
 * Business records that stand on their own — clients, proposals, invoices and the email log — are kept.
 */
export async function deleteLeads(ids: string[]) {
  const leads = await Lead.find({ _id: { $in: ids } }).select("name email phone").lean();
  const blockedIds = await linkedLeadIds(leads.map((lead) => String(lead._id)));
  const allowed = leads.filter((lead) => !blockedIds.has(String(lead._id)));
  const found = allowed.map((lead) => String(lead._id));
  const blocked = leads
    .filter((lead) => blockedIds.has(String(lead._id)))
    .map((lead) => ({ id: String(lead._id), name: lead.name, reason: LINKED_MESSAGE }));

  if (found.length) {
    await Promise.all([
      Activity.deleteMany({ lead: { $in: found } }),
      Task.deleteMany({ lead: { $in: found } }),
      SequenceEnrollment.deleteMany({ lead: { $in: found } }),
      Notification.deleteMany({ link: { $in: found.map((id) => `/admin/leads/${id}`) } }),
      Lead.updateMany({ isDuplicateOf: { $in: found } }, { $unset: { isDuplicateOf: 1 } }),
    ]);
    await Lead.deleteMany({ _id: { $in: found } });
  }

  return {
    deleted: allowed.map((lead) => ({ id: String(lead._id), name: lead.name, email: lead.email, phone: lead.phone })),
    blocked,
  };
}

export { LINKED_MESSAGE };
