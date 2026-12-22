import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { LEAD_SYNC_KINDS } from "@/lib/constants";

/**
 * A connected lead source that feeds the CRM:
 * - google_sheet: a Google Sheet (e.g. the Meta lead-ads sheet) read by link and synced on a schedule
 * - sheet_push:   a private sheet that pushes rows to us with Google Apps Script
 * - meta_api:     Meta Graph API (all lead forms on the Page) + realtime webhook
 */
const leadSyncSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    kind: { type: String, enum: LEAD_SYNC_KINDS, required: true },
    sheetUrl: { type: String, default: "" },
    sheetId: { type: String, default: "" },
    gid: { type: String, default: "" },
    pushToken: { type: String, default: "" },
    tags: { type: [String], default: [] },
    autoSync: { type: Boolean, default: true },
    intervalMinutes: { type: Number, default: 15 },
    notifyNew: { type: Boolean, default: true },
    lastSyncedAt: Date,
    lastStatus: { type: String, enum: ["never", "ok", "error"], default: "never" },
    lastMessage: { type: String, default: "" },
    stats: {
      runs: { type: Number, default: 0 },
      created: { type: Number, default: 0 },
      updated: { type: Number, default: 0 },
      skipped: { type: Number, default: 0 },
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

leadSyncSchema.index({ pushToken: 1 }, { sparse: true });

export type LeadSyncDoc = InferSchemaType<typeof leadSyncSchema> & { _id: mongoose.Types.ObjectId };
export const LeadSync: Model<LeadSyncDoc> =
  mongoose.models.LeadSync || mongoose.model("LeadSync", leadSyncSchema);
