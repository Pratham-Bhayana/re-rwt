export const LEAD_FORM_NAME = "rwt-lead";

export const LEAD_SERVICES = [
  "Website",
  "Custom software",
  "AI & automation",
  "Mobile app",
  "ERP system",
  "Admin panel",
  "FinTech platform",
  "Branding",
  "Growth marketing (SEO & campaigns)",
  "Hosting & care",
] as const;

export const LEAD_BUDGETS = [
  "Under ₹25,000",
  "₹25,000–₹75,000",
  "₹75,000–₹2,50,000",
  "₹2,50,000+",
  "Not sure yet",
] as const;

export const LEAD_TIMELINES = ["ASAP", "Within 1 month", "1–3 months", "Just exploring"] as const;

export const LEAD_SOURCES = ["Google", "Instagram", "LinkedIn", "Referral", "Other"] as const;

export const LEAD_TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
] as const;

export const QUICK_NEEDS = [
  "Website",
  "Mobile app",
  "Custom software",
  "AI & automation",
  "Marketing & SEO",
  "Other",
] as const;

export const LEAD_TAGS = ["Quick popup", "Full form"] as const;

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type LeadPayload = {
  fullName: string;
  phone: string;
  whatsapp: boolean;
  email: string;
  company: string;
  services: string[];
  budget: string;
  timeline: string;
  details: string;
  source: string;
  preferredDate: string;
  preferredTime: string;
  consent: boolean;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  pageUrl: string;
  referrer: string;
  landingPage: string;
  leadTag: (typeof LEAD_TAGS)[number];
};
