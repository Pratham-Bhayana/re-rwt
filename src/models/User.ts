import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { ROLES } from "@/lib/constants";

const pushSchema = new Schema(
  {
    endpoint: String,
    keys: { p256dh: String, auth: String },
  },
  { _id: false },
);

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, default: "" },
    role: { type: String, enum: ROLES, default: "sales" },
    avatarUrl: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    jobTitle: { type: String, default: "", trim: true },
    active: { type: Boolean, default: true },
    lastLoginAt: Date,
    resetTokenHash: String,
    resetTokenExpires: Date,
    inviteTokenHash: String,
    inviteTokenExpires: Date,
    notificationPrefs: {
      inApp: { type: Boolean, default: true },
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: false },
      dailySummary: { type: Boolean, default: true },
    },
    pushSubscriptions: { type: [pushSchema], default: [] },
  },
  { timestamps: true },
);

userSchema.index({ role: 1, active: 1 });

export type UserDoc = InferSchemaType<typeof userSchema> & { _id: mongoose.Types.ObjectId };
export const User: Model<UserDoc> = mongoose.models.User || mongoose.model("User", userSchema);
