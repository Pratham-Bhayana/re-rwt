import { jsonOk, publicError } from "@/lib/api";
import { requireUser } from "@/lib/api";
import { User } from "@/models/User";

export async function GET() {
  try {
    await requireUser();
    const users = await User.find({ active: true }).select("name email role avatarUrl").sort({ name: 1 }).lean();
    return jsonOk({ items: users });
  } catch (error) {
    return publicError(error);
  }
}
