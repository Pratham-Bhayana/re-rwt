import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const emailTemplateSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    subject: { type: String, required: true },
    preheader: { type: String, default: "" },
    description: { type: String, default: "" },
    html: { type: String, required: true },
    category: { type: String, default: "transactional" },
    marketing: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export type EmailTemplateDoc = InferSchemaType<typeof emailTemplateSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const EmailTemplate: Model<EmailTemplateDoc> =
  mongoose.models.EmailTemplate || mongoose.model("EmailTemplate", emailTemplateSchema);
