"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { fireLeadPixels, track } from "@/components/leads/track";
import { QUICK_NEEDS } from "@/data/lead-form";
import { captureAttribution } from "@/lib/attribution";
import { isValidIndianMobile, normalizePhone } from "@/lib/lead";

const WA_NUMBER = "917042838377";

const field =
  "mt-1 w-full rounded-lg bg-white px-3 py-2 text-[13.5px] text-[#111b21] shadow-[0_0_0_1px_rgba(17,27,33,0.12)] outline-none transition-shadow placeholder:text-[#8696a0] focus:shadow-[0_0_0_1px_#00a884,0_0_0_3px_rgba(0,168,132,0.16)]";

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2Zm5.76 14.13c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.93-4.37-.14-.2-1.15-1.53-1.15-2.92 0-1.38.73-2.06.99-2.34.24-.27.64-.39.86-.39h.62c.2 0 .47-.08.73.56.27.66.91 2.28.99 2.45.08.16.13.36.02.58-.1.2-.16.33-.32.51-.16.17-.33.39-.47.52-.16.16-.32.33-.14.64.18.32.8 1.31 1.71 2.12 1.18 1.05 2.17 1.38 2.49 1.53.32.16.5.13.69-.08.18-.2.79-.92 1-1.24.21-.32.42-.26.71-.16.29.11 1.84.87 2.16 1.03.32.16.53.24.61.37.08.14.08.79-.16 1.47Z" />
    </svg>
  );
}

function chatMessage(name: string, phone: string, service: string, email: string) {
  const parts = [
    `Hi, my name is ${name}.`,
    `I am looking for ${service}.`,
    `My phone number is +91 ${phone}.`,
  ];
  if (email) parts.push(`My email is ${email}.`);
  parts.push("Please get in touch with me.");
  return parts.join(" ");
}

function chatUrl(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [otherNeed, setOtherNeed] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [waUrl, setWaUrl] = useState("");
  const [preview, setPreview] = useState("");
  const [renderedAt, setRenderedAt] = useState(() => Date.now());

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openWidget = () => {
    setStatus("idle");
    setErrors({});
    setRenderedAt(Date.now());
    setOpen(true);
    track({ type: "cta_click", meta: { name: "whatsapp" } });
  };

  const toggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    openWidget();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.fullName = "Enter your name.";
    if (!isValidIndianMobile(phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!need) next.need = "Pick what you need.";
    if (need === "Other" && otherNeed.trim().length < 2) next.otherNeed = "Please specify what you need.";
    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const digits = normalizePhone(phone);
    const service = need === "Other" ? otherNeed.trim() : need;
    const message = chatMessage(name.trim(), digits, service, email.trim());
    const url = chatUrl(message);
    setPreview(message);
    setWaUrl(url);
    setStatus("sending");
    window.open(url, "_blank", "noopener,noreferrer");

    void fetch("/api/public/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        variant: "quick",
        leadTag: "Quick popup",
        fullName: name.trim(),
        phone: digits,
        whatsapp: true,
        email: email.trim(),
        need,
        services: [need],
        details: need === "Other" ? `WhatsApp chat request: ${otherNeed.trim()}` : "WhatsApp chat request",
        renderedAt,
        botField: "",
        ...captureAttribution(),
      }),
    }).catch(() => undefined);

    track({ type: "form_submit", meta: { variant: "whatsapp" } });
    fireLeadPixels();
    setStatus("sent");
  };

  return (
    <>
      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="whatsapp-form-title"
          className="fixed right-3 bottom-[88px] left-3 z-[10050] flex max-h-[min(620px,calc(100dvh-112px))] flex-col overflow-hidden rounded-2xl bg-[#efeae2] shadow-[0_18px_50px_-18px_rgba(11,20,26,0.55)] sm:right-6 sm:bottom-[96px] sm:left-auto sm:w-[360px]"
        >
          <div className="flex items-center gap-3 bg-[#075e54] px-3 py-2.5 text-white">
            <span className="relative h-10 w-10 overflow-hidden rounded-full bg-white">
              <Image src="/logo-icon.png" alt="" width={40} height={40} className="h-10 w-10 object-cover" />
              <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[#075e54] bg-[#25d366]" />
            </span>
            <div className="min-w-0 flex-1">
              <p id="whatsapp-form-title" className="truncate text-[15px] font-semibold leading-tight">
                Rise With Tech
              </p>
              <p className="text-[12px] text-white/80">Online · typically replies in a few minutes</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/90 hover:bg-white/10"
              aria-label="Close WhatsApp chat"
            >
              ×
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
            <p className="mx-auto mb-3 w-fit rounded-md bg-[#e1f2fb] px-2 py-1 text-[11px] text-[#54656f]">Today</p>

            <div className="max-w-[86%] rounded-lg rounded-tl-none bg-white px-2.5 py-2 text-[13.5px] leading-[1.45] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
              Hi 👋 Welcome to Rise With Tech.
              <br />
              Tell us a few details and we will continue this chat on WhatsApp.
              <p className="mt-1 text-right text-[10.5px] text-[#667781]">now</p>
            </div>

            {status === "sent" ? (
              <div className="mt-3 ml-auto max-w-[86%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 py-2 text-[13.5px] leading-[1.45] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                {preview}
                <p className="mt-1 text-right text-[10.5px] text-[#667781]">sent</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-3 rounded-xl bg-white/90 p-3 shadow-[0_1px_0.5px_rgba(11,20,26,0.08)]">
                <div className="grid gap-2.5">
                  <label className="text-[12px] font-medium text-[#3b4a54]">
                    Name <span className="text-[#ea0038]">*</span>
                    <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" />
                    {errors.fullName ? <p className="mt-1 text-[11.5px] text-[#ea0038]">{errors.fullName}</p> : null}
                  </label>

                  <div>
                    <label className="text-[12px] font-medium text-[#3b4a54]" htmlFor="whatsapp-phone">
                      Phone <span className="text-[#ea0038]">*</span>
                    </label>
                    <div className="mt-1 flex overflow-hidden rounded-lg shadow-[0_0_0_1px_rgba(17,27,33,0.12)]">
                      <span className="flex items-center bg-[#f0f2f5] px-2.5 text-[12.5px] font-semibold text-[#3b4a54]">+91</span>
                      <input
                        id="whatsapp-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        className="w-full bg-white px-3 py-2 text-[13.5px] outline-none"
                        placeholder="98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    {errors.phone ? <p className="mt-1 text-[11.5px] text-[#ea0038]">{errors.phone}</p> : null}
                  </div>

                  <fieldset>
                    <legend className="text-[12px] font-medium text-[#3b4a54]">
                      What do you need? <span className="text-[#ea0038]">*</span>
                    </legend>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {QUICK_NEEDS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setNeed(item)}
                          aria-pressed={need === item}
                          className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${
                            need === item ? "bg-[#075e54] text-white" : "bg-[#f0f2f5] text-[#3b4a54]"
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                    {errors.need ? <p className="mt-1 text-[11.5px] text-[#ea0038]">{errors.need}</p> : null}
                    {need === "Other" ? (
                      <label className="mt-2.5 block text-[12px] font-medium text-[#3b4a54]">
                        Please specify <span className="text-[#ea0038]">*</span>
                        <input
                          className={field}
                          value={otherNeed}
                          onChange={(e) => setOtherNeed(e.target.value)}
                          placeholder="Tell us what you need"
                        />
                        {errors.otherNeed ? <p className="mt-1 text-[11.5px] text-[#ea0038]">{errors.otherNeed}</p> : null}
                      </label>
                    ) : null}
                  </fieldset>

                  <label className="text-[12px] font-medium text-[#3b4a54]">
                    Email <span className="font-normal text-[#8696a0]">(optional)</span>
                    <input
                      type="email"
                      className={field}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      placeholder="you@company.com"
                    />
                    {errors.email ? <p className="mt-1 text-[11.5px] text-[#ea0038]">{errors.email}</p> : null}
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#00a884] text-[13.5px] font-semibold text-white hover:bg-[#029473]"
                  disabled={status === "sending"}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {status === "sending" ? "Opening WhatsApp…" : "Start WhatsApp chat"}
                </button>
              </form>
            )}

            {status === "sent" ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#00a884] text-[13.5px] font-semibold text-white hover:bg-[#029473]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Continue on WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      ) : null}

      <button
        type="button"
        aria-label={open ? "Close WhatsApp chat" : "Chat on WhatsApp"}
        aria-expanded={open}
        data-track="whatsapp"
        onClick={toggle}
        className="fixed right-4 bottom-5 z-[10040] flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgba(18,140,70,0.75)] transition-transform hover:-translate-y-0.5 md:right-6 md:bottom-6"
      >
        {!open ? <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30" /> : null}
        {!open ? (
          <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ea0038] px-1 text-[10px] font-bold">
            1
          </span>
        ) : null}
        <span className="relative">{open ? <span className="text-[26px] leading-none">×</span> : <WhatsAppIcon className="h-7 w-7" />}</span>
      </button>
    </>
  );
}
