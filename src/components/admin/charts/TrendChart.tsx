"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type TrendPoint = { label: string; current: number; previous: number };

function smooth(points: [number, number][], floor = Infinity) {
  if (points.length < 2) return points.length ? `M${points[0][0]},${points[0][1]}` : "";
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = Math.min(floor, p1[1] + (p2[1] - p0[1]) / 6);
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = Math.min(floor, p2[1] - (p3[1] - p1[1]) / 6);
    d += ` C${c1x},${c1y} ${c2x},${c2y} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/** Line chart: this period (accent line) vs previous period (soft grey area), hover/touch tooltip. */
export default function TrendChart({ data, height = 250 }: { data: TrendPoint[]; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(300);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(260, entry.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const pad = { l: 34, r: 12, t: 16, b: 30 };
  const w = width - pad.l - pad.r;
  const h = height - pad.t - pad.b;

  const { max, ticks, cur, prev, xs } = useMemo(() => {
    const top = Math.max(4, ...data.map((d) => Math.max(d.current, d.previous)));
    const step = Math.ceil(top / 4);
    const mx = step * 4;
    const xsArr = data.map((_, i) => pad.l + (data.length <= 1 ? w / 2 : (i / (data.length - 1)) * w));
    const y = (v: number) => pad.t + h - (v / mx) * h;
    return {
      max: mx,
      ticks: [0, 1, 2, 3, 4].map((k) => k * step),
      xs: xsArr,
      cur: data.map((d, i) => [xsArr[i], y(d.current)] as [number, number]),
      prev: data.map((d, i) => [xsArr[i], y(d.previous)] as [number, number]),
    };
  }, [data, w, h, pad.l, pad.t]);

  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(3, Math.floor(w / 70))));
  const base = pad.t + h;
  const prevPath = smooth(prev, base);
  const prevArea = prev.length ? `${prevPath} L${prev[prev.length - 1][0]},${pad.t + h} L${prev[0][0]},${pad.t + h} Z` : "";
  const slot = data.length > 1 ? w / (data.length - 1) : w;

  function onMove(e: React.PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    let best = 0;
    xs.forEach((px, i) => {
      if (Math.abs(px - x) < Math.abs(xs[best] - x)) best = i;
    });
    setHover(best);
  }

  const hp = hover !== null ? data[hover] : null;
  const tipLeft = hover !== null ? Math.min(Math.max(xs[hover] + 14, 8), width - 190) : 0;
  const flip = hover !== null && xs[hover] + 200 > width;

  return (
    <div ref={ref} className="relative w-full min-w-0 select-none">
      <svg
        width={width}
        height={height}
        className="block touch-pan-y"
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="rwt-col" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6149" stopOpacity="0" />
            <stop offset="100%" stopColor="#ff6149" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="rwt-prev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a1a1aa" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#a1a1aa" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {ticks.map((t) => {
          const y = pad.t + h - (t / max) * h;
          return (
            <g key={t}>
              <line x1={pad.l} x2={pad.l + w} y1={y} y2={y} stroke="#f0f0f1" />
              <text x={pad.l - 10} y={y + 4} textAnchor="end" fontSize="11.5" fill="#71717a">
                {t}
              </text>
            </g>
          );
        })}

        {data.map((d, i) =>
          i % labelEvery === 0 || (i === data.length - 1 && i % labelEvery >= labelEvery / 2) ? (
            <g key={d.label + i}>
              <line x1={xs[i]} x2={xs[i]} y1={pad.t} y2={pad.t + h} stroke="#e4e4e7" strokeDasharray="3 5" />
              <text x={xs[i]} y={height - 8} textAnchor="middle" fontSize="11.5" fill="#52525b">
                {d.label}
              </text>
            </g>
          ) : null,
        )}

        {hover !== null ? (
          <rect
            x={xs[hover] - Math.min(18, Math.max(8, slot * 0.35))}
            y={pad.t}
            width={Math.min(36, Math.max(16, slot * 0.7))}
            height={h}
            rx={8}
            fill="url(#rwt-col)"
          />
        ) : null}

        <path d={prevArea} fill="url(#rwt-prev)" />
        <path d={prevPath} fill="none" stroke="#c4c4c8" strokeWidth={1.6} />
        <path d={smooth(cur, base)} fill="none" stroke="#ff6149" strokeWidth={2.2} strokeLinejoin="round" />

        {data.length <= 16
          ? cur.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.2} fill="#fff" stroke="#ff6149" strokeWidth={1.6} />)
          : null}
        {hover !== null ? (
          <>
            <circle cx={prev[hover][0]} cy={prev[hover][1]} r={3.6} fill="#fff" stroke="#a1a1aa" strokeWidth={1.6} />
            <circle cx={cur[hover][0]} cy={cur[hover][1]} r={4.5} fill="#ff6149" stroke="#fff" strokeWidth={2} />
          </>
        ) : null}
      </svg>

      {hp ? (
        <div
          className="pointer-events-none absolute top-3 z-10 w-[178px] rounded-xl bg-[#18181b] px-3.5 py-3 text-white shadow-xl"
          style={{ left: flip ? Math.max(8, xs[hover!] - 192) : tipLeft }}
        >
          <p className="text-[12.5px] font-medium">{hp.label}</p>
          <div className="mt-2 space-y-1.5 text-[12px]">
            <p className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[#a1a1aa]">
                <span className="size-1.5 rounded-full bg-[#d4d4d8]" /> Previous
              </span>
              <span className="font-semibold">{hp.previous}</span>
            </p>
            <p className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[#a1a1aa]">
                <span className="size-1.5 rounded-full bg-[#ff6149]" /> This period
              </span>
              <span className="font-semibold">{hp.current}</span>
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
