export const SESSION_COOKIE = "rwt_admin";
export const SESSION_DAYS = 7;
export const IST = "Asia/Kolkata";

export const ROLES = ["admin", "sales", "marketing"] as const;
export type Role = (typeof ROLES)[number];

export const LEAD_STAGES = [
  "new",
  "contacted",
  "qualified",
  "proposal_sent",
  "negotiation",
  "won",
  "lost",
] as const;
export type LeadStage = (typeof LEAD_STAGES)[number];

export const LEAD_SOURCES = ["full_form", "quick_popup", "manual", "import", "meta_ads"] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

export const LOST_REASONS = [
  "Budget",
  "Timing",
  "Went with competitor",
  "No response",
  "Not a fit",
  "Other",
] as const;

export const ACTIVITY_TYPES = [
  "note",
  "call",
  "email_sent",
  "email_opened",
  "stage_change",
  "assigned",
  "proposal_sent",
  "proposal_viewed",
  "proposal_accepted",
  "invoice_sent",
  "payment",
  "created",
] as const;

export const PROJECT_STATUSES = ["not_started", "in_progress", "on_hold", "completed"] as const;
export const PROPOSAL_STATUSES = ["draft", "sent", "viewed", "accepted", "declined", "expired"] as const;
export const INVOICE_STATUSES = [
  "draft",
  "sent",
  "partially_paid",
  "paid",
  "overdue",
  "cancelled",
] as const;

export const ANALYTICS_TYPES = [
  "page_view",
  "form_view",
  "form_submit",
  "popup_view",
  "popup_close",
  "popup_submit",
  "cta_click",
] as const;

export const DEFAULT_PACKAGES = [
  { name: "Starter Website", rate: 25000, unit: "project" },
  { name: "Growth Website", rate: 75000, unit: "project" },
  { name: "Business Website Suite", rate: 250000, unit: "project" },
  { name: "Care plan", rate: 25000, unit: "month" },
] as const;

/** Where a lead came from, for the "All / Meta ads / Website / Imported / Manual" tabs. */
export const LEAD_ORIGINS = {
  meta: ["meta_ads"],
  website: ["full_form", "quick_popup"],
  import: ["import"],
  manual: ["manual"],
} as const;
export type LeadOrigin = keyof typeof LEAD_ORIGINS;

export const LEAD_SYNC_KINDS = ["google_sheet", "sheet_push", "meta_api"] as const;
export type LeadSyncKind = (typeof LEAD_SYNC_KINDS)[number];

export const PAYMENT_METHODS = ["UPI", "Bank transfer", "Cash", "Cheque", "Card", "Other"] as const;
