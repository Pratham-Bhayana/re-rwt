import webpush from "web-push";
import { connectDb } from "@/lib/db";
import { Notification } from "@/models/Notification";
import { User } from "@/models/User";

function vapidReady() {
  return Boolean(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
}

export async function notifyUser(input: {
  userId: string;
  type: string;
  title: string;
  body?: string;
  link?: string;
  push?: boolean;
}) {
  await connectDb();
  const user = await User.findById(input.userId);
  if (!user || !user.active) return;
  if (user.notificationPrefs?.inApp !== false) {
    await Notification.create({
      user: user._id as never,
      type: input.type,
      title: input.title,
      link: input.link || "/admin",
    });
  }
  if (input.push && user.notificationPrefs?.push && vapidReady() && user.pushSubscriptions?.length) {
    webpush.setVapidDetails(
      process.env.VAPID_SUBJECT || "mailto:sale@risewithtech.com",
      process.env.VAPID_PUBLIC_KEY as string,
      process.env.VAPID_PRIVATE_KEY as string,
    );
    const payload = JSON.stringify({
      title: input.title,
      body: input.body || "",
      url: input.link || "/admin",
      tag: input.type === "new_lead" ? `lead-${input.link || Date.now()}` : input.type,
    });
    const dead: string[] = [];
    await Promise.all(
      user.pushSubscriptions.map(async (sub) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: sub.endpoint || "",
              keys: { p256dh: sub.keys?.p256dh || "", auth: sub.keys?.auth || "" },
            },
            payload,
            { TTL: 60 * 60 * 24, urgency: "high" },
          );
        } catch (error) {
          const status = (error as { statusCode?: number }).statusCode;
          // 404/410: the phone or browser unsubscribed; forget it.
          if (status === 404 || status === 410) dead.push(sub.endpoint || "");
          else console.error("[push]", status, error);
        }
      }),
    );
    if (dead.length) {
      await User.updateOne({ _id: user._id }, { $pull: { pushSubscriptions: { endpoint: { $in: dead } } } });
    }
  }
}

export function pushConfigured() {
  return vapidReady();
}

export async function notifyAdminsAndSales(input: {
  type: string;
  title: string;
  body?: string;
  link?: string;
  assignedTo?: string;
}) {
  await connectDb();
  const users = await User.find({ active: true, role: { $in: ["admin", "sales"] } }).lean();
  for (const user of users) {
    if (user.role === "sales" && input.assignedTo && String(user._id) !== input.assignedTo) continue;
    await notifyUser({
      userId: String(user._id),
      type: input.type,
      title: input.title,
      body: input.body,
      link: input.link,
      push: input.type === "new_lead" || input.type === "assigned" || input.type === "invoice_paid" || input.type === "proposal_accepted",
    });
  }
}
