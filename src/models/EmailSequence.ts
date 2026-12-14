import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const stepSchema = new Schema(
  {
    delayDays: { type: Number, default: 0 },
    templateId: { type: Schema.Types.ObjectId, ref: "EmailTemplate", required: true },
  },
  { _id: false },
);

const emailSequenceSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, unique: true, sparse: true },
    trigger: {
      type: String,
      enum: ["lead_created", "stage_changed", "no_reply_days", "proposal_viewed_not_accepted"],
      required: true,
    },
    triggerConfig: { type: Schema.Types.Mixed, default: {} },
    steps: { type: [stepSchema], default: [] },
    stopOnReply: { type: Boolean, default: true },
    stopOnStageChange: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export type EmailSequenceDoc = InferSchemaType<typeof emailSequenceSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const EmailSequence: Model<EmailSequenceDoc> =
  mongoose.models.EmailSequence || mongoose.model("EmailSequence", emailSequenceSchema);
