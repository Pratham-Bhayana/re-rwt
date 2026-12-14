import { connectDb } from "@/lib/db";
import { AuditLog } from "@/models/AuditLog";

export async function writeAudit(input: {
  user?: string;
  action: string;
  entity: string;
  entityId?: string;
  diff?: unknown;
  ip?: string;
}) {
  try {
    await connectDb();
    await AuditLog.create({
      user: input.user as never,
      action: input.action,
      entity: input.entity,
      entityId: input.entityId,
      diff: (input.diff || {}) as never,
      ip: input.ip,
    });
  } catch (error) {
    console.error("[audit]", error);
  }
}
