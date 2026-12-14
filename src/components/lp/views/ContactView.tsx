import { Suspense } from "react";
import Ico from "../Ico";
import { FAQS } from "../data";
import FaqList from "../kit/FaqList";
import Head from "../kit/Head";
import PageHero from "../kit/PageHero";
import ContactForm from "./ContactForm";

const STEPS = [
  { t: "Share your goals", d: "Send the form or email us with what you want to build and by when.", icon: "pen" as const },
  { t: "Discovery call", d: "A free 30-minute call to understand scope, users and priorities.", icon: "search" as const },
  { t: "Scope, timeline and price", d: "You get a clear plan with milestones agreed before any work begins.", icon: "check" as const },
];

export default function ContactView() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
        eyebrow="Contact · Delhi, India"
        title="Contact Rise With Tech"
        lead={
          <p>
            Delhi-based digital technology company serving clients across India. Email{" "}
            <a href="mailto:sale@risewithtech.com" className="font-medium text-[#0a0a0c] underline decoration-[#ffb19c] underline-offset-4">
              sale@risewithtech.com
            </a>{" "}
            or use the form below to book a free consultation (we work in IST).
          </p>
        }
        actions={
          <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { k: "Email", v: "sale@risewithtech.com", href: "mailto:sale@risewithtech.com", icon: "mail" as const },
              { k: "Based in", v: "New Delhi, India", icon: "building" as const },
              { k: "Time zone", v: "IST, clients across India", icon: "web" as const },
              { k: "Consultation", v: "Free 30-minute call", icon: "bolt" as const },
            ].map((c) => {
              const inner = (
                <>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff1ee] text-[#ff5a3c]">
                    <Ico name={c.icon} className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="lp-mono block text-[#a1a1aa]">{c.k}</span>
                    <span className="block text-[13px] font-medium text-[#0a0a0c]">{c.v}</span>
                  </span>
                </>
              );
              return c.href ? (
                <a key={c.k} href={c.href} className="lp-card flex items-center gap-3 p-3.5 transition-transform hover:-translate-y-0.5">{inner}</a>
              ) : (
                <div key={c.k} className="lp-card flex items-center gap-3 p-3.5">{inner}</div>
              );
            })}
          </div>
        }
        asideAlign="start"
        aside={
          <Suspense fallback={<div className="lp-card min-h-[420px] p-6" />}>
            <ContactForm />
          </Suspense>
        }
      />

      <section className="pb-24 md:pb-28" aria-labelledby="next-heading">
        <div className="lp-wrap">
          <Head id="next-heading" eyebrow="What happens next" title="From first message to a clear plan." />
          <ol className="relative mt-12 grid grid-cols-1 gap-3 md:grid-cols-3">
            <span className="absolute top-[26px] right-[16%] left-[16%] hidden h-px bg-[#e4e4e7] md:block" aria-hidden="true" />
            <span data-scrub-x className="absolute top-[26px] right-[16%] left-[16%] hidden h-px origin-left bg-[linear-gradient(90deg,#ff5a3c,#7c5cff)] md:block" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <li key={s.t} data-reveal className="relative text-center">
                <span className="relative z-10 mx-auto flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#0a0a0c] text-white shadow-[0_12px_30px_-12px_rgba(10,10,12,0.6)]">
                  <svg data-draw viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    <Ico.Paths name={s.icon} />
                  </svg>
                </span>
                <p className="lp-mono mt-5 text-[#a1a1aa]">Step {i + 1}</p>
                <h3 className="lp-h3 mt-1">{s.t}</h3>
                <p className="lp-sm mx-auto mt-2 max-w-[280px] text-[#71717a]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-24 md:pb-28" aria-labelledby="faq-heading">
        <div className="lp-wrap grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
          <Head id="faq-heading" eyebrow="FAQ" title="Questions, answered." />
          <FaqList items={FAQS} />
        </div>
      </section>
    </>
  );
}
