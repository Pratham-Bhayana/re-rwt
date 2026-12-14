import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { writeAudit } from "@/lib/audit";
import { sendMail } from "@/lib/email";
import { clientIp } from "@/lib/rate-limit";
import { inviteUserSchema } from "@/lib/schemas";
import { randomToken, sha256, siteUrl } from "@/lib/tokens";
import { Lead } from "@/models/Lead";
import { cleanAvatarUrl } from "@/lib/avatar";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { ROLES } from "@/lib/constants";

export async function GET() {
  try {
    await requireArea("team");
    const items = await User.find().select("-passwordHash -resetTokenHash -inviteTokenHash -pushSubscriptions").sort({ createdAt: 1 }).lean();
    return jsonOk({ items });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("team");
    const parsed = inviteUserSchema.safeParse(await readJson(request));
    if (!parsed.success) return jsonError("Enter name, email and role.");
    const token = randomToken();
    const user = await User.findOneAndUpdate(
      { email: parsed.data.email.toLowerCase() },
      {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        role: parsed.data.role,
        active: true,
        inviteTokenHash: sha256(token),
        inviteTokenExpires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
      { upsert: true, new: true },
    );
    const link = `${siteUrl()}/admin/invite?token=${token}`;
    await sendMail({
      to: user.email,
      subject: "You're invited to Rise With Tech admin",
      html: `<p>Hi ${user.name},</p><p>Set your password here: <a href="${link}">${link}</a></p>`,
    });
    await writeAudit({ user: session.sub, action: "invite", entity: "User", entityId: String(user._id), ip: clientIp(request) });
    return jsonOk({ item: { id: String(user._id), email: user.email } });
  } catch (error) {
    return publicError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const { session } = await requireArea("team");
    const body = await readJson(request);
    const user = await User.findById(String(body.id || ""));
    if (!user) return jsonError("User not found.", 404);
    const isSelf = String(user._id) === session.sub;
    const changed: string[] = [];

    // Profile details
    if (typeof body.name === "string") {
      const name = body.name.trim();
      if (name.length < 2) return jsonError("Name must be at least 2 characters.");
      user.name = name;
      changed.push("name");
    }
    if (typeof body.email === "string") {
      const email = body.email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonError("Enter a valid email.");
      if (email !== user.email) {
        const taken = await User.exists({ email, _id: { $ne: user._id } });
        if (taken) return jsonError("Another staff member already uses this email.");
        user.email = email;
        changed.push("email");
      }
    }
    if (typeof body.phone === "string") {
      user.phone = body.phone.trim().slice(0, 30);
      changed.push("phone");
    }
    if (typeof body.jobTitle === "string") {
      user.jobTitle = body.jobTitle.trim().slice(0, 80);
      changed.push("jobTitle");
    }
    if (typeof body.avatarUrl === "string") {
      const url = cleanAvatarUrl(body.avatarUrl);
      if (url === null) return jsonError("Photo URL must start with https:// or http://");
      user.avatarUrl = url;
      changed.push("avatarUrl");
    }

    // Access
    const lastAdminGuard = async () => {
      const admins = await User.countDocuments({ role: "admin", active: true, _id: { $ne: user._id } });
      return admins === 0;
    };
    if (body.role && body.role !== user.role) {
      if (!ROLES.includes(body.role as (typeof ROLES)[number])) return jsonError("Unknown role.");
      if (user.role === "admin" && (await lastAdminGuard())) return jsonError("Keep at least one active admin.");
      user.role = body.role as typeof user.role;
      changed.push("role");
    }
    if (typeof body.active === "boolean" && body.active !== user.active) {
      if (!body.active) {
        if (isSelf) return jsonError("You can't deactivate your own account.");
        if (user.role === "admin" && (await lastAdminGuard())) return jsonError("Keep at least one active admin.");
        const open = await Lead.countDocuments({ assignedTo: user._id, stage: { $nin: ["won", "lost"] } });
        if (open && !body.reassignTo) return jsonError(`Reassign ${open} open lead${open > 1 ? "s" : ""} before deactivating.`);
        if (body.reassignTo) {
          await Lead.updateMany({ assignedTo: user._id, stage: { $nin: ["won", "lost"] } }, { $set: { assignedTo: body.reassignTo } });
        }
      }
      user.active = body.active;
      changed.push("active");
    }

    // Password
    if (typeof body.password === "string" && body.password) {
      if (body.password.length < 8) return jsonError("Password must be at least 8 characters.");
      user.passwordHash = await bcrypt.hash(body.password, 12);
      user.resetTokenHash = undefined;
      user.resetTokenExpires = undefined;
      changed.push("password");
    }
    let resetSent = false;
    if (body.sendReset === true) {
      const token = randomToken();
      user.resetTokenHash = sha256(token);
      user.resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000);
      const link = `${siteUrl()}/admin/reset-password?token=${token}`;
      await user.save();
      await sendMail({
        to: user.email,
        subject: "Reset your Rise With Tech admin password",
        html: `<p>Hi ${user.name},</p><p>An admin started a password reset for you. Use this link within 1 hour to set a new password:</p><p><a href="${link}">${link}</a></p>`,
      });
      resetSent = true;
      changed.push("reset_link");
    }

    await user.save();
    await writeAudit({
      user: session.sub,
      action: "staff_update",
      entity: "User",
      entityId: String(user._id),
      diff: { changed, role: user.role, active: user.active },
      ip: clientIp(request),
    });
    const safe = user.toObject() as Record<string, unknown>;
    delete safe.passwordHash;
    delete safe.resetTokenHash;
    delete safe.inviteTokenHash;
    delete safe.pushSubscriptions;
    return jsonOk({ item: safe, resetSent });
  } catch (error) {
    return publicError(error);
  }
}
