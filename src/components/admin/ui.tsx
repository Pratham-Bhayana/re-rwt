"use client";

import Link from "next/link";
import { ArrowUpRight, TrendingDown, TrendingUp, X, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Design tokens — Rise With Tech admin                                */
/* ink #0a0a0a · accent #ff6149 · lines #ececec · muted #71717a        */
/* ------------------------------------------------------------------ */

const field =
  "mt-1.5 w-full rounded-xl border border-[#e7e7e9] bg-white px-3.5 py-2.5 text-[14px] text-[#0a0a0a] outline-none transition placeholder:text-[#a1a1aa] focus:border-[#ff6149] focus:ring-4 focus:ring-[#ff6149]/12";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`min-w-0 rounded-[18px] border border-[#ececec] bg-white p-4 shadow-[0_1px_2px_rgba(10,10,10,0.03)] md:p-5 ${className}`}
    >
      {children}
    </div>
  );
}

/** Titled panel — matches the reference: icon + uppercase title, actions, arrow button. */
export function Panel({
  title,
  icon: Icon,
  href,
  actions,
  children,
  className = "",
  bodyClassName = "",
}: {
  title: string;
  icon?: LucideIcon;
  href?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      className={`flex min-w-0 flex-col rounded-[18px] border border-[#ececec] bg-white shadow-[0_1px_2px_rgba(10,10,10,0.03)] ${className}`}
    >
      <header className="flex items-center gap-2 px-4 pt-4 md:px-5 md:pt-5">
        {Icon ? <Icon size={16} strokeWidth={1.8} className="shrink-0 text-[#52525b]" /> : null}
        <h2 className="min-w-0 flex-1 truncate text-[12px] font-semibold tracking-[0.04em] text-[#27272a] uppercase">
          {title}
        </h2>
        {actions}
        {href ? <IconLink href={href} label={`Open ${title}`} /> : null}
      </header>
      <div className={`min-w-0 flex-1 px-4 pt-3 pb-4 md:px-5 md:pb-5 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export function IconLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="grid size-8 shrink-0 place-items-center rounded-[10px] border border-[#ececec] bg-white text-[#3f3f46] transition hover:border-[#d4d4d8] hover:text-[#0a0a0a]"
    >
      <ArrowUpRight size={15} strokeWidth={1.8} />
    </Link>
  );
}

export function IconButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`relative grid size-10 shrink-0 place-items-center rounded-xl border border-[#ececec] bg-white text-[#27272a] transition hover:border-[#d4d4d8] active:scale-95 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Delta({ value, suffix = "%" }: { value: number; suffix?: string }) {
  const up = value >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[12px] font-semibold ${
        up ? "bg-[#ecfdf3] text-[#16a34a]" : "bg-[#fef2f2] text-[#dc2626]"
      }`}
    >
      <Icon size={13} strokeWidth={2.2} />
      {Math.abs(value)}
      {suffix}
    </span>
  );
}

/** KPI card — outer frame with title, inner white box with the figure (reference style). */
export function StatCard({
  title,
  icon: Icon,
  value,
  unit,
  extra,
  delta,
  hint,
  href,
}: {
  title: string;
  icon: LucideIcon;
  value: ReactNode;
  unit?: string;
  extra?: ReactNode;
  delta?: number;
  hint?: string;
  href?: string;
}) {
  const body = (
    <div className="rounded-[18px] border border-[#ececec] bg-[#f6f6f7] p-1.5 transition hover:border-[#dcdcdf]">
      <div className="flex items-center gap-2 px-2.5 pt-2 pb-2.5">
        <Icon size={15} strokeWidth={1.8} className="text-[#52525b]" />
        <p className="truncate text-[11.5px] font-semibold tracking-[0.04em] text-[#3f3f46] uppercase">{title}</p>
      </div>
      <div className="rounded-[13px] border border-[#ececec] bg-white px-3.5 py-3 md:px-4 md:py-3.5">
        <div className="flex items-start justify-between gap-2">
          <p className="flex min-w-0 items-baseline gap-1.5 text-[24px] leading-none font-semibold tracking-[-0.04em] text-[#0a0a0a] md:text-[28px]">
            <span className="truncate">{value}</span>
            {unit ? <span className="text-[13px] font-medium tracking-normal text-[#71717a] md:text-[15px]">{unit}</span> : null}
            {extra ? <span className="text-[12px] font-semibold tracking-normal text-[#16a34a]">{extra}</span> : null}
          </p>
          {href ? <ArrowUpRight size={16} strokeWidth={1.8} className="hidden shrink-0 text-[#3f3f46] sm:block" /> : null}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-[#71717a] md:text-[13px]">
          {typeof delta === "number" ? <Delta value={delta} /> : null}
          {hint ? <span className="truncate">{hint}</span> : null}
        </div>
      </div>
    </div>
  );
  return href ? (
    <Link href={href} className="block">
      {body}
    </Link>
  ) : (
    body
  );
}

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 md:items-end">
      <div className="min-w-0">
        {/* On phones the app bar already shows the page title. */}
        <h1 className="hidden text-[26px] font-semibold tracking-[-0.04em] text-[#0a0a0a] md:block">{title}</h1>
        {subtitle ? <p className="text-[13px] text-[#71717a] md:mt-0.5">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex rounded-xl border border-[#ececec] bg-[#f6f6f7] p-1">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-[9px] px-3 py-1.5 text-[12.5px] font-medium transition ${
            o.value === value ? "bg-white text-[#0a0a0a] shadow-[0_1px_2px_rgba(10,10,10,0.08)]" : "text-[#71717a] hover:text-[#0a0a0a]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Avatar({
  name,
  src,
  size = 36,
  dark = false,
}: {
  name?: string;
  src?: string | null;
  size?: number;
  dark?: boolean;
}) {
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);
  const broken = !!src && brokenSrc === src;
  const initials =
    (name || "?")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "?";
  const palette = ["#ffe4dc", "#e8eefc", "#e7f6ec", "#fdf1d8", "#efe9fb", "#f1f1f2"];
  const bg = dark ? "#0a0a0a" : palette[(name || "").length % palette.length];
  if (src && !broken) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name || "Profile photo"}
        width={size}
        height={size}
        onError={() => setBrokenSrc(src)}
        referrerPolicy="no-referrer"
        className="shrink-0 rounded-full object-cover ring-1 ring-black/5"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-semibold ${dark ? "text-white" : "text-[#27272a]"}`}
      style={{ width: size, height: size, background: bg, fontSize: Math.round(size * 0.36) }}
    >
      {initials}
    </span>
  );
}

/** Modal: centred dialog on desktop, bottom sheet on mobile. */
export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative flex max-h-[92dvh] w-full flex-col rounded-t-[28px] bg-white shadow-2xl md:max-w-[560px] md:rounded-[24px]">
        <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-[#e4e4e7] md:hidden" />
        <div className="flex items-center gap-3 border-b border-[#f0f0f1] px-5 py-4">
          <h3 className="flex-1 text-[17px] font-semibold tracking-[-0.03em]">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-xl border border-[#ececec] text-[#52525b] hover:text-[#0a0a0a]">
            <X size={17} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer ? (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#f0f0f1] px-5 pt-3.5 pb-[calc(14px+env(safe-area-inset-bottom))] md:pb-3.5">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Button({
  children,
  variant = "dark",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "dark" | "light" | "ghost" | "accent" }) {
  const styles = {
    dark: "bg-[#0a0a0a] text-white hover:bg-[#262626] shadow-[0_1px_2px_rgba(10,10,10,0.2)]",
    light: "border border-[#e7e7e9] bg-white text-[#0a0a0a] hover:border-[#d4d4d8] hover:bg-[#fafafa]",
    ghost: "bg-transparent text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#0a0a0a]",
    accent: "bg-[#ff6149] text-white hover:bg-[#f24f36] shadow-[0_1px_2px_rgba(255,97,73,0.35)]",
  }[variant];
  return (
    <button
      className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-4 text-[13px] font-medium whitespace-nowrap transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={`${field} ${props.className || ""}`} />;
}

export function Select(props: ComponentProps<"select">) {
  return (
    <select
      {...props}
      className={`${field} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2371717a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-9 ${props.className || ""}`}
    />
  );
}

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea {...props} className={`${field} min-h-[96px] ${props.className || ""}`} />;
}

export function Label({ children }: { children: ReactNode }) {
  return <label className="block text-[12px] font-medium text-[#52525b]">{children}</label>;
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "good" | "warn" | "bad" | "dark";
}) {
  const styles = {
    neutral: "bg-[#f4f4f5] text-[#3f3f46]",
    accent: "bg-[#fff1ee] text-[#e2452c]",
    good: "bg-[#ecfdf3] text-[#15803d]",
    warn: "bg-[#fff7ed] text-[#c2410c]",
    bad: "bg-[#fef2f2] text-[#dc2626]",
    dark: "bg-[#0a0a0a] text-white",
  }[tone];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap capitalize ${styles}`}>
      {children}
    </span>
  );
}

const STAGE_TONES: Record<string, "neutral" | "accent" | "good" | "warn" | "bad" | "dark"> = {
  new: "accent",
  contacted: "neutral",
  qualified: "warn",
  proposal_sent: "dark",
  negotiation: "warn",
  won: "good",
  lost: "bad",
};

export function StageBadge({ stage }: { stage: string }) {
  return <Badge tone={STAGE_TONES[stage] || "neutral"}>{stage.replace(/_/g, " ")}</Badge>;
}

export function Empty({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[18px] border border-dashed border-[#e4e4e7] bg-white px-6 py-12 text-center">
      <div className="mx-auto mb-3 grid size-11 place-items-center rounded-full bg-[#f4f4f5] text-[18px]">✦</div>
      <p className="text-[15px] font-semibold tracking-[-0.02em]">{title}</p>
      <p className="mx-auto mt-1 max-w-xs text-[13px] text-[#71717a]">{body}</p>
    </div>
  );
}

export function Skeleton({ className = "h-24" }: { className?: string }) {
  return <div className={`animate-pulse rounded-[18px] bg-[#ececee] ${className}`} />;
}

export function Toast({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="fixed inset-x-4 bottom-[calc(92px+env(safe-area-inset-bottom))] z-[60] mx-auto w-fit max-w-[calc(100%-2rem)] rounded-xl bg-[#0a0a0a] px-4 py-2.5 text-[13px] text-white shadow-lg md:right-6 md:bottom-6 md:left-auto md:mx-0">
      {message}
    </div>
  );
}
