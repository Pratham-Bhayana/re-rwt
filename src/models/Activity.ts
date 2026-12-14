import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { ACTIVITY_TYPES } from "@/lib/constants";

const activitySchema = new Schema(
  {
    lead: { type: Schema.Types.ObjectId, ref: "Lead", index: true },
    client: { type: Schema.Types.ObjectId, ref: "Client", index: true },
    type: { type: String, enum: ACTIVITY_TYPES, required: true },
    body: { type: String, default: "" },
    meta: { type: Schema.Types.Mixed, default: {} },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

activitySchema.index({ createdAt: -1 });

export type ActivityDoc = InferSchemaType<typeof activitySchema> & { _id: mongoose.Types.ObjectId };
export const Activity: Model<ActivityDoc> =
  mongoose.models.Activity || mongoose.model("Activity", activitySchema);
