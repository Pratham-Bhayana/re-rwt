"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { formatInr, formatIst } from "@/lib/format";

export default function PublicProposalPage() {
  const { token } = useParams<{ token: string }>();
  const [item, setItem] = useState<{
    number: string;
    title: string;
    status: string;
    total: number;
    discount: number;
    validUntil?: string;
    notes?: string;
    terms?: string;
    lineItems: { description: string; qty: number; rate: number }[];
  } | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch(`/api/public/proposals/${token}`)
      .then((r) => r.json())
      .then((json) => setItem(json.item || null));
  }, [token]);

  if (!item) return <main className="p-8">Loading proposal…</main>;
  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-[#f7f7f7] px-4 py-10">
      <div className="rounded-[24px] bg-white p-6 shadow-[0_0_0_1px_rgba(10,10,20,0.06)]">
        <p className="text-[12px] tracking-[0.14em] text-[#ff5a3c] uppercase">Rise With Tech</p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.04em]">
          {item.number} · {item.title}
        </h1>
        <p className="mt-1 text-[13px] text-[#71717a]">
          Status {item.status}
          {item.validUntil ? ` · valid until ${formatIst(item.validUntil, false)}` : ""}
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
        {item.terms ? <p className="mt-4 text-[13px] text-[#52525b]">{item.terms}</p> : null}
        <div className="mt-6 flex gap-2">
          <a className="lp-btn lp-btn-light" href={`/api/public/proposals/${token}/pdf`}>
            Download PDF
          </a>
          {item.status !== "accepted" ? (
            <button
              className="lp-btn lp-btn-dark"
              onClick={async () => {
                await fetch(`/api/public/proposals/${token}`, { method: "POST" });
                setMsg("Proposal accepted. Thank you.");
              }}
            >
              Accept proposal
            </button>
          ) : null}
        </div>
        {msg ? <p className="mt-3 text-[13px]">{msg}</p> : null}
      </div>
    </main>
  );
}
