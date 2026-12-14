import { jsonOk, publicError, readJson } from "@/lib/api";
import { requireUser } from "@/lib/api";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    const { session } = await requireUser();
    const body = await readJson(request);
    const user = await User.findById(session.sub);
    if (!user) return jsonOk({});
    const endpoint = String(body.endpoint || "");
    if (endpoint && !user.pushSubscriptions.some((s) => s.endpoint === endpoint)) {
      user.pushSubscriptions.push({
        endpoint,
        keys: (body.keys || {}) as { p256dh: string; auth: string },
      });
    }
    user.notificationPrefs = {
      inApp: user.notificationPrefs?.inApp !== false,
      email: user.notificationPrefs?.email !== false,
      dailySummary: user.notificationPrefs?.dailySummary !== false,
      push: true,
    };
    await user.save();
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
