"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BRAND, previewEmail } from "@/lib/email-brand";

function origin() {
  return typeof window !== "undefined" ? window.location.origin : "https://risewithtech.com";
}

export function useRenderedEmail(html: string, preheader: string, marketing: boolean) {
  return useMemo(() => previewEmail({ html, preheader, marketing, siteUrl: origin() }), [html, preheader, marketing]);
}

/** Auto-height iframe for desktop preview. */
function AutoFrame({ doc, width }: { doc: string; width?: number }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(900);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const h = el.contentDocument?.documentElement?.scrollHeight;
      if (h) setHeight(h + 4);
    };
    el.addEventListener("load", measure);
    const t = setInterval(measure, 600);
    return () => {
      el.removeEventListener("load", measure);
      clearInterval(t);
    };
  }, [doc]);
  return (
    <iframe
      ref={ref}
      title="Email preview"
      srcDoc={doc}
      sandbox="allow-same-origin allow-popups"
      className="block w-full border-0 bg-[#f2f2f3]"
      style={{ height, width: width ?? "100%" }}
    />
  );
}

export function DesktopPreview({ doc, subject, preheader }: { doc: string; subject: string; preheader: string }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-[#e4e4e7] bg-white shadow-[0_20px_50px_-24px_rgba(10,10,10,0.25)]">
      <div className="flex items-center gap-2 border-b border-[#efeff0] bg-[#fafafa] px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-lg bg-white px-3 py-1 text-center text-[12px] text-[#a1a1aa] ring-1 ring-[#ececec]">
          mail.google.com
        </span>
      </div>
      <div className="border-b border-[#efeff0] px-5 py-4">
        <p className="text-[18px] font-semibold tracking-[-0.02em]">{subject || "(no subject)"}</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-[#0a0a0a] text-[12px] font-bold text-white">RW</span>
          <div className="min-w-0 flex-1 text-[13px]">
            <p className="truncate">
              <b>{BRAND.name}</b> <span className="text-[#71717a]">&lt;{BRAND.email}&gt;</span>
            </p>
            <p className="truncate text-[12px] text-[#a1a1aa]">to Asha · {preheader}</p>
          </div>
        </div>
      </div>
      <AutoFrame doc={doc} />
    </div>
  );
}

export function MobilePreview({ doc, subject, preheader }: { doc: string; subject: string; preheader: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    if (!wrap.current) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, (e.contentRect.width - 8) / 390)));
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={wrap} className="flex w-full justify-center">
      <div style={{ width: 390 * scale, height: 800 * scale }}>
        <div
          className="origin-top-left rounded-[54px] bg-[#0a0a0a] p-[11px] shadow-[0_30px_60px_-24px_rgba(10,10,10,0.45)]"
          style={{ width: 390, height: 800, transform: `scale(${scale})` }}
        >
          <div className="relative flex h-full flex-col overflow-hidden rounded-[44px] bg-white">
            <div className="absolute top-2.5 left-1/2 z-10 h-[30px] w-[110px] -translate-x-1/2 rounded-full bg-[#0a0a0a]" />
            <div className="flex items-center justify-between px-7 pt-4 pb-2 text-[13px] font-semibold">
              <span>9:41</span>
              <span className="tracking-[2px]">▮▮▮ ◔</span>
            </div>
            <div className="border-b border-[#f0f0f1] px-4 pt-3 pb-3">
              <p className="text-[12px] font-medium text-[#ff6149]">‹ Inbox</p>
              <p className="mt-2 line-clamp-2 text-[16px] leading-snug font-semibold">{subject || "(no subject)"}</p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-full bg-[#0a0a0a] text-[11px] font-bold text-white">RW</span>
                <div className="min-w-0 text-[12px]">
                  <p className="truncate font-semibold">{BRAND.name}</p>
                  <p className="truncate text-[#a1a1aa]">{preheader || "to me"}</p>
                </div>
              </div>
            </div>
            <iframe
              title="Mobile email preview"
              srcDoc={doc}
              sandbox="allow-same-origin allow-popups"
              className="block w-full flex-1 border-0 bg-[#f2f2f3]"
            />
            <div className="mx-auto mb-2 h-1.5 w-32 shrink-0 rounded-full bg-[#0a0a0a]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Small scaled thumbnail for template cards. */
export function EmailThumb({ doc, height = 420 }: { doc: string; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 640));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="pointer-events-none relative overflow-hidden bg-[#f2f2f3]" style={{ height }}>
      <iframe
        title="Template thumbnail"
        srcDoc={doc}
        sandbox=""
        tabIndex={-1}
        loading="lazy"
        className="absolute top-0 left-0 origin-top-left border-0"
        style={{ width: 640, height: height / scale, transform: `scale(${scale})` }}
      />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/70 to-transparent" />
    </div>
  );
}
