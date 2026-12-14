import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const roundRobinSchema = new Schema({
  key: { type: String, default: "sales", unique: true },
  lastUserId: { type: Schema.Types.ObjectId, ref: "User" },
});

export type RoundRobinDoc = InferSchemaType<typeof roundRobinSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const RoundRobin: Model<RoundRobinDoc> =
  mongoose.models.RoundRobin || mongoose.model("RoundRobin", roundRobinSchema);
