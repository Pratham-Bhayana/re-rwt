import { financialYearLabel } from "@/lib/format";
import { nextCounter } from "@/models/Counter";

export async function nextProposalNumber() {
  const n = await nextCounter("proposal");
  return `RWT-P-${String(n).padStart(4, "0")}`;
}

export async function nextInvoiceNumber() {
  const fy = financialYearLabel();
  const n = await nextCounter(`invoice-${fy}`);
  return `RWT/${fy}/${String(n).padStart(3, "0")}`;
}
