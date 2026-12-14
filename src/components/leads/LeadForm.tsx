"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  LEAD_BUDGETS,
  LEAD_SERVICES,
  LEAD_SOURCES,
  LEAD_TIME_SLOTS,
  LEAD_TIMELINES,
} from "@/data/lead-form";
import { captureAttribution } from "@/lib/attribution";
import { isValidIndianMobile, normalizePhone } from "@/lib/lead";
import { fireLeadPixels, track } from "./track";

const EMAIL = "sale@risewithtech.com";
const field =
  "mt-1.5 w-full rounded-xl bg-white px-3.5 py-2.5 text-[14px] text-[#0a0a0c] shadow-[0_0_0_1px_rgba(10,10,20,0.1)] outline-none transition-shadow placeholder:text-[#a1a1aa] focus:shadow-[0_0_0_1px_#ff5a3c,0_0_0_4px_rgba(255,90,60,0.15)]";

export type LeadFormProps = {
  variant?: "full" | "compact";
  selectedPlan?: string;
  defaultServices?: string[];
};

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || name;
}

export default function LeadForm({ variant = "full", selectedPlan = "", defaultServices = [] }: LeadFormProps) {
  const compact = variant === "compact";
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [services, setServices] = useState<string[]>(defaultServices);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [details, setDetails] = useState("");
  const [heardFrom, setHeardFrom] = useState("");
  const [consent, setConsent] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [botField, setBotField] = useState("");
  const renderedAt = useMemo(() => Date.now(), []);
  const sending = useRef(false);

  useEffect(() => {
    track({ type: "form_view", meta: { variant } });
  }, [variant]);

  useEffect(() => {
    if (defaultServices.length) setServices(defaultServices);
  }, [defaultServices]);

  function toggleService(value: string) {
    setServices((current) => (current.includes(value) ? current.filter((s) => s !== value) : [...current, value]));
  }

  function validate(currentStep: number) {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = "Enter your full name.";
    const digits = normalizePhone(phone);
    if (!(isValidIndianMobile(phone) || (digits.length >= 8 && digits.length <= 15))) {
      next.phone = "Enter a valid phone number.";
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Enter a valid work email.";
    if (!services.length) next.services = "Pick at least one service.";
    if (!compact && currentStep === 2) {
      if (!consent) next.consent = "Please agree to be contacted about this enquiry.";
    }
    if (compact && !consent) next.consent = "Please agree to be contacted about this enquiry.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!compact && step === 1) {
      if (!validate(1)) return;
      setStep(2);
      return;
    }
    if (!validate(2)) return;
    if (sending.current) return;
    sending.current = true;
    setStatus("sending");
    const attr = captureAttribution();
    try {
      const res = await fetch("/api/public/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          variant,
          fullName: fullName.trim(),
          phone: normalizePhone(phone),
          whatsapp,
          email: email.trim(),
          company: company.trim(),
          services,
          budget,
          timeline,
          details: details.trim(),
          heardFrom,
          consent,
          selectedPlan,
          preferredDate,
          preferredTime,
          renderedAt,
          botField,
          ...attr,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; errors?: Record<string, string>; error?: string };
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        sending.current = false;
        setStatus("error");
        return;
      }
      try {
        localStorage.setItem("rwt-lead-submitted", String(Date.now()));
      } catch {
        /* ignore */
      }
      track({ type: "form_submit", meta: { variant } });
      fireLeadPixels();
      setStatus("sent");
    } catch {
      sending.current = false;
      setStatus("error");
    }
  }

  const err = (k: string) =>
    errors[k] ? (
      <p className="mt-1 text-[12px] text-[#dc2626]" role="alert">
        {errors[k]}
      </p>
    ) : null;

  if (status === "sent") {
    return (
      <div className="lp-card relative p-6 md:p-7" role="status">
        <p className="lp-h3">Thanks, {firstName(fullName)}!</p>
        <p className="mt-3 text-[14px] leading-[1.65] text-[#52525b]">
          We&apos;ll get back to you within one business day.
        </p>
        <Link href="/contact" className="lp-btn lp-btn-dark mt-5 inline-flex" data-track="book-call">
          Book a call
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="lp-card relative p-6 md:p-7">
      <div>
        <p className="lp-h3">{compact ? "Start a project" : step === 1 ? "Your details" : "Project details"}</p>
        {!compact ? <p className="mt-1 text-[12px] text-[#71717a]">Step {step} of 2</p> : null}
      </div>
      {!compact ? (
        <div className="mt-4 grid grid-cols-2 gap-2" aria-hidden="true">
          <span className={`h-1 rounded-full ${step >= 1 ? "bg-[#ff5a3c]" : "bg-[#e4e4e7]"}`} />
          <span className={`h-1 rounded-full ${step >= 2 ? "bg-[#ff5a3c]" : "bg-[#e4e4e7]"}`} />
        </div>
      ) : null}

      <input
        type="text"
        name="botField"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        value={botField}
        onChange={(e) => setBotField(e.target.value)}
      />

      {(compact || step === 1) && (
        <div className="mt-5 grid gap-3">
          <div>
            <label className="text-[12px] font-medium text-[#52525b]">Full name*</label>
            <input className={field} value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" />
            {err("fullName")}
          </div>
          <div>
            <label className="text-[12px] font-medium text-[#52525b]">Phone*</label>
            <div className="mt-1.5 flex gap-2">
              <span className="inline-flex items-center rounded-xl bg-[#f4f4f5] px-3 text-[13px]">+91</span>
              <input className={`${field} mt-0`} value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" />
            </div>
            {err("phone")}
            <label className="mt-2 flex items-center gap-2 text-[12px] text-[#52525b]">
              <input type="checkbox" checked={whatsapp} onChange={(e) => setWhatsapp(e.target.checked)} />
              Reach me on WhatsApp
            </label>
          </div>
          <div>
            <label className="text-[12px] font-medium text-[#52525b]">Work email*</label>
            <input className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            {err("email")}
          </div>
          {!compact ? (
            <div>
              <label className="text-[12px] font-medium text-[#52525b]">Company / brand name</label>
              <input className={field} value={company} onChange={(e) => setCompany(e.target.value)} />
            </div>
          ) : null}
          <div>
            <p className="text-[12px] font-medium text-[#52525b]">Services interested in*</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {LEAD_SERVICES.map((service) => {
                const on = services.includes(service);
                return (
                  <button
                    type="button"
                    key={service}
                    onClick={() => toggleService(service)}
                    className={`rounded-full px-3 py-1.5 text-[12px] ${on ? "bg-[#0a0a0c] text-white" : "bg-[#f4f4f5] text-[#3f3f46]"}`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
            {err("services")}
          </div>
        </div>
      )}

      {(compact || step === 2) && (
        <div className="mt-5 grid gap-3">
          {!compact ? (
            <>
              <div>
                <label className="text-[12px] font-medium text-[#52525b]">Budget range</label>
                <select className={field} value={budget} onChange={(e) => setBudget(e.target.value)}>
                  <option value="">Select</option>
                  {LEAD_BUDGETS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[12px] font-medium text-[#52525b]">Timeline</label>
                <select className={field} value={timeline} onChange={(e) => setTimeline(e.target.value)}>
                  <option value="">Select</option>
                  {LEAD_TIMELINES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            </>
          ) : null}
          <div>
            <label className="text-[12px] font-medium text-[#52525b]">Project details</label>
            <textarea className={field} rows={compact ? 3 : 4} value={details} onChange={(e) => setDetails(e.target.value)} />
          </div>
          {!compact ? (
            <>
              <div>
                <label className="text-[12px] font-medium text-[#52525b]">How did you hear about us?</label>
                <select className={field} value={heardFrom} onChange={(e) => setHeardFrom(e.target.value)}>
                  <option value="">Select</option>
                  {LEAD_SOURCES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-[12px] font-medium text-[#52525b]">Preferred date</label>
                  <input className={field} type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[#52525b]">Preferred time</label>
                  <select className={field} value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)}>
                    <option value="">Select</option>
                    {LEAD_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          ) : null}
          {selectedPlan ? <p className="text-[12px] text-[#52525b]">Selected plan: {selectedPlan}</p> : null}
          <label className="flex items-start gap-2 text-[12px] text-[#52525b]">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
            I agree to be contacted by Rise With Tech about my enquiry.
          </label>
          {err("consent")}
        </div>
      )}

      {status === "error" ? (
        <p className="mt-4 text-[13px] text-[#dc2626]">
          Could not send your enquiry. Please email{" "}
          <a className="underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </p>
      ) : null}

      <div className="mt-5 flex gap-2">
        {!compact && step === 2 ? (
          <button type="button" className="lp-btn lp-btn-light" onClick={() => setStep(1)}>
            Back
          </button>
        ) : null}
        <button type="submit" className="lp-btn lp-btn-dark" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : compact || step === 2 ? "Send enquiry" : "Continue"}
        </button>
      </div>
    </form>
  );
}
