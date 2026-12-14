import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const counterSchema = new Schema({
  key: { type: String, required: true, unique: true },
  value: { type: Number, default: 0 },
});

export type CounterDoc = InferSchemaType<typeof counterSchema> & { _id: mongoose.Types.ObjectId };
export const Counter: Model<CounterDoc> =
  mongoose.models.Counter || mongoose.model("Counter", counterSchema);

export async function nextCounter(key: string) {
  const doc = await Counter.findOneAndUpdate(
    { key },
    { $inc: { value: 1 } },
    { new: true, upsert: true },
  );
  return doc.value;
}
