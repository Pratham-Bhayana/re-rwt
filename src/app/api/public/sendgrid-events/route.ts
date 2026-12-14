import { createVerify } from "crypto";
import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { Activity } from "@/models/Activity";
import { Campaign } from "@/models/Campaign";
import { EmailLog } from "@/models/EmailLog";
import { Unsubscribe } from "@/models/Unsubscribe";

function verify(request: Request, payload: string) {
  const key = process.env.SENDGRID_WEBHOOK_PUBLIC_KEY;
  if (!key) {
    const secret = new URL(request.url).searchParams.get("secret");
    return Boolean(process.env.CRON_SECRET && secret === process.env.CRON_SECRET);
  }
  const signature = request.headers.get("x-twilio-email-event-webhook-signature") || "";
  const timestamp = request.headers.get("x-twilio-email-event-webhook-timestamp") || "";
  try {
    const verifier = createVerify("sha256");
    verifier.update(timestamp + payload);
    verifier.end();
    return verifier.verify(key, signature, "base64");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const payload = await request.text();
  if (!verify(request, payload)) return NextResponse.json({ ok: false }, { status: 401 });
  let events: Record<string, unknown>[] = [];
  try {
    events = JSON.parse(payload) as Record<string, unknown>[];
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  await connectDb();
  for (const event of events) {
    const messageId = String(event.sg_message_id || "").split(".")[0];
    const email = String(event.email || "").toLowerCase();
    const type = String(event.event || "");
    const log =
      (messageId ? await EmailLog.findOne({ sendgridMessageId: new RegExp(`^${messageId}`) }) : null) ||
      (await EmailLog.findOne({ to: email }).sort({ createdAt: -1 }));
    if (!log) continue;

    if (type === "delivered") log.status = "delivered";
    if (type === "open") {
      log.status = "opened";
      log.openedAt = new Date();
      if (log.lead) {
        await Activity.create({ lead: log.lead, type: "email_opened", body: "Email opened" });
      }
    }
    if (type === "click") {
      log.status = "clicked";
      log.clickedAt = new Date();
    }
    if (type === "bounce" || type === "dropped") {
      log.status = "bounced";
      log.bouncedAt = new Date();
    }
    if (type === "unsubscribe" || type === "group_unsubscribe") {
      await Unsubscribe.findOneAndUpdate({ email }, { email, reason: type }, { upsert: true });
    }
    await log.save();

    if (log.campaign) {
      const inc: Record<string, number> = {};
      if (type === "delivered") inc["stats.delivered"] = 1;
      if (type === "open") inc["stats.opened"] = 1;
      if (type === "click") inc["stats.clicked"] = 1;
      if (type === "bounce" || type === "dropped") inc["stats.bounced"] = 1;
      if (type === "unsubscribe") inc["stats.unsubscribed"] = 1;
      if (Object.keys(inc).length) await Campaign.updateOne({ _id: log.campaign }, { $inc: inc });
    }
  }

  return NextResponse.json({ ok: true });
}
