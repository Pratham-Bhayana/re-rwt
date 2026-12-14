import { z } from "zod";
import { LEAD_BUDGETS, LEAD_SERVICES, LEAD_SOURCES as HEARD_FROM, LEAD_TIMELINES, QUICK_NEEDS } from "@/data/lead-form";
import { LEAD_STAGES, LOST_REASONS, ROLES } from "@/lib/constants";
import { isValidIndianMobile, normalizePhone } from "@/lib/lead";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const forgotSchema = z.object({
  email: z.string().email(),
});

export const resetSchema = z.object({
  token: z.string().min(16),
  password: z.string().min(8),
});

export const inviteAcceptSchema = z.object({
  token: z.string().min(16),
  name: z.string().min(2),
  password: z.string().min(8),
});

const phoneField = z
  .string()
  .min(8)
  .transform((v) => normalizePhone(v))
  .refine((v) => v.length >= 8 && v.length <= 15, "Enter a valid phone number.");

export const publicLeadSchema = z
  .object({
    variant: z.enum(["full", "compact", "quick"]).default("full"),
    fullName: z.string().trim().min(2),
    phone: phoneField,
    whatsapp: z.boolean().optional().default(false),
    email: z.string().trim().email().optional().or(z.literal("")),
    company: z.string().trim().optional().default(""),
    services: z.array(z.string()).optional().default([]),
    need: z.string().optional().default(""),
    budget: z.string().optional().default(""),
    timeline: z.string().optional().default(""),
    details: z.string().optional().default(""),
    heardFrom: z.string().optional().default(""),
    consent: z.boolean().optional().default(false),
    selectedPlan: z.string().optional().default(""),
    preferredDate: z.string().optional().default(""),
    preferredTime: z.string().optional().default(""),
    utm_source: z.string().optional().default(""),
    utm_medium: z.string().optional().default(""),
    utm_campaign: z.string().optional().default(""),
    utm_term: z.string().optional().default(""),
    utm_content: z.string().optional().default(""),
    pageUrl: z.string().optional().default(""),
    referrer: z.string().optional().default(""),
    landingPage: z.string().optional().default(""),
    renderedAt: z.number().optional(),
    botField: z.string().optional().default(""),
    honeypot: z.string().optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.variant === "quick") {
      if (!isValidIndianMobile(data.phone) && data.phone.length < 10) {
        ctx.addIssue({ code: "custom", path: ["phone"], message: "Enter a valid phone number." });
      }
      if (data.need && !QUICK_NEEDS.includes(data.need as (typeof QUICK_NEEDS)[number])) {
        ctx.addIssue({ code: "custom", path: ["need"], message: "Pick what you need." });
      }
      if (!data.need && !data.services.length) {
        ctx.addIssue({ code: "custom", path: ["need"], message: "Pick what you need." });
      }
      return;
    }

    if (!(isValidIndianMobile(data.phone) || (data.phone.length >= 8 && data.phone.length <= 15))) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "Enter a valid phone number." });
    }
    if (!data.email) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Enter a work email." });
    }
    if (!data.services.length) {
      ctx.addIssue({ code: "custom", path: ["services"], message: "Pick at least one service." });
    }
    if (data.services.some((s) => !LEAD_SERVICES.includes(s as (typeof LEAD_SERVICES)[number]))) {
      ctx.addIssue({ code: "custom", path: ["services"], message: "Pick services from the list." });
    }
    if (data.budget && !LEAD_BUDGETS.includes(data.budget as (typeof LEAD_BUDGETS)[number])) {
      ctx.addIssue({ code: "custom", path: ["budget"], message: "Choose a budget range." });
    }
    if (data.timeline && !LEAD_TIMELINES.includes(data.timeline as (typeof LEAD_TIMELINES)[number])) {
      ctx.addIssue({ code: "custom", path: ["timeline"], message: "Choose a timeline." });
    }
    if (data.heardFrom && !HEARD_FROM.includes(data.heardFrom as (typeof HEARD_FROM)[number])) {
      ctx.addIssue({ code: "custom", path: ["heardFrom"], message: "Choose how you heard about us." });
    }
    if (!data.consent) {
      ctx.addIssue({ code: "custom", path: ["consent"], message: "Please agree to be contacted." });
    }
  });

export const trackSchema = z.object({
  events: z
    .array(
      z.object({
        type: z.enum([
          "page_view",
          "form_view",
          "form_submit",
          "popup_view",
          "popup_close",
          "popup_submit",
          "cta_click",
        ]),
        path: z.string().optional().default("/"),
        sessionId: z.string().min(8),
        visitorId: z.string().min(8),
        referrer: z.string().optional().default(""),
        utm: z
          .object({
            source: z.string().optional(),
            medium: z.string().optional(),
            campaign: z.string().optional(),
            term: z.string().optional(),
            content: z.string().optional(),
          })
          .optional(),
        device: z.enum(["mobile", "tablet", "desktop"]).optional(),
        meta: z.record(z.string(), z.unknown()).optional(),
      }),
    )
    .max(25),
});

export const leadPatchSchema = z.object({
  stage: z.enum(LEAD_STAGES).optional(),
  lostReason: z.enum(LOST_REASONS).optional(),
  assignedTo: z.string().nullable().optional(),
  tags: z.array(z.string()).optional(),
  nextFollowUpAt: z.string().nullable().optional(),
  score: z.number().optional(),
});

export const inviteUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(ROLES),
});
