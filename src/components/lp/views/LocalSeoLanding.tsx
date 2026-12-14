import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

type Block = { heading: string; paragraphs: string[] };
type Faq = { q: string; a: string };

export default function LocalSeoLanding({
  crumb,
  h1,
  lead,
  path,
  imageAlt,
  blocks,
  faqs,
  related,
}: {
  crumb: string;
  h1: string;
  lead: string;
  path: string;
  imageAlt: string;
  blocks: Block[];
  faqs: Faq[];
  related: { label: string; href: string }[];
}) {
  return (
    <section className="px-5 pt-[112px] pb-8 md:px-8 md:pt-[128px]">
      <div className="mx-auto max-w-[860px]">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: crumb, href: path },
          ]}
        />
        <h1 className="mt-6 text-[clamp(2rem,5vw,3.15rem)] leading-[1.08] font-semibold tracking-[-0.045em]">{h1}</h1>
        <p className="mt-4 text-[1.05rem] leading-[1.7] text-[#52525b]">{lead}</p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[24px]">
          <Image src="/locations/delhi.jpg" alt={imageAlt} fill className="object-cover" sizes="860px" priority />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex h-12 items-center rounded-full bg-[#0a0a0c] px-6 text-[14px] font-semibold text-white">
            Talk to the Delhi team
          </Link>
          <Link href="/plans" className="inline-flex h-12 items-center rounded-full border border-black/10 bg-white px-6 text-[14px] font-semibold">
            See pricing
          </Link>
        </div>

        <div className="mt-14 space-y-10">
          {blocks.map((b) => (
            <article key={b.heading}>
              <h2 className="text-[1.45rem] font-semibold tracking-[-0.03em]">{b.heading}</h2>
              {b.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 text-[15.5px] leading-[1.75] text-[#3f3f46]">
                  {p}
                </p>
              ))}
            </article>
          ))}
        </div>

        <h2 className="mt-14 text-[1.45rem] font-semibold tracking-[-0.03em]">FAQs</h2>
        <ul className="mt-6 divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {faqs.map((f) => (
            <li key={f.q} className="py-5">
              <h3 className="text-[1.02rem] font-semibold">{f.q}</h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#52525b]">{f.a}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <p className="text-[13px] font-bold">Related</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {related.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[13px] font-medium text-[#ff5a3c]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
