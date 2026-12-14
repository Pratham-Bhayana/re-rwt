import Link from "next/link";
import StartProjectButton from "@/components/leads/StartProjectButton";
import Ico from "./Ico";
import { PLANS } from "./data";

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-white py-28 md:py-36" aria-labelledby="pricing-heading">
      <div className="lp-dotgrid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" aria-hidden="true" />
      <div className="lp-wrap relative">
        <div className="mx-auto max-w-[540px] text-center">
          <p className="lp-mono text-[#ff5a3c]">04 — Pricing</p>
          <h2 id="pricing-heading" className="lp-h2 mt-3">
            Clear prices. <span className="text-[#a1a1aa]">No surprises.</span>
          </h2>
          <p className="lp-body mt-4 text-[#71717a]">Starting prices for websites. Apps, AI, ERP and growth have their own plans.</p>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-3">
          {PLANS.map((plan) => {
            const hot = plan.highlighted;
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-[20px] p-6 ${
                  hot
                    ? "beam bg-[#0a0a0c] text-white shadow-[0_40px_80px_-30px_rgba(255,90,60,0.45)]"
                    : "lp-card"
                }`}
              >
                {hot ? <div className="lp-stripes pointer-events-none absolute inset-0 rounded-[20px] opacity-40 [mask-image:linear-gradient(transparent,#000)]" aria-hidden="true" /> : null}
                <div className="relative flex items-center justify-between">
                  <h3 className="lp-h3">{plan.name}</h3>
                  {plan.badge ? <span className="lp-mono rounded-full bg-[#ff5a3c] px-2 py-1 !text-[10px] text-white">{plan.badge}</span> : null}
                </div>
                <p className="relative mt-5 flex items-baseline gap-1.5">
                  <span className="text-[2.1rem] leading-none font-semibold tracking-[-0.05em]">{plan.price}</span>
                  <span className={`text-[12px] ${hot ? "text-white/50" : "text-[#a1a1aa]"}`}>starting</span>
                </p>
                <p className={`lp-sm relative mt-3 ${hot ? "text-white/60" : "text-[#71717a]"}`}>{plan.description}</p>
                <span className={`relative my-5 h-px ${hot ? "bg-white/10" : "bg-[#f0f0f2]"}`} />
                <ul className="relative flex-1 space-y-2.5">
                  {plan.features.slice(0, 6).map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px]">
                      <Ico name="check" className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${hot ? "text-[#ff8a6b]" : "text-[#ff5a3c]"}`} strokeWidth={2.4} />
                      <span className={hot ? "text-white/80" : "text-[#3f3f46]"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <StartProjectButton
                  plan={plan.name}
                  services={["Website"]}
                  className={`lp-btn relative mt-7 w-full ${hot ? "bg-white text-[#0a0a0c] hover:bg-[#f4f4f5]" : "lp-btn-dark"}`}
                >
                  Choose {plan.name.split(" ")[0]}
                  <span className="sr-only"> — {plan.name}</span>
                </StartProjectButton>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center">
          <Link href="/plans" className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0a0a0c]">
            Compare every plan
            <Ico name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
        </p>
      </div>
    </section>
  );
}
