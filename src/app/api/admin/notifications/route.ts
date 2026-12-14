import { jsonOk, publicError, readJson } from "@/lib/api";
import { requireUser } from "@/lib/api";
import { Notification } from "@/models/Notification";

export async function GET(request: Request) {
  try {
    const { session } = await requireUser();
    const unreadOnly = new URL(request.url).searchParams.get("unread") === "1";
    const filter = { user: session.sub, ...(unreadOnly ? { read: false } : {}) };
    const [items, unread] = await Promise.all([
      Notification.find(unreadOnly ? filter : { user: session.sub }).sort({ timestamp: -1 }).limit(50).lean(),
      Notification.countDocuments({ user: session.sub, read: false }),
    ]);
    return jsonOk({ items, unread });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const { session } = await requireUser();
    const body = await readJson(request);
    if (body.all) await Notification.updateMany({ user: session.sub }, { $set: { read: true } });
    else if (body.id) await Notification.updateOne({ _id: body.id, user: session.sub }, { $set: { read: true } });
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
