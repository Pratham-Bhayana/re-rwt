import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { PROPOSAL_STATUSES } from "@/lib/constants";

const lineSchema = new Schema(
  {
    description: { type: String, required: true },
    details: { type: String, default: "" },
    qty: { type: Number, default: 1 },
    rate: { type: Number, default: 0 },
  },
  { _id: false },
);

const proposalSchema = new Schema(
  {
    number: { type: String, required: true, unique: true },
    lead: { type: Schema.Types.ObjectId, ref: "Lead" },
    client: { type: Schema.Types.ObjectId, ref: "Client" },
    title: { type: String, required: true },
    lineItems: { type: [lineSchema], default: [] },
    discount: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    validUntil: Date,
    notes: { type: String, default: "" },
    terms: { type: String, default: "" },
    intro: { type: String, default: "" },
    deliveryText: { type: String, default: "" },
    renewalText: { type: String, default: "" },
    advancePercent: { type: Number, default: 60 },
    status: { type: String, enum: PROPOSAL_STATUSES, default: "draft" },
    publicToken: { type: String, required: true, unique: true },
    viewedAt: Date,
    acceptedAt: Date,
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

proposalSchema.index({ status: 1, createdAt: -1 });
proposalSchema.index({ lead: 1 });
proposalSchema.index({ client: 1 });

export type ProposalDoc = InferSchemaType<typeof proposalSchema> & { _id: mongoose.Types.ObjectId };
export const Proposal: Model<ProposalDoc> =
  mongoose.models.Proposal || mongoose.model("Proposal", proposalSchema);
