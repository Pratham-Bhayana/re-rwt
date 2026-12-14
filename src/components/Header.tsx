"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Ico from "@/components/lp/Ico";
import { SERVICES, href as serviceHref } from "@/components/lp/data";
import { pricingCategories } from "@/data/plans";

const plans = pricingCategories.map((c) => ({ label: c.title, href: `/plans#${c.id}` }));

function Caret() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="opacity-60 transition-transform group-hover:rotate-180">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const is = (p: string) => (p === "/" ? pathname === "/" : pathname.startsWith(p));
  const link = (p: string) =>
    `rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
      is(p) ? "bg-[#f4f4f5] text-[#0a0a0c]" : "text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#0a0a0c]"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-[9999] pt-3 md:pt-4" style={{ fontFamily: "var(--font-geist), system-ui, sans-serif" }}>
      <div className="lp-wrap">
        <div
          className={`grid h-14 grid-cols-[1fr_auto] items-center rounded-2xl px-3 transition-all duration-300 lg:grid-cols-[1fr_auto_1fr] md:px-4 ${
            scrolled
              ? "bg-white/90 shadow-[0_0_0_1px_rgba(10,10,20,0.08),0_14px_36px_-18px_rgba(20,10,40,0.28)] backdrop-blur-xl"
              : "bg-white/75 shadow-[0_0_0_1px_rgba(10,10,20,0.06)] backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            className="flex w-fit shrink-0 items-center"
            aria-label="Rise With Tech home"
            onClick={() => {
              setOpen(false);
              if (pathname === "/") window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
            }}
          >
            <Image src="/logo.png" alt="Rise With Tech" width={120} height={40} preload className="h-7 w-auto" />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
            <div className="group relative">
              <Link href="/services" className={`${link("/services")} inline-flex items-center gap-1.5`}>
                Services <Caret />
              </Link>
              <div className="invisible absolute top-full left-1/2 z-10 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="grid w-[min(560px,calc(100vw-2.5rem))] grid-cols-2 gap-1 rounded-2xl bg-white p-2 shadow-[0_0_0_1px_rgba(10,10,20,0.07),0_24px_60px_-20px_rgba(20,10,40,0.3)]">
                  {SERVICES.map((s) => (
                    <Link key={s.id} href={serviceHref(s.id)} className="group/item flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#f4f4f5]">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff1ee] text-[#ff5a3c]">
                        <Ico name={s.icon} className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[13px] font-medium text-[#0a0a0c]">{s.title}</span>
                        <span className="block text-[12px] leading-snug text-[#71717a]">{s.line}</span>
                      </span>
                    </Link>
                  ))}
                  <Link href="/services" className="col-span-2 mt-1 flex items-center justify-between rounded-xl bg-[#0a0a0c] px-4 py-3 text-[13px] font-medium text-white">
                    See every service
                    <Ico name="arrow" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="group relative">
              <Link href="/plans" className={`${link("/plans")} inline-flex items-center gap-1.5`}>
                Pricing <Caret />
              </Link>
              <div className="invisible absolute top-full left-1/2 z-10 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="w-[280px] rounded-2xl bg-white p-2 shadow-[0_0_0_1px_rgba(10,10,20,0.07),0_24px_60px_-20px_rgba(20,10,40,0.3)]">
                  {plans.map((p) => (
                    <Link key={p.href} href={p.href} className="block rounded-lg px-3 py-2 text-[13px] text-[#3f3f46] hover:bg-[#f4f4f5] hover:text-[#0a0a0c]">
                      {p.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/about" className={link("/about")}>
              About
            </Link>
            <Link href="/contact" className={link("/contact")}>
              Contact
            </Link>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <Link href="/contact" className="lp-btn lp-btn-dark !h-9 !px-4 !text-[13px] max-lg:hidden">
              Book a call
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#0a0a0c] hover:bg-black/5 lg:hidden"
            >
              <Ico name={open ? "close" : "menu"} className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {open ? (
          <div id="mobile-nav" className="mt-2 max-h-[calc(100svh-96px)] overflow-y-auto rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(10,10,20,0.07),0_24px_60px_-20px_rgba(20,10,40,0.3)] lg:hidden">
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {[
                ["/", "Home"],
                ["/about", "About"],
                ["/services", "All services"],
                ["/plans", "Pricing"],
                ["/contact", "Contact"],
              ].map(([h, l]) => (
                <Link key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#0a0a0c] hover:bg-[#f4f4f5]">
                  {l}
                </Link>
              ))}
              <p className="lp-mono mt-3 px-3 pb-1 text-[#a1a1aa]">Services</p>
              <div className="grid grid-cols-2 gap-1">
                {SERVICES.map((s) => (
                  <Link key={s.id} href={serviceHref(s.id)} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] text-[#3f3f46] hover:bg-[#f4f4f5]">
                    <Ico name={s.icon} className="h-4 w-4 text-[#ff5a3c]" />
                    {s.title}
                  </Link>
                ))}
              </div>
              <Link href="/contact" onClick={() => setOpen(false)} className="lp-btn lp-btn-dark mt-3 w-full">
                Book a call
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
