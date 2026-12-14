import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    lead: { type: Schema.Types.ObjectId, ref: "Lead", index: true },
    client: { type: Schema.Types.ObjectId, ref: "Client", index: true },
    dueAt: Date,
    assignedTo: { type: Schema.Types.ObjectId, ref: "User", index: true },
    done: { type: Boolean, default: false },
    doneAt: Date,
    reminderSentAt: Date,
  },
  { timestamps: true },
);

taskSchema.index({ dueAt: 1, done: 1 });

export type TaskDoc = InferSchemaType<typeof taskSchema> & { _id: mongoose.Types.ObjectId };
export const Task: Model<TaskDoc> = mongoose.models.Task || mongoose.model("Task", taskSchema);
