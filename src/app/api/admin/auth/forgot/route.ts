import { jsonOk, publicError, readJson } from "@/lib/api";
import { connectDb } from "@/lib/db";
import { sendMail } from "@/lib/email";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { forgotSchema } from "@/lib/schemas";
import { randomToken, sha256, siteUrl } from "@/lib/tokens";
import { User } from "@/models/User";

export async function POST(request: Request) {
  try {
    const ip = clientIp(request);
    const limited = rateLimit(`forgot:${ip}`, 5, 15 * 60 * 1000);
    if (!limited.ok) return jsonOk({});

    const body = await readJson(request);
    const parsed = forgotSchema.safeParse(body);
    if (!parsed.success) return jsonOk({});

    await connectDb();
    const user = await User.findOne({ email: parsed.data.email.toLowerCase(), active: true });
    if (user) {
      const token = randomToken();
      user.resetTokenHash = sha256(token);
      user.resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000);
      await user.save();
      const link = `${siteUrl()}/admin/reset-password?token=${token}`;
      await sendMail({
        to: user.email,
        subject: "Reset your Rise With Tech admin password",
        html: `<p>Hi ${user.name},</p><p>Use this link within 1 hour to set a new password:</p><p><a href="${link}">${link}</a></p>`,
      });
    }
    return jsonOk({});
  } catch (error) {
    return publicError(error);
  }
}
