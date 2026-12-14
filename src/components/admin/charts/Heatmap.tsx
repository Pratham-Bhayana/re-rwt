"use client";

import { User } from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SLOTS = ["00–06", "06–12", "12–18", "18–24"];
const SHADES = ["#f7f7f8", "#e4e4e7", "#c4c4c8", "#8e8e93", "#3f3f46", "#0a0a0a"];

/** Visitors by weekday × time-of-day, reference "Total visitor" grid. */
export default function Heatmap({ cells }: { cells: { dow: number; slot: number; count: number }[] }) {
  const map = new Map(cells.map((c) => [`${c.dow}-${c.slot}`, c.count]));
  const max = Math.max(0, ...cells.map((c) => c.count));
  const peak = cells.find((c) => c.count === max && max > 0);

  return (
    <div className="grid grid-cols-[46px_repeat(7,minmax(0,1fr))] items-center gap-1 sm:grid-cols-[54px_repeat(7,minmax(0,1fr))]">
      <span />
      {DAYS.map((d) => (
        <span key={d} className="pb-1 text-center text-[11.5px] text-[#52525b]">
          {d}
        </span>
      ))}
      {SLOTS.map((slot, s) => (
        <div key={slot} className="contents">
          <span className="text-[11px] whitespace-nowrap text-[#52525b]">{slot}</span>
          {DAYS.map((_, d) => {
            const count = map.get(`${d + 1}-${s}`) || 0;
            const level = max ? Math.min(5, Math.ceil((count / max) * 5)) : 0;
            const isPeak = peak && peak.dow === d + 1 && peak.slot === s;
            return (
              <div
                key={d}
                title={`${DAYS[d]} ${slot}: ${count} visitors`}
                className="relative h-7 rounded-[6px] border border-[#ececec]"
                style={{ background: SHADES[level] }}
              >
                {isPeak ? (
                  <span className="absolute inset-0 flex items-center justify-center gap-0.5 text-[10.5px] font-semibold text-white">
                    <User size={10} strokeWidth={2.5} />
                    {count}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
