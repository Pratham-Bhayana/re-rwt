import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const productPackageSchema = new Schema(
  {
    name: { type: String, required: true },
    rate: { type: Number, required: true },
    unit: { type: String, default: "project" },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export type ProductPackageDoc = InferSchemaType<typeof productPackageSchema> & {
  _id: mongoose.Types.ObjectId;
};
export const ProductPackage: Model<ProductPackageDoc> =
  mongoose.models.ProductPackage || mongoose.model("ProductPackage", productPackageSchema);
