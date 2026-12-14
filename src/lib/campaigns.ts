import { applyVars, sendMail } from "@/lib/email";
import { leadVars } from "@/lib/sequences";
import { Campaign, type CampaignDoc } from "@/models/Campaign";
import { EmailTemplate } from "@/models/EmailTemplate";
import { Lead } from "@/models/Lead";
import { Unsubscribe } from "@/models/Unsubscribe";

export function audienceFilter(audience: CampaignDoc["audience"] | Record<string, unknown> = {}) {
  const filter: Record<string, unknown> = { email: { $nin: [null, ""] } };
  const a = audience as {
    stage?: string[];
    source?: string[];
    services?: string[];
    tags?: string[];
    from?: Date;
    to?: Date;
  };
  if (a.stage?.length) filter.stage = { $in: a.stage };
  if (a.source?.length) filter.source = { $in: a.source };
  if (a.services?.length) filter.services = { $in: a.services };
  if (a.tags?.length) filter.tags = { $in: a.tags };
  if (a.from || a.to) {
    filter.createdAt = {
      ...(a.from ? { $gte: a.from } : {}),
      ...(a.to ? { $lte: a.to } : {}),
    };
  }
  return filter;
}

export async function audienceCount(audience: Record<string, unknown>) {
  const filter = audienceFilter(audience);
  const unsub = await Unsubscribe.find().select("email").lean();
  const blocked = unsub.map((u) => u.email);
  return Lead.countDocuments({ ...filter, email: { $nin: blocked } });
}

export async function sendCampaignBatch(campaignId: string, batchSize = 25) {
  const campaign = await Campaign.findById(campaignId);
  if (!campaign || !["scheduled", "sending"].includes(campaign.status)) return;
  if (campaign.status === "scheduled" && campaign.scheduledAt && campaign.scheduledAt > new Date()) return;

  campaign.status = "sending";
  await campaign.save();

  const template = await EmailTemplate.findById(campaign.templateId);
  if (!template) {
    campaign.status = "sent";
    await campaign.save();
    return;
  }

  const unsub = await Unsubscribe.find().select("email").lean();
  const blocked = unsub.map((u) => u.email);
  const leads = await Lead.find({ ...audienceFilter(campaign.audience), email: { $nin: blocked } })
    .sort({ createdAt: 1 })
    .skip(campaign.cursor || 0)
    .limit(batchSize);

  for (const lead of leads) {
    const vars = leadVars(lead);
    const result = await sendMail({
      to: lead.email,
      subject: applyVars(template.subject, vars),
      html: applyVars(template.html, vars),
        preheader: applyVars(template.preheader || "", vars),
      templateId: String(template._id),
      leadId: String(lead._id),
      campaignId: String(campaign._id),
      marketing: true,
    });
    if (result.ok) {
      campaign.stats = campaign.stats || { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0 };
      campaign.stats.sent += 1;
    }
  }

  campaign.cursor = (campaign.cursor || 0) + leads.length;
  if (leads.length < batchSize) campaign.status = "sent";
  await campaign.save();
}
