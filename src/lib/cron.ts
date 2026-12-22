import { connectDb } from "@/lib/db";
import { sendMail } from "@/lib/email";
import { formatIst, istDayBounds } from "@/lib/format";
import { sendCampaignBatch } from "@/lib/campaigns";
import { notifyUser } from "@/lib/notify";
import { runDueSequences } from "@/lib/sequences";
import { runDueLeadSyncs } from "@/lib/lead-sync";
import { Campaign } from "@/models/Campaign";
import { Invoice } from "@/models/Invoice";
import { Lead } from "@/models/Lead";
import { Project } from "@/models/Project";
import { Proposal } from "@/models/Proposal";
import { Task } from "@/models/Task";
import { User } from "@/models/User";
import { paidAmount } from "@/lib/money";

const globalCron = globalThis as typeof globalThis & { __rwtDaily?: string };

export async function runCron() {
  await connectDb();
  await runDueSequences();

  // Pull new leads from connected Google Sheets / Meta API.
  let leadSyncs: Awaited<ReturnType<typeof runDueLeadSyncs>> = [];
  try {
    leadSyncs = await runDueLeadSyncs();
  } catch (error) {
    console.error("[cron lead sync]", error);
  }

  const now = new Date();
  await Proposal.updateMany(
    { status: { $in: ["sent", "viewed"] }, validUntil: { $lt: now } },
    { $set: { status: "expired" } },
  );
  await Invoice.updateMany(
    { status: { $in: ["sent", "partially_paid"] }, dueDate: { $lt: now } },
    { $set: { status: "overdue" } },
  );

  const dueTasks = await Task.find({ done: false, reminderSentAt: { $exists: false }, dueAt: { $lte: now } }).limit(50);
  for (const task of dueTasks) {
    if (task.assignedTo) {
      await notifyUser({
        userId: String(task.assignedTo),
        type: "task_due",
        title: `Task due: ${task.title}`,
        link: task.lead ? `/admin/leads/${task.lead}` : "/admin",
      });
    }
    task.reminderSentAt = now;
    await task.save();
  }

  const followUps = await Lead.find({
    nextFollowUpAt: { $lte: now },
    stage: { $nin: ["won", "lost"] },
  }).limit(50);
  for (const lead of followUps) {
    if (lead.assignedTo) {
      await notifyUser({
        userId: String(lead.assignedTo),
        type: "follow_up",
        title: `Follow-up due: ${lead.name}`,
        link: `/admin/leads/${lead._id}`,
      });
    }
    lead.nextFollowUpAt = undefined;
    await lead.save();
  }

  const soon = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const renewals = await Project.find({
    renewalDate: { $lte: soon, $gte: now },
    renewalNotifiedAt: { $exists: false },
  }).limit(30);
  for (const project of renewals) {
    const admins = await User.find({ role: "admin", active: true }).lean();
    for (const admin of admins) {
      await notifyUser({
        userId: String(admin._id),
        type: "renewal",
        title: `Renewal coming up: ${project.name}`,
        link: `/admin/projects`,
      });
    }
    project.renewalNotifiedAt = now;
    await project.save();
  }

  const campaigns = await Campaign.find({ status: { $in: ["scheduled", "sending"] } }).limit(5);
  for (const campaign of campaigns) {
    await sendCampaignBatch(String(campaign._id));
  }

  const istHour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false }).format(now),
  );
  const dayKey = istDayBounds(now).key;
  if (istHour === 9 && globalCron.__rwtDaily !== dayKey) {
    globalCron.__rwtDaily = dayKey;
    await sendDailySummary();
  }

  return { ok: true, at: now.toISOString(), leadSyncs };
}

async function sendDailySummary() {
  const yesterday = istDayBounds(new Date(Date.now() - 24 * 60 * 60 * 1000));
  const today = istDayBounds();
  const leads = await Lead.find({ createdAt: { $gte: yesterday.start, $lte: yesterday.end } }).lean();
  const bySource: Record<string, number> = {};
  for (const lead of leads) bySource[lead.source] = (bySource[lead.source] || 0) + 1;
  const followUps = await Lead.countDocuments({ nextFollowUpAt: { $lte: today.end }, stage: { $nin: ["won", "lost"] } });
  const overdue = await Invoice.countDocuments({ status: "overdue" });
  const awaiting = await Proposal.countDocuments({ status: { $in: ["sent", "viewed"] } });
  const html = `
    <p>Daily summary for ${yesterday.key}</p>
    <p>Leads yesterday: ${leads.length}</p>
    <p>${Object.entries(bySource)
      .map(([k, v]) => `${k}: ${v}`)
      .join("<br/>")}</p>
    <p>Follow-ups due today: ${followUps}</p>
    <p>Overdue invoices: ${overdue}</p>
    <p>Proposals awaiting response: ${awaiting}</p>
    <p>Generated ${formatIst(new Date())}</p>
  `;
  const admins = await User.find({ role: "admin", active: true, "notificationPrefs.dailySummary": { $ne: false } });
  for (const admin of admins) {
    if (admin.notificationPrefs?.email === false) continue;
    await sendMail({
      to: admin.email,
      subject: `RWT daily summary — ${yesterday.key}`,
      html,
    });
  }
}

export { paidAmount };
