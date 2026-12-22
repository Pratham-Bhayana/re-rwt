"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, Eye, Mail, Search } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Empty, Input, PageHeader, Skeleton, Toast } from "@/components/admin/ui";
import { formatInr, formatIst } from "@/lib/format";

type Row = {
  invoiceId: string;
  invoiceNumber: string;
  index: number;
  receiptNumber: string;
  amount: number;
  date?: string;
  method: string;
  reference: string;
  client: string;
};

export default function ReceiptsPage() {
  const [q, setQ] = useState("");
  const [data, setData] = useState<{ items: Row[]; total: number } | null>(null);
  const [toast, setToast] = useState("");
  const [sending, setSending] = useState("");

  useEffect(() => {
    const t = window.setTimeout(() => {
      adminFetch<{ items: Row[]; total: number }>(`/api/admin/receipts${q ? `?q=${encodeURIComponent(q)}` : ""}`)
        .then(setData)
        .catch(() => setData({ items: [], total: 0 }));
    }, 250);
    return () => window.clearTimeout(t);
  }, [q]);

  return (
    <div className="space-y-4">
      <PageHeader title="Receipts" subtitle={data ? `${data.items.length} payments · ${formatInr(data.total)} received` : undefined} />
      <Card className="!p-2.5 md:!p-3">
        <div className="relative">
          <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#71717a]" />
          <Input placeholder="Search receipt, invoice, client or UTR" value={q} onChange={(e) => setQ(e.target.value)} className="!mt-0 pl-10" />
        </div>
      </Card>
      {!data ? (
        <Skeleton className="h-64" />
      ) : !data.items.length ? (
        <Empty title="No receipts yet" body="Record a payment on an invoice and its receipt appears here." />
      ) : (
        <div className="overflow-x-auto rounded-[18px] border border-[#ececec] bg-white">
          <table className="min-w-full text-left text-[13px]">
            <thead className="bg-[#fafafa] text-[12px] text-[#71717a]">
              <tr>
                {["Receipt", "Date", "Client", "Invoice", "Mode", "Reference", "Amount", ""].map((h) => (
                  <th key={h} className="p-3 font-medium whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.items.map((r) => (
                <tr key={`${r.invoiceId}-${r.index}`} className="border-t border-[#f1f1f2]">
                  <td className="p-3 font-medium whitespace-nowrap">{r.receiptNumber || "—"}</td>
                  <td className="p-3 whitespace-nowrap">{formatIst(r.date, false)}</td>
                  <td className="p-3">{r.client}</td>
                  <td className="p-3 whitespace-nowrap">
                    <Link href={`/admin/invoices/${r.invoiceId}`} className="hover:text-[#ff6149]">
                      {r.invoiceNumber}
                    </Link>
                  </td>
                  <td className="p-3">{r.method || "—"}</td>
                  <td className="p-3">{r.reference || "—"}</td>
                  <td className="p-3 font-semibold whitespace-nowrap">{formatInr(r.amount)}</td>
                  <td className="p-3">
                    <div className="flex gap-1.5">
                      <Button
                        variant="light"
                        className="h-8 px-2.5"
                        aria-label="Email receipt"
                        disabled={sending === `${r.invoiceId}-${r.index}`}
                        onClick={async () => {
                          setSending(`${r.invoiceId}-${r.index}`);
                          try {
                            const json = await adminFetch<{ to: string; skipped?: boolean }>(`/api/admin/invoices/${r.invoiceId}/receipts/${r.index}/send`, {
                              method: "POST",
                              body: "{}",
                            });
                            setToast(json.skipped ? "Email is not configured (SMTP)" : `Receipt emailed to ${json.to}`);
                          } catch (error) {
                            setToast(error instanceof Error ? error.message : "Could not send");
                          } finally {
                            setSending("");
                          }
                        }}
                      >
                        <Mail size={14} />
                      </Button>
                      <a href={`/api/admin/invoices/${r.invoiceId}/receipts/${r.index}/pdf?view=1`} target="_blank" rel="noreferrer">
                        <Button variant="light" className="h-8 px-2.5" tabIndex={-1} aria-label="Preview">
                          <Eye size={14} />
                        </Button>
                      </a>
                      <a href={`/api/admin/invoices/${r.invoiceId}/receipts/${r.index}/pdf`}>
                        <Button variant="light" className="h-8 px-2.5" tabIndex={-1} aria-label="Download">
                          <Download size={14} />
                        </Button>
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Toast message={toast} />
    </div>
  );
}
