import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const savedFilterSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    query: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

export type SavedFilterDoc = InferSchemaType<typeof savedFilterSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const SavedFilter: Model<SavedFilterDoc> =
  mongoose.models.SavedFilter || mongoose.model("SavedFilter", savedFilterSchema);
