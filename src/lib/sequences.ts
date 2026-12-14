import { connectDb } from "@/lib/db";
import { applyVars, sendMail } from "@/lib/email";
import { firstName } from "@/lib/format";
import { siteUrl } from "@/lib/tokens";
import { EmailSequence } from "@/models/EmailSequence";
import { EmailTemplate } from "@/models/EmailTemplate";
import { Lead } from "@/models/Lead";
import { SequenceEnrollment } from "@/models/SequenceEnrollment";

export function leadVars(lead: {
  name: string;
  company?: string;
  services?: string[];
}, extra: Record<string, string> = {}) {
  return {
    first_name: firstName(lead.name),
    name: lead.name,
    company: lead.company || lead.name,
    services: (lead.services || []).join(", ") || "your project",
    book_call_link: `${siteUrl()}/contact`,
    proposal_link: extra.proposal_link || `${siteUrl()}/contact`,
    invoice_link: extra.invoice_link || `${siteUrl()}/contact`,
    proposal_number: extra.proposal_number || "",
    invoice_number: extra.invoice_number || "",
    ...extra,
  };
}

export async function enrollLeadCreated(leadId: string) {
  await connectDb();
  const sequences = await EmailSequence.find({ active: true, trigger: "lead_created" });
  for (const sequence of sequences) {
    const first = sequence.steps[0];
    const delay = first?.delayDays || 0;
    await SequenceEnrollment.findOneAndUpdate(
      { lead: leadId, sequence: sequence._id },
      {
        lead: leadId,
        sequence: sequence._id,
        currentStep: 0,
        nextRunAt: new Date(Date.now() + delay * 24 * 60 * 60 * 1000),
        status: "active",
      },
      { upsert: true },
    );
  }
}

export async function stopLeadSequences(leadId: string, reason: string) {
  await SequenceEnrollment.updateMany(
    { lead: leadId, status: "active" },
    { $set: { status: "stopped", stopReason: reason } },
  );
}

export async function runDueSequences() {
  await connectDb();
  const due = await SequenceEnrollment.find({
    status: "active",
    nextRunAt: { $lte: new Date() },
  }).limit(50);

  for (const enrollment of due) {
    const claimed = await SequenceEnrollment.findOneAndUpdate(
      { _id: enrollment._id, status: "active", nextRunAt: { $lte: new Date() } },
      { $set: { nextRunAt: new Date(Date.now() + 10 * 60 * 1000) } },
      { new: true },
    );
    if (!claimed) continue;

    const sequence = await EmailSequence.findById(claimed.sequence);
    const lead = await Lead.findById(claimed.lead);
    if (!sequence || !lead || !lead.email) {
      claimed.status = "stopped";
      claimed.stopReason = "missing";
      await claimed.save();
      continue;
    }

    const step = sequence.steps[claimed.currentStep];
    if (!step) {
      claimed.status = "completed";
      await claimed.save();
      continue;
    }

    const template = await EmailTemplate.findById(step.templateId);
    if (template?.active) {
      const vars = leadVars(lead);
      await sendMail({
        to: lead.email,
        subject: applyVars(template.subject, vars),
        html: applyVars(template.html, vars),
        preheader: applyVars(template.preheader || "", vars),
        templateId: String(template._id),
        leadId: String(lead._id),
        sequenceId: String(claimed._id),
        marketing: template.marketing,
        replyTo: "sale@risewithtech.com",
      });
    }

    const nextIndex = claimed.currentStep + 1;
    const next = sequence.steps[nextIndex];
    claimed.currentStep = nextIndex;
    claimed.lastSentAt = new Date();
    if (!next) {
      claimed.status = "completed";
      claimed.nextRunAt = undefined;
    } else {
      claimed.nextRunAt = new Date(Date.now() + next.delayDays * 24 * 60 * 60 * 1000);
    }
    await claimed.save();
  }
}
