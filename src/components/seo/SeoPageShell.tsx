import Link from "next/link";
import Header from "@/components/Header";
import Cta from "@/components/lp/Cta";
import Reveal from "@/components/lp/kit/Reveal";

type SeoPageShellProps = {
  children: React.ReactNode;
};

/** Shell for every inner page: new header, landing styles, shared CTA, scroll reveals. */
export default function SeoPageShell({ children }: SeoPageShellProps) {
  return (
    <>
      <Header />
      <main className="lp">
        {children}
        <Cta />
      </main>
      <Reveal />
    </>
  );
}

export function SeoCtaRow({
  primaryHref = "/contact",
  primaryLabel = "Talk to us",
  secondaryHref,
  secondaryLabel,
}: {
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
      <Link
        href={primaryHref}
        className="inline-flex h-[46px] items-center justify-center rounded-full bg-foreground px-6 text-[14px] font-medium tracking-[0.01em] text-background transition-opacity hover:opacity-85"
      >
        {primaryLabel}
      </Link>
      {secondaryHref && secondaryLabel ? (
        <Link
          href={secondaryHref}
          className="text-[14px] font-normal tracking-[0.01em] text-foreground transition-colors hover:text-foreground/70"
        >
          {secondaryLabel}
        </Link>
      ) : null}
    </div>
  );
}
