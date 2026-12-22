import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { LEAD_SOURCES, LEAD_STAGES } from "@/lib/constants";

const utmSchema = new Schema(
  {
    source: String,
    medium: String,
    campaign: String,
    term: String,
    content: String,
  },
  { _id: false },
);

/** Meta (Facebook / Instagram) lead ad attribution. */
const metaSchema = new Schema(
  {
    leadId: String,
    formId: String,
    formName: String,
    campaignId: String,
    campaignName: String,
    adsetId: String,
    adsetName: String,
    adId: String,
    adName: String,
    platform: String,
    isOrganic: Boolean,
    createdTime: Date,
    syncSource: String,
    lastSyncedAt: Date,
  },
  { _id: false },
);

const answerSchema = new Schema(
  {
    question: String,
    answer: String,
  },
  { _id: false },
);

const leadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    whatsappOk: { type: Boolean, default: false },
    email: { type: String, default: "", lowercase: true, trim: true },
    company: { type: String, default: "" },
    city: { type: String, default: "" },
    website: { type: String, default: "" },
    services: { type: [String], default: [] },
    budget: { type: String, default: "" },
    timeline: { type: String, default: "" },
    details: { type: String, default: "" },
    heardFrom: { type: String, default: "" },
    consent: { type: Boolean, default: false },
    selectedPlan: { type: String, default: "" },
    preferredDate: { type: String, default: "" },
    preferredTime: { type: String, default: "" },
    source: { type: String, enum: LEAD_SOURCES, default: "full_form" },
    stage: { type: String, enum: LEAD_STAGES, default: "new" },
    lostReason: { type: String, default: "" },
    score: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    utm: { type: utmSchema, default: {} },
    meta: { type: metaSchema, default: undefined },
    answers: { type: [answerSchema], default: [] },
    landingPage: String,
    pageUrl: String,
    referrer: String,
    ip: String,
    userAgent: String,
    nextFollowUpAt: Date,
    lastContactedAt: Date,
    convertedClient: { type: Schema.Types.ObjectId, ref: "Client" },
    isDuplicateOf: { type: Schema.Types.ObjectId, ref: "Lead" },
  },
  { timestamps: true },
);

leadSchema.index({ stage: 1, createdAt: -1 });
leadSchema.index({ assignedTo: 1, createdAt: -1 });
leadSchema.index({ email: 1 });
leadSchema.index({ phone: 1 });
leadSchema.index({ score: -1 });
leadSchema.index({ nextFollowUpAt: 1 });
leadSchema.index({ "utm.campaign": 1 });
leadSchema.index({ "meta.leadId": 1 }, { unique: true, sparse: true });
leadSchema.index({ "meta.campaignName": 1, createdAt: -1 });
leadSchema.index({ "meta.formName": 1 });
leadSchema.index({ source: 1, createdAt: -1 });

export type LeadDoc = InferSchemaType<typeof leadSchema> & { _id: mongoose.Types.ObjectId };
export const Lead: Model<LeadDoc> = mongoose.models.Lead || mongoose.model("Lead", leadSchema);
