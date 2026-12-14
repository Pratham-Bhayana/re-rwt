const VISITOR = "rwt-vid";
const SESSION = "rwt-sid";
const SESSION_AT = "rwt-sid-at";
const QUEUE = "rwt-track-q";

type TrackEvent = {
  type:
    | "page_view"
    | "form_view"
    | "form_submit"
    | "popup_view"
    | "popup_close"
    | "popup_submit"
    | "cta_click";
  path?: string;
  meta?: Record<string, unknown>;
};

function id() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function visitorId() {
  let value = localStorage.getItem(VISITOR);
  if (!value) {
    value = id();
    localStorage.setItem(VISITOR, value);
  }
  return value;
}

function sessionId() {
  const now = Date.now();
  const last = Number(sessionStorage.getItem(SESSION_AT) || 0);
  let value = sessionStorage.getItem(SESSION);
  if (!value || now - last > 30 * 60 * 1000) {
    value = id();
    sessionStorage.setItem(SESSION, value);
  }
  sessionStorage.setItem(SESSION_AT, String(now));
  return value;
}

function device() {
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function utm() {
  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get("utm_source") || "",
    medium: params.get("utm_medium") || "",
    campaign: params.get("utm_campaign") || "",
    term: params.get("utm_term") || "",
    content: params.get("utm_content") || "",
  };
}

let timer: number | null = null;
const pending: TrackEvent[] = [];

function flush() {
  if (!pending.length) return;
  const events = pending.splice(0, pending.length).map((event) => ({
    ...event,
    path: event.path || window.location.pathname,
    sessionId: sessionId(),
    visitorId: visitorId(),
    referrer: document.referrer || "",
    utm: utm(),
    device: device(),
  }));
  const body = JSON.stringify({ events });
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/public/track", new Blob([body], { type: "application/json" }));
  } else {
    fetch("/api/public/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(
      () => undefined,
    );
  }
}

export function track(event: TrackEvent) {
  if (typeof window === "undefined") return;
  pending.push(event);
  if (timer) window.clearTimeout(timer);
  timer = window.setTimeout(flush, 400);
}

export function fireLeadPixels() {
  const w = window as Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
  try {
    w.gtag?.("event", "generate_lead");
  } catch {
    /* ignore */
  }
  try {
    w.fbq?.("track", "Lead");
  } catch {
    /* ignore */
  }
}

export function bindCtaTracking() {
  const onClick = (e: MouseEvent) => {
    const target = (e.target as HTMLElement | null)?.closest("[data-track]") as HTMLElement | null;
    if (!target) return;
    track({ type: "cta_click", meta: { name: target.dataset.track } });
  };
  document.addEventListener("click", onClick);
  window.addEventListener("pagehide", flush);
  return () => {
    document.removeEventListener("click", onClick);
    window.removeEventListener("pagehide", flush);
  };
}

void QUEUE;
