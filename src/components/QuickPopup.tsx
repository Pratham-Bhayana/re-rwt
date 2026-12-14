"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { fireLeadPixels, track } from "@/components/leads/track";
import { QUICK_NEEDS } from "@/data/lead-form";
import { captureAttribution } from "@/lib/attribution";
import { isValidIndianMobile, normalizePhone } from "@/lib/lead";
import { pageKind, POPUP_CONFIG } from "@/lib/popup-config";

const SUBMITTED_KEY = POPUP_CONFIG.submittedKey;
const CLOSED_KEY = POPUP_CONFIG.closedKey;
const SESSION_KEY = POPUP_CONFIG.sessionKey;
const DAY = 24 * 60 * 60 * 1000;
const MIN_WAIT_MS = POPUP_CONFIG.minWaitMs;
const HOME_WAIT_MS = POPUP_CONFIG.homeWaitMs;
const PRICING_WAIT_MS = POPUP_CONFIG.pricingWaitMs;
const SCROLL_CORE = POPUP_CONFIG.scrollCore;
const SCROLL_BLOG = POPUP_CONFIG.scrollBlog;

const field =
  "mt-1.5 w-full rounded-xl bg-white px-3.5 py-2.5 text-[14px] text-[#0a0a0c] shadow-[0_0_0_1px_rgba(10,10,20,0.1)] outline-none transition-shadow placeholder:text-[#a1a1aa] focus:shadow-[0_0_0_1px_#ff5a3c,0_0_0_4px_rgba(255,90,60,0.15)]";

function daysAgo(key: string, days: number) {
  try {
    const raw = Number(localStorage.getItem(key) || 0);
    return raw > 0 && Date.now() - raw < days * DAY;
  } catch {
    return false;
  }
}

function scrollRatio() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  if (max <= 0) return 1;
  return window.scrollY / max;
}

export default function QuickPopup() {
  const pathname = usePathname() || "/";
  const kind = useMemo(() => pageKind(pathname), [pathname]);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [renderedAt] = useState(() => Date.now());
  const [trigger, setTrigger] = useState("time");
  const sending = useRef(false);

  useEffect(() => {
    setOpen(false);
    setStatus("idle");
    if (kind === "blocked" || kind === "legal" || kind === "other") return;
    if (daysAgo(SUBMITTED_KEY, POPUP_CONFIG.submittedDays) || daysAgo(CLOSED_KEY, POPUP_CONFIG.closedDays)) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      /* ignore */
    }

    const started = Date.now();
    const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    setMobile(isMobile);

    const canShow = () => Date.now() - started >= MIN_WAIT_MS;

    const show = (why = "time") => {
      if (!canShow()) return;
      if (daysAgo(SUBMITTED_KEY, POPUP_CONFIG.submittedDays) || daysAgo(CLOSED_KEY, POPUP_CONFIG.closedDays)) return;
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return;
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      setTrigger(why);
      setOpen(true);
      track({ type: "popup_view", meta: { trigger: why } });
    };

    const wait = kind === "pricing" ? PRICING_WAIT_MS : HOME_WAIT_MS;
    const timer = window.setTimeout(() => {
      if (kind === "blog") return;
      show("time");
    }, wait);

    const onScroll = () => {
      if (!canShow()) return;
      const ratio = scrollRatio();
      if (kind === "blog" && ratio >= SCROLL_BLOG) show("scroll");
      if ((kind === "core" || kind === "pricing") && ratio >= SCROLL_CORE) show("scroll");
    };

    const onExit = (e: MouseEvent) => {
      if (isMobile || kind === "blog") return;
      if (e.clientY <= 0) show("exit");
    };

    let hoverTimer = 0;
    const onPlanEnter = () => {
      if (kind !== "pricing" || isMobile) return;
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => {
        const waitLeft = Math.max(0, MIN_WAIT_MS - (Date.now() - started));
        hoverTimer = window.setTimeout(() => show("pricing-hover"), waitLeft);
      }, POPUP_CONFIG.pricingHoverMs);
    };
    const onPlanLeave = () => window.clearTimeout(hoverTimer);
    const onPlanClick = () => window.clearTimeout(hoverTimer);

    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onExit);
    const cards = Array.from(document.querySelectorAll("[data-plan-card]"));
    cards.forEach((card) => {
      card.addEventListener("mouseenter", onPlanEnter);
      card.addEventListener("mouseleave", onPlanLeave);
      card.addEventListener("click", onPlanClick);
    });

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(hoverTimer);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onExit);
      cards.forEach((card) => {
        card.removeEventListener("mouseenter", onPlanEnter);
        card.removeEventListener("mouseleave", onPlanLeave);
        card.removeEventListener("click", onPlanClick);
      });
    };
  }, [kind, pathname]);

  const close = () => {
    setOpen(false);
    track({ type: "popup_close", meta: { trigger } });
    try {
      localStorage.setItem(CLOSED_KEY, String(Date.now()));
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.fullName = "Enter your name.";
    if (!isValidIndianMobile(phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!need) next.need = "Pick what you need.";
    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    if (sending.current) return;
    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch("/api/public/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          variant: "quick",
          leadTag: "Quick popup",
          fullName: name.trim(),
          phone: normalizePhone(phone),
          whatsapp,
          email: email.trim(),
          need,
          services: [need],
          renderedAt,
          botField: "",
          ...captureAttribution(),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; errors?: Record<string, string> };
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        sending.current = false;
        setStatus("error");
        return;
      }
      try {
        localStorage.setItem(SUBMITTED_KEY, String(Date.now()));
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      track({ type: "popup_submit", meta: { trigger } });
      fireLeadPixels();
      setStatus("sent");
    } catch {
      sending.current = false;
      setStatus("error");
    }
  };

  if (!open) return null;

  const panel = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-popup-title"
      className={`relative w-full bg-white p-5 shadow-[0_24px_80px_-24px_rgba(10,10,20,0.45)] ${
        mobile ? "rounded-t-[24px] pb-7" : "max-w-[420px] rounded-[24px]"
      }`}
    >
      <button
        type="button"
        onClick={close}
        className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full text-[#71717a] hover:bg-[#f4f4f5]"
        aria-label="Close"
      >
        ×
      </button>

      {status === "sent" ? (
        <div className="pr-8">
          <p id="quick-popup-title" className="text-[1.15rem] font-semibold tracking-[-0.03em]">
            Request received
          </p>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#52525b]">We&apos;ll reach out within one business day.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <p id="quick-popup-title" className="pr-8 text-[1.15rem] font-semibold tracking-[-0.03em]">
            Get a call back
          </p>
          <div className="mt-4 grid gap-3">
            <label className="text-[12.5px] font-medium text-[#3f3f46]">
              Name <span className="text-[#ff5a3c]">*</span>
              <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" />
              {errors.fullName ? <p className="mt-1 text-[12px] text-[#dc2626]">{errors.fullName}</p> : null}
            </label>

            <div>
              <label className="text-[12.5px] font-medium text-[#3f3f46]" htmlFor="quick-phone">
                Phone <span className="text-[#ff5a3c]">*</span>
              </label>
              <div className="mt-1.5 flex overflow-hidden rounded-xl shadow-[0_0_0_1px_rgba(10,10,20,0.1)]">
                <span className="flex items-center bg-[#f4f4f5] px-3 text-[13px] font-semibold text-[#3f3f46]">+91</span>
                <input
                  id="quick-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  className="w-full bg-white px-3.5 py-2.5 text-[14px] outline-none"
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              {errors.phone ? <p className="mt-1 text-[12px] text-[#dc2626]">{errors.phone}</p> : null}
              <label className="mt-2 flex items-center gap-2 text-[13px] text-[#3f3f46]">
                <input
                  type="checkbox"
                  checked={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.checked)}
                  className="h-4 w-4 accent-[#ff5a3c]"
                />
                Reach me on WhatsApp
              </label>
            </div>

            <fieldset>
              <legend className="text-[12.5px] font-medium text-[#3f3f46]">
                What do you need? <span className="text-[#ff5a3c]">*</span>
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_NEEDS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setNeed(item)}
                    aria-pressed={need === item}
                    className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium ${
                      need === item ? "bg-[#0a0a0c] text-white" : "bg-[#f4f4f5] text-[#3f3f46]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {errors.need ? <p className="mt-1 text-[12px] text-[#dc2626]">{errors.need}</p> : null}
            </fieldset>

            <label className="text-[12.5px] font-medium text-[#3f3f46]">
              Email <span className="font-normal text-[#a1a1aa]">(optional)</span>
              <input
                type="email"
                className={field}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="you@company.com"
              />
              {errors.email ? <p className="mt-1 text-[12px] text-[#dc2626]">{errors.email}</p> : null}
            </label>
          </div>

          <button type="submit" className="lp-btn lp-btn-dark mt-4 w-full" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Get a call back"}
          </button>
          <p className="mt-2 text-center text-[12px] text-[#71717a]">
            {status === "error" ? "Could not send just now. Please try again." : "We'll reach out within one business day."}
          </p>
        </form>
      )}
    </div>
  );

  return (
    <div className={`fixed inset-0 z-[10050] ${mobile ? "flex items-end" : "flex items-center justify-center p-4"}`}>
      <button type="button" className="absolute inset-0 bg-[#0a0a0c]/40" aria-label="Close popup" onClick={close} />
      <div className={`relative z-10 w-full ${mobile ? "" : "flex justify-center"}`}>{panel}</div>
    </div>
  );
}
