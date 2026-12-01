import Link from "next/link";
import { websiteTypes } from "@/data/website-types";
import Ico from "../Ico";
import DemoPreviewCard from "./DemoPreviewCard";

const tones = ["light", "dark", "soft"] as const;

/** Hub grid of website verticals with live product-demo previews. */
export default function ServiceWebsiteTypes() {
  return (
    <section id="website-types" className="scroll-mt-28 border-t border-[#f0f0f2] pt-10" aria-labelledby="website-types-heading">
      <p data-reveal className="lp-mono text-[#a1a1aa]">Website types</p>
      <h2 data-reveal id="website-types-heading" className="mt-2 text-[1.375rem] leading-[1.2] font-semibold tracking-[-0.03em]">
        Websites we build by industry
      </h2>
      <p data-reveal className="lp-sm mt-3 max-w-[540px] text-[#71717a]">
        From SaaS and education to travel, healthcare and e-commerce — pick a vertical and we design a site that matches how your buyers search and decide.
      </p>

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {websiteTypes.map((w, i) => (
          <li key={w.slug} data-reveal className="group">
            <DemoPreviewCard
              label={w.name}
              title={w.title}
              tone={tones[i % 3]}
              delay={(i % 6) * 0.45}
            />

            <div className="mt-4 px-0.5">
              <h3 className="text-[1.05rem] leading-snug font-semibold tracking-[-0.025em] text-[#0a0a0c]">
                {w.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#52525b]">{w.pitch}</p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {w.keywords.map((k) => (
                  <li key={k} className="rounded-full bg-[#f7f7f8] px-2.5 py-1 text-[11px] font-medium text-[#52525b] ring-1 ring-black/[0.04]">
                    {k}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={
                    w.slug === "saas"
                      ? "/services/websites/saas"
                      : w.slug === "education"
                        ? "/services/websites/education"
                        : w.slug === "startup"
                          ? "/services/websites/startup"
                          : w.slug === "travel"
                            ? "/services/websites/travel"
                            : w.slug === "ecommerce"
                              ? "/services/websites/ecommerce"
                              : w.slug === "healthcare"
                                ? "/services/websites/healthcare"
                                : `/contact?topic=${encodeURIComponent(w.title)}`
                  }
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#ff5a3c] transition-colors hover:text-[#0a0a0c]"
                >
                  {w.cta}
                  <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
                <span className="lp-mono text-[10px] text-[#c4c4cc]">/{w.slug}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
