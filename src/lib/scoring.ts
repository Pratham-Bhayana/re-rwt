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
  score += SCORE_RULES.budget[input.budget || ""] || 0;
  score += SCORE_RULES.timeline[input.timeline || ""] || 0;
  score += SCORE_RULES.source[input.source || ""] || 0;
  score += Math.min(5, input.services?.length || 0) * SCORE_RULES.perService;
  if (input.company?.trim()) score += SCORE_RULES.hasCompany;
  return score;
}
