import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const campaignSchema = new Schema(
  {
    name: { type: String, required: true },
    templateId: { type: Schema.Types.ObjectId, ref: "EmailTemplate", required: true },
    audience: {
      stage: [String],
      source: [String],
      services: [String],
      tags: [String],
      from: Date,
      to: Date,
    },
    status: {
      type: String,
      enum: ["draft", "scheduled", "sending", "sent"],
      default: "draft",
    },
    scheduledAt: Date,
    cursor: { type: Number, default: 0 },
    stats: {
      sent: { type: Number, default: 0 },
      delivered: { type: Number, default: 0 },
      opened: { type: Number, default: 0 },
      clicked: { type: Number, default: 0 },
      bounced: { type: Number, default: 0 },
      unsubscribed: { type: Number, default: 0 },
    },
  },
  { timestamps: true },
);

export type CampaignDoc = InferSchemaType<typeof campaignSchema> & { _id: mongoose.Types.ObjectId };
export const Campaign: Model<CampaignDoc> =
  mongoose.models.Campaign || mongoose.model("Campaign", campaignSchema);
