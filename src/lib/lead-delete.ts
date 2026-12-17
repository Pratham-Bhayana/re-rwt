import { Activity } from "@/models/Activity";
import { Lead } from "@/models/Lead";
import { Notification } from "@/models/Notification";
import { SequenceEnrollment } from "@/models/SequenceEnrollment";
import { Task } from "@/models/Task";

/**
 * Permanently deletes leads and everything that only exists for them:
 * timeline activities, tasks, email-sequence enrollments (so no more follow-ups go out)
 * and in-app notifications pointing at the lead.
 * Business records that stand on their own — clients, proposals, invoices and the email log — are kept.
 * Returns the names of the deleted leads (for the audit log).
 */
export async function deleteLeads(ids: string[]) {
  const leads = await Lead.find({ _id: { $in: ids } }).select("name email phone").lean();
  const found = leads.map((l) => String(l._id));
  if (!found.length) return [];

  await Promise.all([
    Activity.deleteMany({ lead: { $in: found } }),
    Task.deleteMany({ lead: { $in: found } }),
    SequenceEnrollment.deleteMany({ lead: { $in: found } }),
    Notification.deleteMany({ link: { $in: found.map((id) => `/admin/leads/${id}`) } }),
    Lead.updateMany({ isDuplicateOf: { $in: found } }, { $unset: { isDuplicateOf: 1 } }),
  ]);
  await Lead.deleteMany({ _id: { $in: found } });

  return leads.map((l) => ({ id: String(l._id), name: l.name, email: l.email, phone: l.phone }));
}
