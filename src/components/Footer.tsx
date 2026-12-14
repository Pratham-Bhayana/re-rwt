import Image from "next/image";
import Link from "next/link";
import Ico from "@/components/lp/Ico";
import { SERVICES, href } from "@/components/lp/data";
import { pricingCategories } from "@/data/plans";

const company = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/plans" },
  { label: "Contact", href: "/contact" },
  { label: "Web development in Delhi", href: "/web-development-company-in-delhi" },
  { label: "SEO company in Delhi", href: "/seo-company-in-delhi" },
  { label: "Industry websites", href: "/services/websites" },
];

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="lp-mono text-white/35">{title}</p>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-[13px] text-white/60 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#07070a] pt-20 text-white" style={{ fontFamily: "var(--font-geist), system-ui, sans-serif" }}>
      <div className="lp-dotgrid-dark pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(#000,transparent_70%)]" aria-hidden="true" />
      <div className="lp-wrap relative">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" aria-label="Rise With Tech home">
              <Image src="/white-logo.png" alt="Rise With Tech" width={130} height={42} className="h-8 w-auto" />
            </Link>
            <p className="mt-5 max-w-[300px] text-[13px] leading-relaxed text-white/55">
              Delhi-based web, software, AI, ERP and digital marketing company serving businesses across India.
            </p>
            <a href="mailto:sales@risewithtech.com" className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-white">
              sales@risewithtech.com
              <Ico name="arrowUpRight" className="h-3.5 w-3.5 text-[#ff8a6b]" strokeWidth={2} />
            </a>
          </div>
          <Col title="Services" links={SERVICES.slice(0, 6).map((s) => ({ label: s.title, href: href(s.id) }))} />
          <Col title="Pricing" links={pricingCategories.slice(0, 6).map((c) => ({ label: c.title.split(" & ")[0].split(",")[0], href: `/plans#${c.id}` }))} />
          <Col title="Company" links={company} />
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/[0.08] pt-6 text-[12px] text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Rise With Tech · New Delhi, India</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
            Working with teams across India · IST
          </p>
        </div>
      </div>
      <p className="lp-wordmark mt-12 text-center" aria-hidden="true">RISE WITH TECH</p>
    </footer>
  );
}
