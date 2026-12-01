import Ico, { type IcoName } from "../Ico";

/** Full-bleed hero visual for a service detail page. */
export default function ServiceVisual({
  icon,
  label,
  chips,
  steps,
}: {
  icon: IcoName;
  label: string;
  chips: string[];
  steps: string[];
}) {
  const pos = ["left-[7%] top-[14%]", "right-[6%] top-[20%]", "left-[6%] bottom-[28%]", "right-[7%] bottom-[24%]"];

  return (
    <div
      className="relative h-full min-h-[420px] w-full overflow-hidden bg-[#0a0a0c] text-white lg:min-h-full"
      role="img"
      aria-label={`${label}: ${chips.join(", ")}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#141418_0%,#0a0a0c_42%,#1a0f12_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_115%,rgba(255,90,60,0.42),transparent_58%),radial-gradient(ellipse_55%_45%_at_85%_8%,rgba(124,92,255,0.28),transparent_55%),radial-gradient(ellipse_40%_35%_at_15%_20%,rgba(255,138,107,0.16),transparent_50%)]" />
      <div className="lp-stripes absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_70%_at_50%_100%,#000,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[linear-gradient(to_bottom,rgba(10,10,12,0.35),transparent)]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-[linear-gradient(to_right,rgba(10,10,12,0.45),transparent)]" />

      <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="relative flex h-[108px] w-[108px] items-center justify-center rounded-[28px] bg-[linear-gradient(140deg,#ff5a3c,#ff8a6b_45%,#7c5cff)] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] md:h-[120px] md:w-[120px]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-12 w-12 md:h-14 md:w-14"
            aria-hidden="true"
          >
            <Ico.Paths name={icon} />
          </svg>
        </span>
      </div>

      {chips.slice(0, 4).map((c, i) => (
        <span
          key={c}
          className={`absolute ${pos[i]} hidden max-w-[42%] items-center gap-2 rounded-xl bg-white/[0.08] px-3.5 py-2.5 text-[12px] leading-tight text-white/85 backdrop-blur sm:flex`}
          aria-hidden="true"
        >
          <Ico name="check" className="h-3.5 w-3.5 shrink-0 text-[#4ade80]" strokeWidth={2.4} />
          <span className="truncate">{c}</span>
        </span>
      ))}

      <div
        className="absolute inset-x-5 bottom-5 flex items-center gap-1.5 rounded-2xl bg-white/[0.05] px-4 py-3 md:inset-x-6 md:bottom-6"
        aria-hidden="true"
      >
        {steps.slice(0, 5).map((s, i) => (
          <span key={s} className="flex min-w-0 flex-1 items-center gap-1.5">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${i < 2 ? "bg-[#ff5a3c]" : "bg-white/25"}`} />
            <span className={`truncate text-[11px] ${i < 2 ? "text-white/80" : "text-white/40"}`}>{s}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
