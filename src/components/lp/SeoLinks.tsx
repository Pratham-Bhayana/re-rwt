import Link from "next/link";
import { allWebsiteVerticalLinks } from "@/data/seo-remaining-websites";

const local = [
  { label: "Web development company in Delhi", href: "/web-development-company-in-delhi" },
  { label: "SEO company in Delhi", href: "/seo-company-in-delhi" },
  { label: "Software development company in Delhi", href: "/software-development-company-in-delhi" },
  { label: "Website development by industry", href: "/services/websites" },
];

export default function SeoLinks() {
  return (
    <section className="bg-white py-16 md:py-20" aria-labelledby="seo-links-heading">
      <div className="lp-wrap">
        <p className="lp-mono text-[#a1a1aa]">Find us for</p>
        <h2 id="seo-links-heading" className="mt-2 max-w-[640px] text-[1.6rem] font-semibold tracking-[-0.03em]">
          Websites, SEO and software for Delhi NCR and India
        </h2>
        <p className="mt-3 max-w-[560px] text-[14.5px] leading-[1.65] text-[#52525b]">
          Rise With Tech is a Delhi-based web development company. Start with the page that matches what you are hiring for.
        </p>
        <ul className="mt-8 grid gap-2 sm:grid-cols-2">
          {local.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-[14px] font-semibold text-[#0a0a0c] hover:text-[#ff5a3c]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[13px] font-bold">Websites by industry</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {allWebsiteVerticalLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-[13.5px] text-[#52525b] hover:text-[#0a0a0c]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
