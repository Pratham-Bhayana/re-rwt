"use client";

import Link from "next/link";
import { useState } from "react";
import Ico from "./Ico";
import { FAQS } from "./data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="bg-white pb-28 md:pb-36" aria-labelledby="faq-heading">
      <div className="lp-wrap grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-16">
        <div>
          <p className="lp-mono text-[#ff5a3c]">05 — FAQ</p>
          <h2 id="faq-heading" className="lp-h2 mt-3">Questions, answered.</h2>
          <p className="lp-body mt-4 text-[#71717a]">Can&apos;t find what you need? Talk to the team directly.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/contact" className="lp-btn lp-btn-dark">Book a call</Link>
            <a href="mailto:sales@risewithtech.com" className="lp-btn lp-btn-light">Email us</a>
          </div>
        </div>

        <div className="divide-y divide-[#f0f0f2] border-y border-[#f0f0f2]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[14.5px] font-medium tracking-[-0.01em] text-[#0a0a0c]"
                  >
                    {f.q}
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-[#0a0a0c] text-white" : "bg-[#f4f4f5] text-[#52525b]"}`}>
                      <Ico name="plus" className="h-3 w-3" strokeWidth={2.4} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className="lp-acc" data-open={isOpen}>
                  <div>
                    <p className="lp-sm max-w-[600px] pb-5 text-[#71717a]">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
