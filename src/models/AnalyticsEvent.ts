import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { ANALYTICS_TYPES } from "@/lib/constants";

const analyticsEventSchema = new Schema(
  {
    type: { type: String, enum: ANALYTICS_TYPES, required: true },
    path: { type: String, default: "/" },
    sessionId: { type: String, required: true },
    visitorId: { type: String, required: true },
    referrer: { type: String, default: "" },
    utm: {
      source: String,
      medium: String,
      campaign: String,
      term: String,
      content: String,
    },
    device: { type: String, enum: ["mobile", "tablet", "desktop"], default: "desktop" },
    country: { type: String, default: "" },
    meta: { type: Schema.Types.Mixed, default: {} },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: false },
);

analyticsEventSchema.index({ type: 1, timestamp: -1 });
analyticsEventSchema.index({ path: 1, timestamp: -1 });
analyticsEventSchema.index({ visitorId: 1, timestamp: -1 });
analyticsEventSchema.index({ timestamp: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 396 });

export type AnalyticsEventDoc = InferSchemaType<typeof analyticsEventSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const AnalyticsEvent: Model<AnalyticsEventDoc> =
  mongoose.models.AnalyticsEvent || mongoose.model("AnalyticsEvent", analyticsEventSchema);
