import { jsonOk, publicError } from "@/lib/api";
import { clearSessionCookie } from "@/lib/auth-cookie";

export async function POST() {
  try {
    await clearSessionCookie();
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
