import Image from "next/image";
import type { ReactNode } from "react";
import { BUSINESS } from "@/lib/business";

/** Branded frame for the pages clients open from invoice / quotation emails. */
export function DocShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#f4f4f5] px-4 py-6 text-[#0a0a0a] sm:py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-5 flex items-center justify-between">
          <a href="https://risewithtech.com" target="_blank" rel="noreferrer" aria-label="Rise With Tech">
            <Image src="/brand/rwt-logo-dark.png" alt="Rise With Tech" width={132} height={35} priority />
          </a>
          <a
            href={`https://wa.me/${BUSINESS.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#e4e4e7] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#3f3f46] transition hover:border-[#0a0a0a]"
          >
            Need help? WhatsApp us
          </a>
        </header>
        {children}
        <footer className="mt-8 border-t border-[#e4e4e7] pt-5 text-center text-[11.5px] leading-relaxed text-[#71717a]">
          <p className="font-semibold text-[#3f3f46]">{BUSINESS.legalName}</p>
          <p>
            {BUSINESS.address} · CIN {BUSINESS.cin}
          </p>
          <p>
            {BUSINESS.phone} · {BUSINESS.email} · {BUSINESS.website}
          </p>
        </footer>
      </div>
    </main>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-[22px] border border-[#ececec] bg-white p-5 shadow-[0_1px_2px_rgba(10,10,10,0.04)] sm:p-7 ${className}`}>{children}</section>;
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-semibold tracking-[0.12em] text-[#71717a] uppercase">{children}</p>;
}

export function LineItems({ items }: { items: { description: string; details?: string; qty: number; rate: number }[] }) {
  const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
  return (
    <div className="mt-3 divide-y divide-[#f1f1f2]">
      {items.map((it, i) => {
        const amount = (it.qty || 0) * (it.rate || 0);
        return (
          <div key={i} className="flex items-start gap-3 py-3.5">
            <span className="mt-0.5 w-6 shrink-0 text-[12px] font-semibold text-[#a1a1aa]">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0 flex-1">
              <p className="text-[14.5px] font-semibold">{it.description}</p>
              {it.details ? <p className="text-[12.5px] text-[#71717a]">{it.details}</p> : null}
              <p className="mt-0.5 text-[12px] text-[#a1a1aa]">
                {it.qty} × {it.rate ? inr(it.rate) : "Included"}
              </p>
            </div>
            <p className="shrink-0 text-[14.5px] font-semibold">{amount ? inr(amount) : "Included"}</p>
          </div>
        );
      })}
    </div>
  );
}
