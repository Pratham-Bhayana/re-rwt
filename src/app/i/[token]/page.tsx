"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { formatInr, formatIst } from "@/lib/format";

export default function PublicInvoicePage() {
  const { token } = useParams<{ token: string }>();
  const [item, setItem] = useState<{
    number: string;
    status: string;
    total: number;
    dueDate?: string;
    notes?: string;
    lineItems: { description: string; qty: number; rate: number }[];
  } | null>(null);

  useEffect(() => {
    fetch(`/api/public/invoices/${token}`)
      .then((r) => r.json())
      .then((json) => setItem(json.item || null));
  }, [token]);

  if (!item) return <main className="p-8">Loading invoice…</main>;
  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-[#f7f7f7] px-4 py-10">
      <div className="rounded-[24px] bg-white p-6 shadow-[0_0_0_1px_rgba(10,10,20,0.06)]">
        <p className="text-[12px] tracking-[0.14em] text-[#ff5a3c] uppercase">Rise With Tech</p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.04em]">{item.number}</h1>
        <p className="mt-1 text-[13px] text-[#71717a]">
          {item.status}
          {item.dueDate ? ` · due ${formatIst(item.dueDate, false)}` : ""}
        </p>
        <ul className="mt-6 space-y-2 text-[14px]">
          {item.lineItems.map((line, i) => (
            <li key={i} className="flex justify-between border-b border-[#f0f0f2] py-2">
              <span>
                {line.description} × {line.qty}
              </span>
              <span>{formatInr(line.qty * line.rate)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[18px] font-semibold">Total {formatInr(item.total)}</p>
        <a className="lp-btn lp-btn-dark mt-6 inline-flex" href={`/api/public/invoices/${token}/pdf`}>
          Download PDF
        </a>
      </div>
    </main>
  );
}
