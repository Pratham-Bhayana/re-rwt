import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const unsubscribeSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    reason: { type: String, default: "" },
  },
  { timestamps: { createdAt: "timestamp", updatedAt: false } },
);

export type UnsubscribeDoc = InferSchemaType<typeof unsubscribeSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const Unsubscribe: Model<UnsubscribeDoc> =
  mongoose.models.Unsubscribe || mongoose.model("Unsubscribe", unsubscribeSchema);
