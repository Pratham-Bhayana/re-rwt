import bcrypt from "bcryptjs";
import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { connectDb } from "@/lib/db";
import { inviteAcceptSchema } from "@/lib/schemas";
import { sha256 } from "@/lib/tokens";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    const body = await readJson(request);
    const parsed = inviteAcceptSchema.safeParse(body);
    if (!parsed.success) return jsonError("Enter your name and a password of at least 8 characters.", 400);

    await connectDb();
    const user = await User.findOne({
      inviteTokenHash: sha256(parsed.data.token),
      inviteTokenExpires: { $gt: new Date() },
    });
    if (!user) return jsonError("This invite is invalid or expired.", 400);

    user.name = parsed.data.name;
    user.passwordHash = await bcrypt.hash(parsed.data.password, 12);
    user.inviteTokenHash = undefined;
    user.inviteTokenExpires = undefined;
    user.active = true;
    await user.save();
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
