import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const emailLogSchema = new Schema(
  {
    to: { type: String, required: true, lowercase: true },
    subject: String,
    templateId: { type: Schema.Types.ObjectId, ref: "EmailTemplate" },
    lead: { type: Schema.Types.ObjectId, ref: "Lead" },
    client: { type: Schema.Types.ObjectId, ref: "Client" },
    campaign: { type: Schema.Types.ObjectId, ref: "Campaign" },
    sequence: { type: Schema.Types.ObjectId, ref: "SequenceEnrollment" },
    sendgridMessageId: { type: String, index: true },
    status: { type: String, default: "queued" },
    openedAt: Date,
    clickedAt: Date,
    bouncedAt: Date,
    error: String,
    marketing: { type: Boolean, default: false },
  },
  { timestamps: true },
);

emailLogSchema.index({ createdAt: -1 });
emailLogSchema.index({ to: 1 });

export type EmailLogDoc = InferSchemaType<typeof emailLogSchema> & { _id: mongoose.Types.ObjectId };
export const EmailLog: Model<EmailLogDoc> =
  mongoose.models.EmailLog || mongoose.model("EmailLog", emailLogSchema);
