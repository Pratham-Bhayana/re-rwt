"use client";

export type GaugeSlice = { label: string; value: number; color: string };

/** Segmented semicircle gauge (capsule bars), as in the reference "Channel performance" card. */
export default function Gauge({ slices, total, caption }: { slices: GaugeSlice[]; total: number; caption: string }) {
  const N = 26;
  const cx = 150;
  const cy = 150;
  const r1 = 84;
  const r2 = 136;
  const sum = slices.reduce((s, x) => s + x.value, 0);

  // Assign each bar to a slice proportionally.
  const colors: string[] = [];
  if (sum > 0) {
    slices.forEach((slice, i) => {
      const share = slice.value / sum;
      const count = i === slices.length - 1 ? N - colors.length : Math.round(share * N);
      for (let k = 0; k < count && colors.length < N; k++) colors.push(slice.color);
    });
  }
  while (colors.length < N) colors.push("#ececee");

  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <svg viewBox="0 0 300 168" className="w-full" role="img" aria-label={`${total} ${caption}`}>
        {colors.map((color, i) => {
          const t = Math.PI - (i / (N - 1)) * Math.PI;
          const x1 = cx + r1 * Math.cos(t);
          const y1 = cy - r1 * Math.sin(t);
          const x2 = cx + r2 * Math.cos(t);
          const y2 = cy - r2 * Math.sin(t);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={9.5}
              strokeLinecap="round"
              style={{ transition: "stroke 400ms ease" }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-x-0 bottom-1 text-center">
        <p className="text-[28px] leading-none font-semibold tracking-[-0.04em] md:text-[30px]">{total.toLocaleString("en-IN")}</p>
        <p className="mt-1.5 text-[12.5px] text-[#52525b]">{caption}</p>
      </div>
    </div>
  );
}
