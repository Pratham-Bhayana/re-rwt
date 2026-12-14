import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const sequenceEnrollmentSchema = new Schema(
  {
    lead: { type: Schema.Types.ObjectId, ref: "Lead", required: true, index: true },
    sequence: { type: Schema.Types.ObjectId, ref: "EmailSequence", required: true },
    currentStep: { type: Number, default: 0 },
    nextRunAt: Date,
    status: { type: String, enum: ["active", "completed", "stopped"], default: "active" },
    stopReason: { type: String, default: "" },
    lastSentAt: Date,
  },
  { timestamps: true },
);

sequenceEnrollmentSchema.index({ status: 1, nextRunAt: 1 });
sequenceEnrollmentSchema.index({ lead: 1, sequence: 1 }, { unique: true });

export type SequenceEnrollmentDoc = InferSchemaType<typeof sequenceEnrollmentSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const SequenceEnrollment: Model<SequenceEnrollmentDoc> =
  mongoose.models.SequenceEnrollment ||
  mongoose.model("SequenceEnrollment", sequenceEnrollmentSchema);
