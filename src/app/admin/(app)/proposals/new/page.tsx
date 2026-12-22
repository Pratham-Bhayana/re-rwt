"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Input, Label, PageHeader, Textarea } from "@/components/admin/ui";
import { DEFAULT_ADVANCE_PERCENT, amountInWords, defaultTerms } from "@/lib/business";
import { formatInr } from "@/lib/format";

type Line = { description: string; details: string; qty: number; rate: number };

const in15Days = () => new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

function Builder() {
  const router = useRouter();
  const params = useSearchParams();
  const lead = params.get("lead") || "";
  const client = params.get("client") || "";
  const [leadName, setLeadName] = useState("");
  const [title, setTitle] = useState("Website proposal");
  const [discount, setDiscount] = useState(0);
  const [advance, setAdvance] = useState(DEFAULT_ADVANCE_PERCENT);
  const [deliveryText, setDeliveryText] = useState("Within 7 working days of receiving the advance and content");
  const [renewalText, setRenewalText] = useState("₹6,000 per year for domain renewal and hosting");
  const [validUntil, setValidUntil] = useState(in15Days());
  const [terms, setTerms] = useState(defaultTerms(DEFAULT_ADVANCE_PERCENT));
  const [termsEdited, setTermsEdited] = useState(false);
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState<Line[]>([
    { description: "Website Design & Development", details: "Custom design, responsive build, testing and launch", qty: 1, rate: 9999 },
    { description: "Domain Registration", details: ".com / .in domain for 1 year", qty: 1, rate: 1499 },
    { description: "Website Hosting", details: "Hosting setup and configuration for 1 year", qty: 1, rate: 0 },
  ]);
  const [packages, setPackages] = useState<{ name: string; rate: number }[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<{ items: { name: string; rate: number }[] }>("/api/admin/packages")
      .then((json) => setPackages(json.items || []))
      .catch(() => undefined);
    if (lead) {
      adminFetch<{ item: { name: string; company?: string } }>(`/api/admin/leads/${lead}`)
        .then((json) => setLeadName(json.item.company || json.item.name))
        .catch(() => undefined);
    }
  }, [lead]);

  const subtotal = lines.reduce((s, l) => s + (l.qty || 0) * (l.rate || 0), 0);
  const total = Math.max(0, subtotal - discount);
  const advanceAmount = Math.round((total * advance) / 100);

  const update = (i: number, patch: Partial<Line>) => setLines(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));

  return (
    <div className="max-w-4xl space-y-4">
      <PageHeader title="New quotation" subtitle={leadName ? `For ${leadName}` : "Branded Rise With Tech quotation with scope, terms and signature block"} />

      <Card className="space-y-3">
        <div className="grid gap-3 md:grid-cols-[1fr_180px]">
          <div>
            <Label>Heading on the quotation</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <Label>Valid until</Label>
            <Input type="date" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
          </div>
        </div>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold">Services & pricing</h2>
          <div className="flex flex-wrap justify-end gap-2">
            {packages.map((p) => (
              <Button
                key={p.name}
                variant="light"
                className="h-8 text-[12px]"
                type="button"
                onClick={() => setLines((cur) => [...cur, { description: p.name, details: "", qty: 1, rate: p.rate }])}
              >
                + {p.name}
              </Button>
            ))}
          </div>
        </div>
        <div className="hidden grid-cols-[1fr_70px_120px_110px_36px] gap-2 px-1 text-[11.5px] font-medium text-[#71717a] md:grid">
          <span>Service and short description</span>
          <span>Qty</span>
          <span>Rate (₹)</span>
          <span className="text-right">Amount</span>
          <span />
        </div>
        {lines.map((line, i) => (
          <div key={i} className="grid gap-2 rounded-xl border border-[#f1f1f2] p-2 md:grid-cols-[1fr_70px_120px_110px_36px] md:items-start md:border-0 md:p-0">
            <div className="space-y-1.5">
              <Input className="!mt-0" placeholder="Service" value={line.description} onChange={(e) => update(i, { description: e.target.value })} />
              <Input className="!mt-0 !py-2 text-[12.5px]" placeholder="Short description (optional)" value={line.details} onChange={(e) => update(i, { details: e.target.value })} />
            </div>
            <Input className="!mt-0" type="number" min={0} value={line.qty} onChange={(e) => update(i, { qty: Number(e.target.value) })} />
            <Input className="!mt-0" type="number" min={0} value={line.rate} onChange={(e) => update(i, { rate: Number(e.target.value) })} />
            <p className="pt-2.5 text-right text-[13px] font-semibold">{line.rate ? formatInr(line.qty * line.rate) : "Included"}</p>
            <Button variant="ghost" className="h-10 px-2 text-[#dc2626]" type="button" onClick={() => setLines(lines.filter((_, idx) => idx !== i))} aria-label="Remove line">
              <Trash2 size={15} />
            </Button>
          </div>
        ))}
        <Button variant="light" type="button" onClick={() => setLines([...lines, { description: "", details: "", qty: 1, rate: 0 }])}>
          <Plus size={15} /> Add line
        </Button>
        <p className="text-[12px] text-[#71717a]">A line with rate 0 shows as “Included”.</p>
      </Card>

      <Card className="grid gap-3 md:grid-cols-3">
        <div>
          <Label>Discount (₹)</Label>
          <Input type="number" min={0} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
        </div>
        <div>
          <Label>Advance to start (%)</Label>
          <Input
            type="number"
            min={0}
            max={100}
            value={advance}
            onChange={(e) => {
              const v = Number(e.target.value);
              setAdvance(v);
              if (!termsEdited) setTerms(defaultTerms(v));
            }}
          />
        </div>
        <div className="rounded-xl bg-[#0a0a0a] p-3 text-white">
          <p className="text-[11px] text-white/60 uppercase">Total (one-time)</p>
          <p className="text-[22px] font-semibold">{formatInr(total)}</p>
          <p className="text-[11.5px] text-white/70">
            Advance {formatInr(advanceAmount)} · Balance {formatInr(total - advanceAmount)}
          </p>
        </div>
        <p className="text-[12px] text-[#71717a] md:col-span-3">{amountInWords(total)}</p>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-[15px] font-semibold">Key details</h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <Label>Delivery</Label>
            <Input value={deliveryText} onChange={(e) => setDeliveryText(e.target.value)} />
          </div>
          <div>
            <Label>Annual renewal</Label>
            <Input value={renewalText} onChange={(e) => setRenewalText(e.target.value)} placeholder="Leave empty if none" />
          </div>
        </div>
        <div>
          <Label>Terms & conditions (one per line)</Label>
          <Textarea
            rows={9}
            value={terms}
            onChange={(e) => {
              setTerms(e.target.value);
              setTermsEdited(true);
            }}
          />
        </div>
        <div>
          <Label>Extra note on the quotation (optional)</Label>
          <Textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>
        <p className="text-[12px] text-[#71717a]">The scope of work section (design, domain & hosting, maintenance, content, SEO, support) is added automatically.</p>
      </Card>

      {error ? <p className="text-[13px] text-[#dc2626]">{error}</p> : null}
      <Button
        disabled={saving || !lines.some((l) => l.description.trim())}
        onClick={async () => {
          setSaving(true);
          setError("");
          try {
            const json = await adminFetch<{ item: { _id: string } }>("/api/admin/proposals", {
              method: "POST",
              body: JSON.stringify({
                title,
                lineItems: lines.filter((l) => l.description.trim()),
                discount,
                terms,
                notes,
                advancePercent: advance,
                deliveryText,
                renewalText,
                validUntil,
                lead: lead || undefined,
                client: client || undefined,
              }),
            });
            router.push(`/admin/proposals/${json.item._id}`);
          } catch (e) {
            setError(e instanceof Error ? e.message : "Could not save");
            setSaving(false);
          }
        }}
      >
        Save quotation
      </Button>
    </div>
  );
}

export default function NewProposalPage() {
  return (
    <Suspense>
      <Builder />
    </Suspense>
  );
}
