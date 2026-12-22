import { jsonOk, publicError, readJson } from "@/lib/api";
import { requireUser } from "@/lib/api";
import { User } from "@/models/User";
import { notifyUser, pushConfigured } from "@/lib/notify";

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

/** Is push set up on the server, and how many devices does this user have? */
export async function GET() {
  try {
    const { session } = await requireUser();
    const user = await User.findById(session.sub).lean();
    return jsonOk({
      configured: pushConfigured(),
      publicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || process.env.VAPID_PUBLIC_KEY || "",
      devices: user?.pushSubscriptions?.length || 0,
      enabled: Boolean(user?.notificationPrefs?.push),
    });
  } catch (error) {
    return publicError(error);
  }
}

/** Sends a test notification to all of this user's devices. */
export async function PUT() {
  try {
    const { session } = await requireUser();
    const results = await notifyUser({
      userId: session.sub,
      type: "test",
      title: "Notifications are on ✓",
      body: "You'll get an alert here every time a new lead arrives.",
      link: "/admin/leads",
      push: true,
    });
    return jsonOk({ results });
  } catch (error) {
    return publicError(error);
  }
}
