import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { PROJECT_STATUSES } from "@/lib/constants";

const projectSchema = new Schema(
  {
    client: { type: Schema.Types.ObjectId, ref: "Client", required: true, index: true },
    name: { type: String, required: true },
    services: { type: [String], default: [] },
    status: { type: String, enum: PROJECT_STATUSES, default: "not_started" },
    startDate: Date,
    dueDate: Date,
    value: { type: Number, default: 0 },
    renewalDate: Date,
    notes: { type: String, default: "" },
    renewalNotifiedAt: Date,
  },
  { timestamps: true },
);

projectSchema.index({ status: 1, dueDate: 1 });
projectSchema.index({ renewalDate: 1 });

export type ProjectDoc = InferSchemaType<typeof projectSchema> & { _id: mongoose.Types.ObjectId };
export const Project: Model<ProjectDoc> =
  mongoose.models.Project || mongoose.model("Project", projectSchema);
