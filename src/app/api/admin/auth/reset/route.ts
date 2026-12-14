import bcrypt from "bcryptjs";
import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { connectDb } from "@/lib/db";
import { resetSchema } from "@/lib/schemas";
import { sha256 } from "@/lib/tokens";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    const body = await readJson(request);
    const parsed = resetSchema.safeParse(body);
    if (!parsed.success) return jsonError("Enter a new password of at least 8 characters.", 400);

    await connectDb();
    const user = await User.findOne({
      resetTokenHash: sha256(parsed.data.token),
      resetTokenExpires: { $gt: new Date() },
    });
    if (!user) return jsonError("This reset link is invalid or expired.", 400);

    user.passwordHash = await bcrypt.hash(parsed.data.password, 12);
    user.resetTokenHash = undefined;
    user.resetTokenExpires = undefined;
    await user.save();
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
