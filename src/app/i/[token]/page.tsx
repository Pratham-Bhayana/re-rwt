import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Download, FileText, MessageCircle } from "lucide-react";
import { DocShell, Label, LineItems, Panel } from "@/components/billing/DocShell";
import { BUSINESS, amountInWords } from "@/lib/business";
import { connectDb } from "@/lib/db";
import { invoiceData } from "@/lib/doc-data";
import { formatIst } from "@/lib/format";
import { Invoice } from "@/models/Invoice";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Invoice | Rise With Tech", robots: { index: false, follow: false } };

const inr = (n: number) => `₹${Math.round(n || 0).toLocaleString("en-IN")}`;

export default async function PublicInvoicePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  await connectDb();
  const inv = await Invoice.findOne({ publicToken: token }).lean();
  if (!inv || inv.status === "cancelled") notFound();
  const d = await invoiceData(String(inv._id));
  if (!d) notFound();

  const due = Math.max(0, d.total - d.paid);
  const paidInFull = due === 0;
  const overdue = inv.status === "overdue";
  const subtotal = d.items.reduce((s, it) => s + it.qty * it.rate, 0);
  const bank = BUSINESS.bank;
  const wa = `https://wa.me/${BUSINESS.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi Rise With Tech, I'd like to pay invoice ${d.number} (${inr(due)}). Please share the payment details.`,
  )}`;

  return (
    <DocShell>
      <Panel className="overflow-hidden !p-0">
        <div className={`px-5 py-6 sm:px-7 sm:py-8 ${paidInFull ? "bg-[#ecfdf3]" : "bg-[#0a0a0a] text-white"}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className={`text-[11px] font-semibold tracking-[0.14em] uppercase ${paidInFull ? "text-[#15803d]" : "text-[#ff6149]"}`}>
              Invoice {d.number}
            </p>
            <span
              className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${
                paidInFull ? "bg-[#15803d] text-white" : overdue ? "bg-[#dc2626] text-white" : "bg-white/10 text-white"
              }`}
            >
              {paidInFull ? "Paid" : overdue ? "Overdue" : inv.status === "partially_paid" ? "Partly paid" : "Payment due"}
            </span>
          </div>
          {paidInFull ? (
            <div className="mt-4 flex items-center gap-3">
              <CheckCircle2 size={34} className="text-[#15803d]" />
              <div>
                <p className="text-[28px] font-semibold tracking-[-0.03em] sm:text-[34px]">{inr(d.total)} paid</p>
                <p className="text-[13px] text-[#3f3f46]">Thank you — this invoice is fully paid.</p>
              </div>
            </div>
          ) : (
            <>
              <p className="mt-4 text-[13px] text-white/60">Amount due</p>
              <p className="text-[38px] leading-tight font-semibold tracking-[-0.04em] sm:text-[46px]">{inr(due)}</p>
              <p className="mt-1 text-[12.5px] text-white/60">
                {amountInWords(due)}
                {d.dueDate ? ` · due by ${formatIst(d.dueDate, false)}` : ""}
              </p>
            </>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={`/api/public/invoices/${token}/pdf`}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-semibold transition ${
                paidInFull ? "bg-[#0a0a0a] text-white hover:bg-[#262626]" : "bg-white text-[#0a0a0a] hover:bg-[#f4f4f5]"
              }`}
            >
              <Download size={16} /> Download invoice PDF
            </a>
            {!paidInFull ? (
              <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#ff6149] px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#f24f36]">
                <MessageCircle size={16} /> Pay / ask on WhatsApp
              </a>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 border-b border-[#f1f1f2] px-5 py-5 sm:grid-cols-3 sm:px-7">
          <div>
            <Label>Billed to</Label>
            <p className="mt-1 text-[14.5px] font-semibold">{d.client.name}</p>
            {d.client.lines.filter(Boolean).map((l, i) => (
              <p key={i} className="text-[12.5px] text-[#71717a]">
                {l}
              </p>
            ))}
          </div>
          <div>
            <Label>Issued</Label>
            <p className="mt-1 text-[14px] font-medium">{formatIst(d.date, false)}</p>
            {d.quotationRef ? <p className="text-[12.5px] text-[#71717a]">Quotation {d.quotationRef}</p> : null}
          </div>
          <div>
            <Label>Due</Label>
            <p className={`mt-1 text-[14px] font-medium ${overdue ? "text-[#dc2626]" : ""}`}>{d.dueDate ? formatIst(d.dueDate, false) : "On receipt"}</p>
          </div>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <Label>Services</Label>
          <LineItems items={d.items} />
          <div className="mt-3 ml-auto max-w-xs space-y-1.5 border-t border-[#f1f1f2] pt-3 text-[13.5px]">
            <div className="flex justify-between text-[#71717a]">
              <span>Subtotal</span>
              <span>{inr(subtotal)}</span>
            </div>
            {d.discount ? (
              <div className="flex justify-between text-[#71717a]">
                <span>Discount</span>
                <span>– {inr(d.discount)}</span>
              </div>
            ) : null}
            <div className="flex justify-between text-[15px] font-semibold">
              <span>Total</span>
              <span>{inr(d.total)}</span>
            </div>
            {d.paid ? (
              <div className="flex justify-between text-[#15803d]">
                <span>Paid</span>
                <span>– {inr(d.paid)}</span>
              </div>
            ) : null}
            <div className="flex justify-between rounded-lg bg-[#fff1ee] px-2 py-1.5 font-semibold text-[#e2452c]">
              <span>Balance due</span>
              <span>{inr(due)}</span>
            </div>
          </div>
        </div>
      </Panel>

      {!paidInFull ? (
        <Panel className="mt-4">
          <Label>How to pay</Label>
          {bank.accountNumber || bank.upi ? (
            <dl className="mt-3 grid gap-3 text-[13.5px] sm:grid-cols-2">
              {[
                ["Account name", bank.accountName || BUSINESS.legalName],
                ["Account number", bank.accountNumber],
                ["IFSC", bank.ifsc],
                ["Bank", bank.bankName],
                ["UPI", bank.upi],
              ]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-[#fafafa] px-3.5 py-2.5">
                    <dt className="text-[11.5px] text-[#71717a]">{k}</dt>
                    <dd className="font-semibold break-all">{v}</dd>
                  </div>
                ))}
            </dl>
          ) : (
            <p className="mt-2 text-[13.5px] text-[#52525b]">Message us on WhatsApp and we will share the payment details right away.</p>
          )}
          <p className="mt-3 text-[12.5px] text-[#71717a]">Please mention invoice {d.number} with your payment. We will email a receipt once it is received.</p>
        </Panel>
      ) : null}

      {inv.payments?.length ? (
        <Panel className="mt-4">
          <Label>Payments received</Label>
          <ul className="mt-2 divide-y divide-[#f1f1f2]">
            {inv.payments.map((p, i) => (
              <li key={i} className="flex flex-wrap items-center gap-3 py-3 text-[13.5px]">
                <span className="grid size-8 place-items-center rounded-full bg-[#ecfdf3] text-[#15803d]">
                  <CheckCircle2 size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{inr(p.amount)}</p>
                  <p className="text-[12px] text-[#71717a]">
                    {formatIst(p.date, false)}
                    {p.method ? ` · ${p.method}` : ""}
                    {p.receiptNumber ? ` · ${p.receiptNumber}` : ""}
                  </p>
                </div>
                <a href={`/api/public/invoices/${token}/receipts/${i}/pdf`} className="inline-flex items-center gap-1.5 rounded-lg border border-[#e4e4e7] px-3 py-1.5 text-[12.5px] font-medium hover:border-[#0a0a0a]">
                  <FileText size={14} /> Receipt
                </a>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}

      {d.notes.length ? (
        <Panel className="mt-4">
          <Label>Notes</Label>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[13px] text-[#52525b]">
            {d.notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ol>
        </Panel>
      ) : null}
    </DocShell>
  );
}
