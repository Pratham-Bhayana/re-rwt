import { UTM_KEYS } from "@/data/lead-form";

const ATTR_KEY = "rwt-attr";

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  landingPage: string;
  referrer: string;
  pageUrl: string;
};

export function captureAttribution(): Attribution {
  const empty: Attribution = {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    landingPage: "",
    referrer: "",
    pageUrl: "",
  };
  if (typeof window === "undefined") return empty;

  let stored = empty;
  try {
    stored = { ...empty, ...JSON.parse(sessionStorage.getItem(ATTR_KEY) || "{}") };
  } catch {
    stored = empty;
  }

  const params = new URLSearchParams(window.location.search);
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) stored[key] = value;
  }
  if (!stored.landingPage) stored.landingPage = window.location.href;
  if (!stored.referrer) stored.referrer = document.referrer || "";
  sessionStorage.setItem(ATTR_KEY, JSON.stringify(stored));

  return {
    ...stored,
    pageUrl: window.location.href,
    referrer: document.referrer || stored.referrer,
  };
}
