import {
  LEAD_BUDGETS,
  LEAD_SERVICES,
  LEAD_SOURCES,
  LEAD_TIME_SLOTS,
  LEAD_TIMELINES,
  QUICK_NEEDS,
  type LeadPayload,
} from "@/data/lead-form";

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) return digits.slice(2);
  if (digits.startsWith("0") && digits.length === 11) return digits.slice(1);
  return digits;
}

export function isValidIndianMobile(raw: string) {
  return /^[6-9]\d{9}$/.test(normalizePhone(raw));
}

export function parseLeadPayload(input: Record<string, unknown>): { data?: LeadPayload; errors: Record<string, string> } {
  const str = (k: string) => String(input[k] ?? "").trim();
  const services = Array.isArray(input.services)
    ? input.services.map((s) => String(s).trim()).filter(Boolean)
    : str("services")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

  const errors: Record<string, string> = {};
  const fullName = str("fullName");
  const phone = normalizePhone(str("phone"));
  const email = str("email");
  const consent = input.consent === true || input.consent === "true" || input.consent === "on" || input.consent === "yes";

  if (fullName.length < 2) errors.fullName = "Enter your full name.";
  if (!isValidIndianMobile(phone)) errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid work email.";
  if (!services.length) errors.services = "Pick at least one service.";
  if (services.some((s) => !LEAD_SERVICES.includes(s as (typeof LEAD_SERVICES)[number]))) {
    errors.services = "Pick services from the list.";
  }
  const budget = str("budget");
  if (budget && !LEAD_BUDGETS.includes(budget as (typeof LEAD_BUDGETS)[number])) errors.budget = "Choose a budget range.";
  const timeline = str("timeline");
  if (timeline && !LEAD_TIMELINES.includes(timeline as (typeof LEAD_TIMELINES)[number])) errors.timeline = "Choose a timeline.";
  const source = str("source");
  if (source && !LEAD_SOURCES.includes(source as (typeof LEAD_SOURCES)[number])) errors.source = "Choose how you heard about us.";
  if (!consent) errors.consent = "Please agree to be contacted about this enquiry.";
  const preferredDate = str("preferredDate");
  const preferredTime = str("preferredTime");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) errors.preferredDate = "Pick a preferred date.";
  if (!LEAD_TIME_SLOTS.includes(preferredTime as (typeof LEAD_TIME_SLOTS)[number])) {
    errors.preferredTime = "Pick a preferred time.";
  }

  if (Object.keys(errors).length) return { errors };

  return {
    errors,
    data: {
      fullName,
      phone: `+91${phone}`,
      whatsapp: input.whatsapp === true || input.whatsapp === "true" || input.whatsapp === "on" || input.whatsapp === "yes",
      email,
      company: str("company"),
      services,
      budget,
      timeline,
      details: str("details"),
      source,
      preferredDate,
      preferredTime,
      consent: true,
      utm_source: str("utm_source"),
      utm_medium: str("utm_medium"),
      utm_campaign: str("utm_campaign"),
      utm_term: str("utm_term"),
      utm_content: str("utm_content"),
      pageUrl: str("pageUrl"),
      referrer: str("referrer"),
      landingPage: str("landingPage"),
      leadTag: "Full form",
    },
  };
}

export function parseQuickLeadPayload(input: Record<string, unknown>): { data?: LeadPayload; errors: Record<string, string> } {
  const str = (k: string) => String(input[k] ?? "").trim();
  const errors: Record<string, string> = {};
  const fullName = str("fullName") || str("name");
  const phone = normalizePhone(str("phone"));
  const email = str("email");
  const need = str("need") || (Array.isArray(input.services) ? String(input.services[0] ?? "") : str("services"));

  if (fullName.length < 2) errors.fullName = "Enter your name.";
  if (!isValidIndianMobile(phone)) errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (email && !EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (!QUICK_NEEDS.includes(need as (typeof QUICK_NEEDS)[number])) errors.need = "Pick what you need.";

  if (Object.keys(errors).length) return { errors };

  return {
    errors,
    data: {
      fullName,
      phone: `+91${phone}`,
      whatsapp: input.whatsapp === true || input.whatsapp === "true" || input.whatsapp === "on" || input.whatsapp === "yes",
      email,
      company: "",
      services: [need],
      budget: "",
      timeline: "",
      details: "Quick popup callback request",
      source: "",
      preferredDate: "",
      preferredTime: "",
      consent: true,
      utm_source: str("utm_source"),
      utm_medium: str("utm_medium"),
      utm_campaign: str("utm_campaign"),
      utm_term: str("utm_term"),
      utm_content: str("utm_content"),
      pageUrl: str("pageUrl"),
      referrer: str("referrer"),
      landingPage: str("landingPage"),
      leadTag: "Quick popup",
    },
  };
}
