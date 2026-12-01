"use client";

import { useEffect, useRef, useState } from "react";

/** Sticky horizontal pill nav with scroll-spy (used on the pricing hub). */
export default function PillNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const line = 180;
      let current = items[0]?.id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <div className="sticky top-[76px] z-30 md:top-[84px]">
      <div className="lp-wrap">
        <div
          ref={bar}
          className="flex gap-1 overflow-x-auto rounded-2xl bg-white/80 p-1.5 shadow-[0_0_0_1px_rgba(10,10,20,0.07),0_12px_30px_-18px_rgba(20,10,40,0.3)] backdrop-blur-xl [scrollbar-width:none]"
        >
          {items.map((item) => {
            const on = item.id === active;
            return (
              <a
                key={item.id}
                data-id={item.id}
                href={`#${item.id}`}
                className={`shrink-0 rounded-xl px-3.5 py-2 text-[13px] whitespace-nowrap transition-colors ${on ? "bg-[#0a0a0c] font-medium text-white" : "text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#0a0a0c]"}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
