import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Download, MessageCircle } from "lucide-react";
import { AcceptQuote } from "@/components/billing/AcceptQuote";
import { DocShell, Label, LineItems, Panel } from "@/components/billing/DocShell";
import { BUSINESS, amountInWords } from "@/lib/business";
import { connectDb } from "@/lib/db";
import { quotationData } from "@/lib/doc-data";
import { formatIst } from "@/lib/format";
import { notifyAdminsAndSales } from "@/lib/notify";
import { Activity } from "@/models/Activity";
import { Proposal } from "@/models/Proposal";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Quotation | Rise With Tech", robots: { index: false, follow: false } };

const inr = (n: number) => `₹${Math.round(n || 0).toLocaleString("en-IN")}`;

export default async function PublicQuotationPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  await connectDb();
  const p = await Proposal.findOne({ publicToken: token }).lean();
  if (!p) notFound();
  if (p.status === "sent") {
    await Proposal.updateOne({ _id: p._id, status: "sent" }, { $set: { status: "viewed", viewedAt: new Date() } });
    await Activity.create({ lead: p.lead, client: p.client, type: "proposal_viewed", body: `Quotation ${p.number} viewed` });
    await notifyAdminsAndSales({ type: "proposal_viewed", title: `Quotation viewed: ${p.number}`, link: `/admin/proposals/${p._id}` });
  }
  const d = await quotationData(String(p._id));
  if (!d) notFound();
  const expired = p.status === "expired" || (d.validUntil ? new Date(d.validUntil) < new Date() && p.status !== "accepted" : false);
  const advance = Math.round((d.total * d.advancePercent) / 100);
  const subtotal = d.items.reduce((s, it) => s + it.qty * it.rate, 0);
  const wa = `https://wa.me/${BUSINESS.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi Rise With Tech, I have a question about quotation ${d.number}.`)}`;

  return (
    <DocShell>
      <Panel className="overflow-hidden !p-0">
        <div className="bg-[#0a0a0a] px-5 py-6 text-white sm:px-7 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#ff6149] uppercase">Quotation {d.number}</p>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11.5px] font-semibold">
              {p.status === "accepted" ? "Accepted" : expired ? "Expired" : d.validUntil ? `Valid until ${formatIst(d.validUntil, false)}` : "Open"}
            </span>
          </div>
          <h1 className="mt-3 text-[26px] font-semibold tracking-[-0.03em] sm:text-[32px]">{d.title}</h1>
          <p className="text-[13.5px] text-white/60">Prepared for {d.client.name}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/[0.07] p-3.5">
              <p className="text-[12px] text-white/60">Total (one-time)</p>
              <p className="text-[24px] font-semibold tracking-[-0.03em]">{inr(d.total)}</p>
            </div>
            <div className="rounded-2xl bg-white/[0.07] p-3.5">
              <p className="text-[12px] text-white/60">Advance to start ({d.advancePercent}%)</p>
              <p className="text-[24px] font-semibold tracking-[-0.03em] text-[#ff6149]">{inr(advance)}</p>
            </div>
            <div className="rounded-2xl bg-white/[0.07] p-3.5">
              <p className="text-[12px] text-white/60">Delivery</p>
              <p className="text-[13.5px] leading-snug font-medium">{d.delivery || "As discussed"}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {!expired ? <AcceptQuote token={token} accepted={p.status === "accepted"} /> : null}
            <a href={`/api/public/proposals/${token}/pdf`} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0a0a0a] transition hover:bg-[#f4f4f5]">
              <Download size={16} /> Download PDF
            </a>
            <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-white/10">
              <MessageCircle size={16} /> Ask a question
            </a>
          </div>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <p className="text-[14px] font-semibold">Dear {d.greetingName},</p>
          <p className="mt-1 text-[13.5px] leading-relaxed text-[#52525b]">
            {d.intro ||
              `Thank you for considering ${BUSINESS.legalName} for your website and digital services. We are pleased to submit our quotation for your requirements, as discussed.`}
          </p>
          <div className="mt-5">
            <Label>Services & pricing</Label>
            <LineItems items={d.items} />
          </div>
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
            <div className="flex justify-between rounded-lg bg-[#0a0a0a] px-2 py-1.5 font-semibold text-white">
              <span>Total</span>
              <span>{inr(d.total)}</span>
            </div>
            <p className="text-right text-[11.5px] text-[#a1a1aa]">{amountInWords(d.total)}</p>
          </div>
        </div>
      </Panel>

      <Panel className="mt-4">
        <Label>Key details</Label>
        <dl className="mt-2 divide-y divide-[#f1f1f2] text-[13.5px]">
          {[
            ["Delivery", d.delivery],
            ["Annual renewal", d.renewal],
            ["Payment terms", `${d.advancePercent}% advance to start, ${100 - d.advancePercent}% on completion before delivery`],
            ["Taxes", BUSINESS.gstNote],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k} className="grid gap-1 py-2.5 sm:grid-cols-[160px_1fr]">
                <dt className="text-[#71717a]">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
        </dl>
      </Panel>

      <Panel className="mt-4">
        <details>
          <summary className="cursor-pointer text-[14px] font-semibold">What’s included (scope of work)</summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {d.scope.map((s, i) => (
              <div key={i}>
                <p className="text-[13.5px] font-semibold">
                  <span className="mr-1.5 text-[#ff6149]">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </p>
                <ul className="mt-1 space-y-0.5 text-[12.5px] text-[#52525b]">
                  {s.points.map((pt, j) => (
                    <li key={j}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </Panel>

      <Panel className="mt-4">
        <details>
          <summary className="cursor-pointer text-[14px] font-semibold">Terms & conditions</summary>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[12.5px] leading-relaxed text-[#52525b]">
            {d.terms.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </details>
      </Panel>
    </DocShell>
  );
}
