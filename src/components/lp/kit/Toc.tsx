"use client";

import { useEffect, useState } from "react";

/** Sticky "on this page" nav with scroll-spy and a reading progress rail. */
export default function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
      const first = document.getElementById(items[0]?.id);
      const last = document.getElementById(items[items.length - 1]?.id);
      if (first && last) {
        const start = first.getBoundingClientRect().top + window.scrollY - line;
        const end = last.getBoundingClientRect().bottom + window.scrollY - line;
        setProgress(Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))));
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-[96px]">
      <p className="lp-mono text-[#a1a1aa]">On this page</p>
      <div className="relative mt-4">
        <span className="absolute top-0 bottom-0 left-0 w-px bg-[#e4e4e7]" aria-hidden="true" />
        <span
          className="absolute top-0 left-0 w-px origin-top bg-[linear-gradient(#ff5a3c,#7c5cff)] transition-transform duration-150"
          style={{ height: "100%", transform: `scaleY(${progress})` }}
          aria-hidden="true"
        />
        <ul className="space-y-0.5">
          {items.map((item) => {
            const on = item.id === active;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`block py-1.5 pl-4 text-[13px] leading-snug transition-colors ${on ? "font-medium text-[#0a0a0c]" : "text-[#71717a] hover:text-[#0a0a0c]"}`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
