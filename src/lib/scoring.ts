export const SCORE_RULES = {
  budget: {
    "Under ₹25,000": 8,
    "₹25,000–₹75,000": 16,
    "₹75,000–₹2,50,000": 24,
    "₹2,50,000+": 32,
    "Not sure yet": 6,
  } as Record<string, number>,
  timeline: {
    ASAP: 20,
    "Within 1 month": 14,
    "1–3 months": 8,
    "Just exploring": 3,
  } as Record<string, number>,
  source: {
    full_form: 12,
    quick_popup: 6,
    manual: 8,
    import: 4,
    meta_ads: 10,
  } as Record<string, number>,
  perService: 4,
  hasCompany: 8,
};

export function scoreLead(input: {
  budget?: string;
  timeline?: string;
  source?: string;
  services?: string[];
  company?: string;
}) {
  let score = 0;
  score += SCORE_RULES.budget[input.budget || ""] ?? budgetFallback(input.budget || "");
  score += SCORE_RULES.timeline[input.timeline || ""] ?? timelineFallback(input.timeline || "");
  score += SCORE_RULES.source[input.source || ""] || 0;
  score += Math.min(5, input.services?.length || 0) * SCORE_RULES.perService;
  if (input.company?.trim()) score += SCORE_RULES.hasCompany;
  return score;
}

/** Free-text budgets (e.g. Meta form answers like "Rs 20,000 to 40,000"). */
function budgetFallback(budget: string) {
  const nums = (budget.match(/\d[\d,]*/g) || []).map((n) => Number(n.replace(/,/g, ""))).filter((n) => n >= 1000);
  if (!nums.length) return 0;
  const top = Math.max(...nums);
  if (top < 25000) return 8;
  if (top < 75000) return 16;
  if (top < 250000) return 24;
  return 32;
}

/** Free-text timelines (e.g. "Within 1 week", "Within 3 to 4 weeks"). */
function timelineFallback(timeline: string) {
  const t = timeline.toLowerCase();
  if (!t) return 0;
  if (/asap|immediate|urgent|1 week|2 week|this week/.test(t)) return 20;
  if (/week|1 month|within a month/.test(t)) return 14;
  if (/month/.test(t)) return 8;
  if (/explor|not sure/.test(t)) return 3;
  return 6;
}
