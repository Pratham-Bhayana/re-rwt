import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { jsonError, publicError, readJson } from "@/lib/api";
import { setSessionCookie } from "@/lib/auth-cookie";
import { writeAudit } from "@/lib/audit";
import { connectDb } from "@/lib/db";
import { signSession } from "@/lib/jwt";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/schemas";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    const body = await readJson(request);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) return jsonError("Enter a valid email and password.", 400);

    const ip = clientIp(request);
    const email = parsed.data.email.toLowerCase();
    const limited = rateLimit(`login:${ip}:${email}`, 5, 15 * 60 * 1000);
    if (!limited.ok) return jsonError("Too many attempts. Try again in 15 minutes.", 429);

    await connectDb();
    const user = await User.findOne({ email });
    const ok = user && user.active && user.passwordHash && (await bcrypt.compare(parsed.data.password, user.passwordHash));
    if (!ok || !user) {
      await writeAudit({ action: "login_failed", entity: "User", entityId: email, ip });
      return jsonError("Invalid email or password.", 401);
    }

    user.lastLoginAt = new Date();
    await user.save();
    const token = signSession({
      sub: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
    });
    await setSessionCookie(token);
    await writeAudit({ user: String(user._id), action: "login", entity: "User", entityId: String(user._id), ip });
    return NextResponse.json({
      ok: true,
      user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    return publicError(error);
  }
}
