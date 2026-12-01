"use client";

import { useState } from "react";
import Ico from "../Ico";

/** Accordion; every answer stays in the server-rendered HTML. */
export default function FaqList({ items, idPrefix = "faq" }: { items: { q: string; a: string }[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[#f0f0f2] border-y border-[#f0f0f2]">
      {items.map((f, i) => {
        const isOpen = open === i;
        const id = `${idPrefix}-${i}`;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-[14.5px] font-medium tracking-[-0.01em] text-[#0a0a0c]"
              >
                {f.q}
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-[#0a0a0c] text-white" : "bg-[#f4f4f5] text-[#52525b]"}`}>
                  <Ico name="plus" className="h-3 w-3" strokeWidth={2.4} />
                </span>
              </button>
            </h3>
            <div id={id} className="lp-acc" data-open={isOpen}>
              <div>
                <p className="lp-sm max-w-[640px] pb-5 text-[#71717a]">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
