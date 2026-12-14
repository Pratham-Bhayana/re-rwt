import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const auditLogSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    action: { type: String, required: true },
    entity: { type: String, required: true },
    entityId: String,
    diff: { type: Schema.Types.Mixed, default: {} },
    ip: String,
  },
  { timestamps: { createdAt: "timestamp", updatedAt: false } },
);

auditLogSchema.index({ timestamp: -1 });
auditLogSchema.index({ entity: 1, entityId: 1 });

export type AuditLogDoc = InferSchemaType<typeof auditLogSchema> & { _id: mongoose.Types.ObjectId };
export const AuditLog: Model<AuditLogDoc> =
  mongoose.models.AuditLog || mongoose.model("AuditLog", auditLogSchema);
