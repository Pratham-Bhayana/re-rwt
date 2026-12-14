import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs";

/** Shared page hero: breadcrumbs, mono eyebrow, the page H1, lead, actions, optional visual. */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  center = false,
  asideFill = false,
  asideAlign = "center",
}: {
  crumbs?: Crumb[];
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  center?: boolean;
  /** Right visual fills the hero half (full height/width of that column). */
  asideFill?: boolean;
  asideAlign?: "center" | "start";
}) {
  const split = Boolean(aside && asideFill);

  if (split) {
    return (
      <section className="relative overflow-hidden bg-[#f7f7f8]">
        <div className="relative grid lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="flex flex-col justify-center px-5 pt-[108px] pb-10 sm:px-8 sm:pt-[116px] md:pb-12 lg:px-12 lg:pt-[124px] xl:pl-16 xl:pr-14">
            <div className="w-full max-w-[36rem]">
              {crumbs ? (
                <div className="lp-rise mb-5">
                  <Breadcrumbs items={crumbs} />
                </div>
              ) : null}
              <p className="lp-rise lp-mono text-[#ff5a3c]" style={{ animationDelay: "60ms" }}>
                {eyebrow}
              </p>
              <h1 className="lp-rise lp-h1 mt-3" style={{ animationDelay: "120ms" }}>
                {title}
              </h1>
              {lead ? (
                <div className="lp-rise lp-body mt-4 max-w-[30rem] text-[#52525b]" style={{ animationDelay: "200ms" }}>
                  {lead}
                </div>
              ) : null}
              {actions ? (
                <div className="lp-rise mt-7 flex flex-wrap items-center gap-2.5" style={{ animationDelay: "280ms" }}>
                  {actions}
                </div>
              ) : null}
            </div>
          </div>

          <div className="lp-rise relative min-h-[460px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-[42%]" style={{ animationDelay: "200ms" }}>
            {aside}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#f7f7f8] pt-[104px] pb-16 md:pt-[128px] md:pb-24">
      <div
        className={`lp-wrap relative grid gap-12 ${aside ? `lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] ${asideAlign === "start" ? "lg:items-start" : "lg:items-center"}` : "items-center"} ${center ? "text-center" : ""}`}
      >
        <div className={`flex flex-col justify-center ${center ? "mx-auto max-w-[760px]" : "max-w-[640px]"}`}>
          {crumbs ? (
            <div className={`lp-rise mb-7 ${center ? "flex justify-center" : ""}`}>
              <Breadcrumbs items={crumbs} />
            </div>
          ) : null}
          <p className="lp-rise lp-mono text-[#ff5a3c]" style={{ animationDelay: "60ms" }}>
            {eyebrow}
          </p>
          <h1 className="lp-rise lp-h1 mt-4" style={{ animationDelay: "120ms" }}>
            {title}
          </h1>
          {lead ? (
            <div className="lp-rise lp-body mt-5 text-[#52525b]" style={{ animationDelay: "200ms" }}>
              {lead}
            </div>
          ) : null}
          {actions ? (
            <div
              className={`lp-rise mt-8 flex flex-wrap items-center gap-2.5 ${center ? "justify-center" : ""}`}
              style={{ animationDelay: "280ms" }}
            >
              {actions}
            </div>
          ) : null}
        </div>
        {aside ? (
          <div className="lp-rise w-full" style={{ animationDelay: "240ms" }}>
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}
