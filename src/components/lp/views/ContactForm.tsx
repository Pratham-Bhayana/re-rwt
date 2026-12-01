"use client";

import { useState, type FormEvent } from "react";
import Ico from "../Ico";
import { SERVICES } from "../data";

const BUDGETS = ["Under ₹50,000", "₹50,000 – ₹2,50,000", "₹2,50,000 – ₹10,00,000", "₹10,00,000+", "Not sure yet"];
const EMAIL = "sales@risewithtech.com";

const field =
  "mt-1.5 w-full rounded-xl bg-white px-3.5 py-2.5 text-[14px] text-[#0a0a0c] shadow-[0_0_0_1px_rgba(10,10,20,0.1)] outline-none transition-shadow placeholder:text-[#a1a1aa] focus:shadow-[0_0_0_1px_#ff5a3c,0_0_0_4px_rgba(255,90,60,0.15)]";

/**
 * There is no backend, so the form composes a pre-filled email to the team
 * instead of pretending to submit somewhere.
 */
export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (!get("name")) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Enter a valid email address.";
    if (!get("message")) next.message = "Tell us a little about the project.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = `Project enquiry: ${get("service") || "General"} — ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      get("company") ? `Company: ${get("company")}` : "",
      `Service: ${get("service") || "Not sure"}`,
      `Budget: ${get("budget") || "Not shared"}`,
      "",
      get("message"),
    ]
      .filter((l) => l !== "")
      .join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const err = (k: string) =>
    errors[k] ? (
      <p className="mt-1 text-[12px] text-[#dc2626]" role="alert">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="lp-card relative p-6 md:p-7" onChange={() => setSent(false)}>
      <div className="flex items-center justify-between">
        <p className="lp-h3">Tell us about your project</p>
        <span className="lp-mono flex items-center gap-1.5 text-[#16a34a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
          IST
        </span>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="text-[12.5px] font-medium text-[#3f3f46]">
          Name
          <input name="name" autoComplete="name" className={field} placeholder="Aman Verma" />
          {err("name")}
        </label>
        <label className="text-[12.5px] font-medium text-[#3f3f46]">
          Work email
          <input name="email" type="email" autoComplete="email" className={field} placeholder="aman@company.in" />
          {err("email")}
        </label>
        <label className="text-[12.5px] font-medium text-[#3f3f46]">
          Company <span className="font-normal text-[#a1a1aa]">(optional)</span>
          <input name="company" autoComplete="organization" className={field} placeholder="Company name" />
        </label>
        <label className="text-[12.5px] font-medium text-[#3f3f46]">
          Service
          <select name="service" className={field} defaultValue="">
            <option value="">Not sure yet</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        <label className="text-[12.5px] font-medium text-[#3f3f46] sm:col-span-2">
          Budget
          <select name="budget" className={field} defaultValue="">
            <option value="">Prefer not to say</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <label className="text-[12.5px] font-medium text-[#3f3f46] sm:col-span-2">
          What are you building?
          <textarea name="message" rows={4} className={`${field} resize-none`} placeholder="Goals, timeline, links to anything you already have" />
          {err("message")}
        </label>
      </div>
      <button type="submit" className="lp-btn lp-btn-dark mt-5 w-full">
        Send enquiry
        <Ico name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
      <p className="mt-3 text-center text-[12px] text-[#71717a]" aria-live="polite">
        {sent ? (
          <>Your email app should open with the details filled in. If it doesn&apos;t, write to <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>
        ) : (
          <>This opens your email app with everything filled in.</>
        )}
      </p>
    </form>
  );
}
