import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const contactSchema = new Schema(
  {
    name: String,
    email: String,
    phone: String,
    role: String,
  },
  { _id: false },
);

const clientSchema = new Schema(
  {
    name: { type: String, required: true },
    company: { type: String, default: "" },
    email: { type: String, default: "", lowercase: true, trim: true },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    fromLead: { type: Schema.Types.ObjectId, ref: "Lead" },
    notes: { type: String, default: "" },
    contacts: { type: [contactSchema], default: [] },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

clientSchema.index({ email: 1 });
clientSchema.index({ name: 1 });

export type ClientDoc = InferSchemaType<typeof clientSchema> & { _id: mongoose.Types.ObjectId };
export const Client: Model<ClientDoc> = mongoose.models.Client || mongoose.model("Client", clientSchema);
