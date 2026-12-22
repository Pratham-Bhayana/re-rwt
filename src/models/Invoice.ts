import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { INVOICE_STATUSES } from "@/lib/constants";

const lineSchema = new Schema(
  {
    description: { type: String, required: true },
    details: { type: String, default: "" },
    qty: { type: Number, default: 1 },
    rate: { type: Number, default: 0 },
  },
  { _id: false },
);

const paymentSchema = new Schema(
  {
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    method: { type: String, default: "" },
    reference: { type: String, default: "" },
    receiptNumber: { type: String, default: "" },
    note: { type: String, default: "" },
    recordedBy: { type: Schema.Types.ObjectId, ref: "User" },
    emailedAt: Date,
  },
  { _id: true, timestamps: false },
);

const invoiceSchema = new Schema(
  {
    number: { type: String, required: true, unique: true },
    client: { type: Schema.Types.ObjectId, ref: "Client", required: true },
    proposal: { type: Schema.Types.ObjectId, ref: "Proposal" },
    lineItems: { type: [lineSchema], default: [] },
    subtotal: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    issueDate: { type: Date, default: Date.now },
    dueDate: Date,
    status: { type: String, enum: INVOICE_STATUSES, default: "draft" },
    payments: { type: [paymentSchema], default: [] },
    notes: { type: String, default: "" },
    publicToken: { type: String, required: true, unique: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

invoiceSchema.index({ status: 1, dueDate: 1 });
invoiceSchema.index({ client: 1 });
invoiceSchema.index({ "payments.receiptNumber": 1 });

export type InvoiceDoc = InferSchemaType<typeof invoiceSchema> & { _id: mongoose.Types.ObjectId };
export const Invoice: Model<InvoiceDoc> =
  mongoose.models.Invoice || mongoose.model("Invoice", invoiceSchema);
