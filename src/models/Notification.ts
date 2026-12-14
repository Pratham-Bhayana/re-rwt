import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const notificationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, required: true },
    title: { type: String, required: true },
    link: { type: String, default: "/admin" },
    read: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: "timestamp", updatedAt: false } },
);

notificationSchema.index({ user: 1, read: 1, timestamp: -1 });

export type NotificationDoc = InferSchemaType<typeof notificationSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const Notification: Model<NotificationDoc> =
  mongoose.models.Notification || mongoose.model("Notification", notificationSchema);
