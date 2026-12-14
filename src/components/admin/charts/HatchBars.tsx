"use client";

const SHADES = [
  { bg: "#27272a", stripe: "rgba(255,255,255,0.14)", text: "#fff" },
  { bg: "#a1a1aa", stripe: "rgba(255,255,255,0.28)", text: "#0a0a0a" },
  { bg: "#e4e4e7", stripe: "rgba(10,10,10,0.07)", text: "#0a0a0a" },
  { bg: "#f1f1f2", stripe: "rgba(10,10,10,0.05)", text: "#0a0a0a" },
];

/** Hatched vertical bars with a dashed grid — reference "Top 3 product" card. */
export default function HatchBars({ rows, height = 210 }: { rows: { label: string; value: number }[]; height?: number }) {
  const top = Math.max(4, ...rows.map((r) => r.value));
  const step = Math.ceil(top / 4);
  const max = step * 4;
  const ticks = [4, 3, 2, 1, 0].map((k) => k * step);

  return (
    <div className="flex gap-3">
      <div className="flex flex-col justify-between pb-7 text-right text-[11.5px] text-[#71717a]" style={{ height }}>
        {ticks.map((t) => (
          <span key={t} className="leading-none">
            {t}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="relative" style={{ height: height - 28 }}>
          {ticks.map((t, i) => (
            <div
              key={t}
              className="absolute inset-x-0 border-t border-dashed border-[#e4e4e7]"
              style={{ top: `${(i / (ticks.length - 1)) * 100}%` }}
            />
          ))}
          <div className="absolute inset-0 flex items-end">
            {rows.map((row, i) => {
              const s = SHADES[i] || SHADES[3];
              return (
                <div
                  key={row.label}
                  className="relative flex-1 rounded-t-[10px] transition-[height] duration-700 ease-out first:rounded-tl-[10px]"
                  style={{
                    height: `${Math.max(6, (row.value / max) * 100)}%`,
                    backgroundColor: s.bg,
                    backgroundImage: `repeating-linear-gradient(135deg, ${s.stripe} 0 1.5px, transparent 1.5px 9px)`,
                    boxShadow: "inset 0 0 0 1px rgba(10,10,10,0.06)",
                  }}
                >
                  <span className="absolute bottom-2 left-2.5 text-[17px] font-semibold tracking-[-0.03em]" style={{ color: s.text }}>
                    {row.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex pt-2.5">
          {rows.map((row) => (
            <span key={row.label} className="flex-1 truncate px-1 text-center text-[12px] text-[#52525b]">
              {row.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
