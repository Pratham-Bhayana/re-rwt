"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Download, FileText, Plus, ReceiptIndianRupee, Search, Wallet } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { Badge, Button, Card, Empty, Input, PageHeader, Skeleton } from "@/components/admin/ui";
import { formatInr, formatIst } from "@/lib/format";

type Invoice = {
  _id: string;
  number: string;
  status: string;
  total: number;
  issueDate?: string;
  createdAt?: string;
  dueDate?: string;
  client?: { name?: string; company?: string } | null;
  payments?: { amount: number }[];
};
type Data = { items: Invoice[]; total: number; totals: { billed: number; received: number; outstanding: number } };

const FILTERS = [
  { value: "", label: "All" },
  { value: "sent", label: "Unpaid" },
  { value: "partially_paid", label: "Part paid" },
  { value: "overdue", label: "Overdue" },
  { value: "paid", label: "Paid" },
  { value: "draft", label: "Draft" },
];

const TONE: Record<string, "neutral" | "good" | "warn" | "bad" | "dark" | "accent"> = {
  paid: "good",
  partially_paid: "warn",
  overdue: "bad",
  sent: "accent",
  draft: "neutral",
  cancelled: "neutral",
};

const paidOf = (i: Invoice) => (i.payments || []).reduce((s, p) => s + (p.amount || 0), 0);
const clientOf = (i: Invoice) => i.client?.company || i.client?.name || "—";

export default function InvoicesPage() {
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const p = new URLSearchParams({ limit: "100" });
    if (status) p.set("status", status);
    adminFetch<Data>(`/api/admin/invoices?${p}`)
      .then(setData)
      .catch(() => setData({ items: [], total: 0, totals: { billed: 0, received: 0, outstanding: 0 } }));
  }, [status]);

  const items = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!data) return [];
    return term ? data.items.filter((i) => `${i.number} ${clientOf(i)}`.toLowerCase().includes(term)) : data.items;
  }, [data, q]);

  const t = data?.totals;
  const collected = t && t.billed ? Math.round((t.received / t.billed) * 100) : 0;

  return (
    <div className="space-y-4">
      <PageHeader
        title="Invoices"
        subtitle={data ? `${data.total} invoice${data.total === 1 ? "" : "s"}` : undefined}
        actions={
          <>
            <Link href="/admin/receipts">
              <Button variant="light" tabIndex={-1}>
                <ReceiptIndianRupee size={15} /> Receipts
              </Button>
            </Link>
            <Link href="/admin/invoices/new">
              <Button tabIndex={-1}>
                <Plus size={16} /> New invoice
              </Button>
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="relative overflow-hidden">
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#71717a]">
            <FileText size={14} /> Billed
          </div>
          <p className="mt-2 text-[26px] font-semibold tracking-[-0.03em]">{t ? formatInr(t.billed) : "—"}</p>
          <p className="text-[12px] text-[#a1a1aa]">All invoices except cancelled</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#71717a]">
            <Wallet size={14} /> Received
          </div>
          <p className="mt-2 text-[26px] font-semibold tracking-[-0.03em] text-[#15803d]">{t ? formatInr(t.received) : "—"}</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f1f1f2]">
            <div className="h-full rounded-full bg-[#15803d] transition-all" style={{ width: `${collected}%` }} />
          </div>
          <p className="mt-1 text-[12px] text-[#a1a1aa]">{collected}% collected</p>
        </Card>
        <Card className="!border-[#0a0a0a] !bg-[#0a0a0a] !text-white">
          <div className="flex items-center gap-2 text-[12px] font-medium text-white/60">
            <ReceiptIndianRupee size={14} /> Outstanding
          </div>
          <p className="mt-2 text-[26px] font-semibold tracking-[-0.03em] text-[#ff6149]">{t ? formatInr(t.outstanding) : "—"}</p>
          <p className="text-[12px] text-white/50">Still to be collected</p>
        </Card>
      </div>

      <Card className="flex flex-col gap-2 !p-2.5 md:flex-row md:items-center md:!p-3">
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setStatus(f.value)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition ${
                status === f.value ? "border-[#0a0a0a] bg-[#0a0a0a] text-white" : "border-[#e7e7e9] bg-white text-[#3f3f46] hover:border-[#d4d4d8]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative md:ml-auto md:w-72">
          <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#71717a]" />
          <Input placeholder="Search invoice or client" value={q} onChange={(e) => setQ(e.target.value)} className="!mt-0 pl-10" />
        </div>
      </Card>

      {!data ? (
        <Skeleton className="h-64" />
      ) : !items.length ? (
        <Empty title="No invoices here" body="Open a quotation and click “Create invoice”, or create one with New invoice." />
      ) : (
        <>
          <ul className="space-y-2.5 md:hidden">
            {items.map((i) => {
              const paid = paidOf(i);
              return (
                <li key={i._id}>
                  <Link href={`/admin/invoices/${i._id}`} className="block rounded-[18px] border border-[#ececec] bg-white p-4 active:scale-[0.99]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-semibold">{clientOf(i)}</p>
                        <p className="text-[12px] text-[#71717a]">{i.number}</p>
                      </div>
                      <Badge tone={TONE[i.status] || "neutral"}>{i.status.replace(/_/g, " ")}</Badge>
                    </div>
                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        <p className="text-[18px] font-semibold">{formatInr(i.total)}</p>
                        <p className="text-[12px] text-[#71717a]">Balance {formatInr(Math.max(0, i.total - paid))}</p>
                      </div>
                      <p className="text-[12px] text-[#a1a1aa]">{i.dueDate ? `Due ${formatIst(i.dueDate, false)}` : formatIst(i.issueDate || i.createdAt, false)}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="hidden overflow-x-auto rounded-[18px] border border-[#ececec] bg-white md:block">
            <table className="min-w-full text-left text-[13px]">
              <thead className="bg-[#fafafa] text-[12px] text-[#71717a]">
                <tr>
                  {["Invoice", "Client", "Issued", "Due", "Total", "Received", "Balance", "Status", ""].map((h) => (
                    <th key={h} className={`p-3 font-medium whitespace-nowrap ${["Total", "Received", "Balance"].includes(h) ? "text-right" : ""}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((i) => {
                  const paid = paidOf(i);
                  const balance = Math.max(0, i.total - paid);
                  return (
                    <tr key={i._id} className="group border-t border-[#f1f1f2] transition hover:bg-[#fcfcfc]">
                      <td className="p-3 font-semibold whitespace-nowrap">
                        <Link href={`/admin/invoices/${i._id}`} className="hover:text-[#ff6149]">
                          {i.number}
                        </Link>
                      </td>
                      <td className="max-w-[220px] truncate p-3">{clientOf(i)}</td>
                      <td className="p-3 whitespace-nowrap text-[#52525b]">{formatIst(i.issueDate || i.createdAt, false)}</td>
                      <td className={`p-3 whitespace-nowrap ${i.status === "overdue" ? "font-medium text-[#dc2626]" : "text-[#52525b]"}`}>
                        {i.dueDate ? formatIst(i.dueDate, false) : "—"}
                      </td>
                      <td className="p-3 text-right font-semibold whitespace-nowrap">{formatInr(i.total)}</td>
                      <td className="p-3 text-right whitespace-nowrap text-[#15803d]">{paid ? formatInr(paid) : "—"}</td>
                      <td className={`p-3 text-right whitespace-nowrap ${balance ? "font-medium text-[#ff6149]" : "text-[#a1a1aa]"}`}>{balance ? formatInr(balance) : "—"}</td>
                      <td className="p-3">
                        <Badge tone={TONE[i.status] || "neutral"}>{i.status.replace(/_/g, " ")}</Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex justify-end gap-1.5">
                          <a href={`/api/admin/invoices/${i._id}/pdf`} aria-label="Download PDF">
                            <Button variant="ghost" className="h-8 px-2" tabIndex={-1}>
                              <Download size={15} />
                            </Button>
                          </a>
                          <Link href={`/admin/invoices/${i._id}`} aria-label="Open">
                            <Button variant="ghost" className="h-8 px-2" tabIndex={-1}>
                              <ArrowUpRight size={15} />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
