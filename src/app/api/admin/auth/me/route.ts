import { jsonOk, publicError, requireUser } from "@/lib/api";

export async function GET() {
  try {
    const { user } = await requireUser();
    return jsonOk({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl || "",
        phone: user.phone || "",
        jobTitle: user.jobTitle || "",
        notificationPrefs: user.notificationPrefs,
      },
    });
  } catch (error) {
    return publicError(error);
  }
}
