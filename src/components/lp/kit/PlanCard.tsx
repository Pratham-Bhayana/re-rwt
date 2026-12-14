import Link from "next/link";
import type { PricingPlan } from "@/data/plans";
import Ico from "../Ico";

export default function PlanCard({ plan, maxFeatures = 6, headingLevel = "h3" }: { plan: PricingPlan; maxFeatures?: number; headingLevel?: "h2" | "h3" }) {
  const hot = plan.highlighted;
  const H = headingLevel;
  return (
    <article
      data-plan-card
      data-reveal
      className={`relative flex h-full flex-col rounded-[20px] p-6 ${hot ? "beam bg-[#0a0a0c] text-white shadow-[0_40px_80px_-30px_rgba(255,90,60,0.45)]" : "lp-card"}`}
    >
      {hot ? <div className="lp-stripes pointer-events-none absolute inset-0 rounded-[20px] opacity-40 [mask-image:linear-gradient(transparent,#000)]" aria-hidden="true" /> : null}
      <div className="relative flex items-start justify-between gap-3">
        <H className="lp-h3">{plan.name}</H>
        {plan.badge ? <span className="lp-mono shrink-0 rounded-full bg-[#ff5a3c] px-2 py-1 !text-[10px] text-white">{plan.badge}</span> : null}
      </div>
      <p className="relative mt-5 flex items-baseline gap-1.5">
        <span className="text-[1.9rem] leading-none font-semibold tracking-[-0.05em]">{plan.price}</span>
        <span className={`text-[12px] ${hot ? "text-white/50" : "text-[#a1a1aa]"}`}>{plan.period ? plan.period.replace("/", "per ") : "starting"}</span>
      </p>
      <p className={`lp-sm relative mt-3 ${hot ? "text-white/60" : "text-[#71717a]"}`}>{plan.description}</p>
      <span className={`relative my-5 h-px ${hot ? "bg-white/10" : "bg-[#f0f0f2]"}`} />
      <ul className="relative flex-1 space-y-2.5">
        {plan.features.slice(0, maxFeatures).map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[13px]">
            <Ico name="check" className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${hot ? "text-[#ff8a6b]" : "text-[#ff5a3c]"}`} strokeWidth={2.4} />
            <span className={hot ? "text-white/80" : "text-[#3f3f46]"}>{f}</span>
          </li>
        ))}
        {plan.features.length > maxFeatures ? (
          <li className={`pl-6 text-[12px] ${hot ? "text-white/45" : "text-[#a1a1aa]"}`}>+ {plan.features.length - maxFeatures} more</li>
        ) : null}
      </ul>
      <Link href={`/plans/${plan.id}`} className={`lp-btn relative mt-7 w-full ${hot ? "bg-white text-[#0a0a0c] hover:bg-[#f4f4f5]" : "lp-btn-dark"}`}>
        View {plan.name}
      </Link>
    </article>
  );
}
