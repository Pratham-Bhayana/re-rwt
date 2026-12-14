import bcrypt from "bcryptjs";
import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireUser } from "@/lib/api";
import { cleanAvatarUrl } from "@/lib/avatar";
import { User } from "@/models/User";

export async function PATCH(request: Request) {
  try {
    const { session } = await requireUser();
    const body = await readJson(request);
    const user = await User.findById(session.sub);
    if (!user) return jsonError("Not found", 404);
    if (body.name) user.name = String(body.name).trim();
    if (typeof body.phone === "string") user.phone = body.phone.trim().slice(0, 30);
    if (typeof body.jobTitle === "string") user.jobTitle = body.jobTitle.trim().slice(0, 80);
    if (typeof body.avatarUrl === "string") {
      const url = cleanAvatarUrl(body.avatarUrl);
      if (url === null) return jsonError("Photo URL must start with https:// or http://");
      user.avatarUrl = url;
    }
    if (body.notificationPrefs) user.notificationPrefs = body.notificationPrefs as typeof user.notificationPrefs;
    if (body.password) {
      if (String(body.password).length < 8) return jsonError("Password must be at least 8 characters.");
      user.passwordHash = await bcrypt.hash(String(body.password), 12);
    }
    await user.save();
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
