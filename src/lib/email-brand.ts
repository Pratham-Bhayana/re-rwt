/**
 * Rise With Tech — branded email system.
 * Pure module (no server imports): used for real sends AND the admin live preview,
 * so what you preview is exactly what gets delivered.
 */

export const BRAND = {
  name: "Rise With Tech",
  legalName: "Rise With Tech Web Services OPC Private Limited",
  tagline: "Websites, apps and AI — engineered as one system.",
  email: "sale@risewithtech.com",
  website: "risewithtech.com",
  location: "New Delhi, India",
  ink: "#0a0a0a",
  accent: "#ff6149",
  muted: "#6b6b70",
  line: "#ececec",
  canvas: "#f2f2f3",
};

const FONT = "'Geist',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

function esc(v: string) {
  return v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Primary call-to-action: solid accent pill, full-width on phones, never underlined. */
function ctaButton(label: string, href: string) {
  return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="rwt-btn-wrap" style="margin:26px 0 10px">
  <tr>
    <td align="center" bgcolor="${BRAND.accent}" style="border-radius:14px;background:${BRAND.accent};box-shadow:0 8px 18px -6px rgba(255,97,73,0.55)">
      <a href="${href}" target="_blank" class="rwt-btn" style="display:inline-block;padding:16px 34px;font-family:${FONT};font-size:16px;font-weight:600;line-height:20px;letter-spacing:-0.1px;color:#ffffff;text-decoration:none;border-radius:14px">${label}&nbsp;&nbsp;&rarr;</a>
    </td>
  </tr>
</table>`;
}

/**
 * Turns plain/legacy links into proper CTA buttons:
 *  - older Rise With Tech button markup is re-rendered with the current button,
 *  - an unstyled link that sits alone (or at the end) of a paragraph becomes a CTA button,
 *  - any other unstyled link is shown bold in the accent colour without an underline.
 */
export function upgradeLinks(body: string) {
  let out = body.replace(
    /<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 8px"><tr>\s*<td align="center" bgcolor="#0a0a0a"[\s\S]*?<a href="([^"]*)"[^>]*>([\s\S]*?) &rarr;<\/a>[\s\S]*?<\/table>/g,
    (_, href: string, label: string) => ctaButton(label, href),
  );
  out = out.replace(/<p>([^<]*)<a href="([^"]*)"\s*>([^<]+)<\/a>([^<]*)<\/p>/gi, (_m, pre: string, href: string, label: string, post: string) => {
    if (href.startsWith("mailto:")) return _m;
    const text = `${pre}${post}`.replace(/\s+/g, " ").trim().replace(/^[.:,]+$/, "");
    const cleanLabel = label.trim().replace(/^./, (c) => c.toUpperCase());
    return `${text ? `<p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:1.65;color:#3f3f46">${text.replace(/[:\s]+$/, ":").replace(/::$/, ":")}</p>` : ""}${ctaButton(cleanLabel, href)}`;
  });
  out = out.replace(
    /<a (?![^>]*style=)([^>]*)>/gi,
    `<a $1 style="color:${BRAND.accent};font-weight:600;text-decoration:none">`,
  );
  return out;
}

/* ------------------------------ Blocks ------------------------------ */
/* Use these to build template bodies. Each returns email-safe HTML.    */

export const block = {
  eyebrow: (text: string) =>
    `<p style="margin:0 0 10px;font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${BRAND.accent}">${text}</p>`,
  heading: (text: string) =>
    `<h1 class="rwt-h1" style="margin:0 0 14px;font-family:${FONT};font-size:26px;line-height:1.25;font-weight:700;letter-spacing:-0.6px;color:${BRAND.ink}">${text}</h1>`,
  subheading: (text: string) =>
    `<h2 style="margin:26px 0 10px;font-family:${FONT};font-size:17px;line-height:1.35;font-weight:700;letter-spacing:-0.2px;color:${BRAND.ink}">${text}</h2>`,
  p: (text: string) =>
    `<p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:1.65;color:#3f3f46">${text}</p>`,
  button: (label: string, href: string) => ctaButton(label, href),
  link: (label: string, href: string) =>
    `<a href="${href}" target="_blank" style="color:${BRAND.accent};font-weight:600;text-decoration:none">${label}</a>`,
  /** Secondary outline button. */
  buttonOutline: (label: string, href: string) => `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:12px 0 8px"><tr>
  <td align="center" style="border-radius:14px;border:1.5px solid ${BRAND.ink}">
    <a href="${href}" target="_blank" class="rwt-btn-outline" style="display:inline-block;padding:14px 30px;font-family:${FONT};font-size:15px;font-weight:600;line-height:20px;color:${BRAND.ink};text-decoration:none;border-radius:14px">${label}</a>
  </td>
</tr></table>`,
  /** Grey info card with label/value rows. */
  card: (rows: [string, string][], title?: string) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0;background:#f7f7f8;border:1px solid ${BRAND.line};border-radius:14px">
  <tr><td style="padding:18px 20px">
    ${title ? `<p style="margin:0 0 10px;font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${BRAND.muted}">${title}</p>` : ""}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${rows
        .map(
          ([k, v]) => `<tr>
        <td style="padding:6px 0;font-family:${FONT};font-size:14px;color:${BRAND.muted}">${k}</td>
        <td align="right" style="padding:6px 0;font-family:${FONT};font-size:14px;font-weight:700;color:${BRAND.ink}">${v}</td>
      </tr>`,
        )
        .join("")}
    </table>
  </td></tr>
</table>`,
  /** Numbered steps (great for "what happens next"). */
  steps: (items: [string, string][]) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:18px 0">
  ${items
    .map(
      ([title, text], i) => `<tr>
    <td valign="top" width="40" style="padding:0 0 16px">
      <div style="width:28px;height:28px;border-radius:9px;background:${i === 0 ? BRAND.accent : BRAND.ink};color:#fff;font-family:${FONT};font-size:13px;font-weight:700;line-height:28px;text-align:center">${i + 1}</div>
    </td>
    <td valign="top" style="padding:3px 0 16px">
      <p style="margin:0;font-family:${FONT};font-size:15px;font-weight:700;color:${BRAND.ink}">${title}</p>
      <p style="margin:3px 0 0;font-family:${FONT};font-size:14px;line-height:1.55;color:#52525b">${text}</p>
    </td>
  </tr>`,
    )
    .join("")}
</table>`,
  /** Bulleted list with accent ticks. */
  checklist: (items: string[]) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 16px">
  ${items
    .map(
      (t) => `<tr>
    <td valign="top" width="26" style="padding:4px 0;font-family:${FONT};font-size:15px;font-weight:700;color:${BRAND.accent}">&#10003;</td>
    <td style="padding:4px 0;font-family:${FONT};font-size:15px;line-height:1.55;color:#3f3f46">${t}</td>
  </tr>`,
    )
    .join("")}
</table>`,
  /** Dark highlight banner (offers, big announcements). */
  highlight: (title: string, text: string) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0;background:${BRAND.ink};border-radius:16px">
  <tr><td style="padding:24px 24px">
    <p style="margin:0;font-family:${FONT};font-size:20px;line-height:1.3;font-weight:700;letter-spacing:-0.3px;color:#ffffff">${title}</p>
    <p style="margin:8px 0 0;font-family:${FONT};font-size:14px;line-height:1.6;color:#d4d4d8">${text}</p>
  </td></tr>
</table>`,
  /** Two-up feature tiles (stacks on mobile). */
  tiles: (items: [string, string][]) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:18px 0">
  <tr>
  ${items
    .map(
      ([t, d]) => `<td class="rwt-stack" valign="top" width="${Math.floor(100 / items.length)}%" style="padding:0 5px 10px">
      <div style="border:1px solid ${BRAND.line};border-radius:14px;padding:16px">
        <p style="margin:0;font-family:${FONT};font-size:15px;font-weight:700;color:${BRAND.ink}">${t}</p>
        <p style="margin:6px 0 0;font-family:${FONT};font-size:13.5px;line-height:1.55;color:#52525b">${d}</p>
      </div>
    </td>`,
    )
    .join("")}
  </tr>
</table>`,
  divider: () => `<div style="height:1px;background:${BRAND.line};margin:24px 0;line-height:1px;font-size:1px">&nbsp;</div>`,
  signoff: (from = "Team Rise With Tech") =>
    `<p style="margin:24px 0 0;font-family:${FONT};font-size:15px;line-height:1.6;color:#3f3f46">Warm regards,<br/><strong style="color:${BRAND.ink}">${from}</strong></p>`,
};

/* ----------------------------- Layout ------------------------------ */

export type RenderOptions = {
  body: string;
  siteUrl: string;
  preheader?: string;
  /** Set for marketing emails; shows an unsubscribe link in the footer. */
  unsubscribeUrl?: string;
  /** Override logo URLs. Use cid: values when sending so inboxes can show the logo without remote images. */
  logoSrc?: string;
  iconSrc?: string;
};

export function renderEmail({ body, siteUrl, preheader = "", unsubscribeUrl, logoSrc, iconSrc }: RenderOptions) {
  const site = siteUrl.replace(/\/$/, "");
  const headerLogo = logoSrc || `${site}/white-logo.png`;
  const footerIcon = iconSrc || `${site}/logo-icon.png`;
  const year = new Date().getFullYear();
  return `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="x-apple-disable-message-reformatting" />
<meta name="color-scheme" content="light only" />
<title>${BRAND.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  body{margin:0;padding:0;background:${BRAND.canvas};-webkit-text-size-adjust:100%}
  body,table,td,p,a,h1,h2{font-family:${FONT}}
  a{color:${BRAND.accent};text-decoration:none}
  a.rwt-btn{color:#ffffff !important;text-decoration:none !important}
  img{border:0;outline:none;text-decoration:none}
  @media only screen and (max-width:620px){
    .rwt-wrap{padding:12px 10px 24px !important}
    .rwt-pad{padding:28px 22px !important}
    .rwt-head{padding:20px 22px !important}
    .rwt-h1{font-size:22px !important}
    .rwt-stack{display:block !important;width:100% !important;padding:0 0 10px !important}
    .rwt-foot{padding:22px 18px 8px !important}
    .rwt-btn-wrap{width:100% !important}
    .rwt-btn{display:block !important;text-align:center !important;padding:17px 20px !important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${BRAND.canvas}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(preheader)}&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${BRAND.canvas}">
  <tr><td align="center" class="rwt-wrap" style="padding:32px 16px 40px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px">
      <!-- Header -->
      <tr><td class="rwt-head" bgcolor="${BRAND.ink}" style="background:${BRAND.ink};border-radius:20px 20px 0 0;padding:22px 32px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td><a href="${site}" target="_blank"><img src="${headerLogo}" alt="${BRAND.name}" height="32" style="display:block;height:32px;width:auto" /></a></td>
          <td align="right" style="font-family:${FONT};font-size:12px;color:#a1a1aa">${BRAND.website}</td>
        </tr></table>
      </td></tr>
      <tr><td style="height:3px;line-height:3px;font-size:3px;background:${BRAND.accent}">&nbsp;</td></tr>
      <!-- Body -->
      <tr><td class="rwt-pad" bgcolor="#ffffff" style="background:#ffffff;padding:36px 40px;border-left:1px solid ${BRAND.line};border-right:1px solid ${BRAND.line}">
        ${upgradeLinks(body)}
      </td></tr>
      <!-- Contact strip -->
      <tr><td bgcolor="#fafafa" style="background:#fafafa;border:1px solid ${BRAND.line};border-radius:0 0 20px 20px;padding:18px 40px" class="rwt-head">
        <p style="margin:0;font-family:${FONT};font-size:13px;line-height:1.6;color:#52525b">
          Questions? Just reply to this email or write to
          <a href="mailto:${BRAND.email}" style="color:${BRAND.ink};font-weight:700;text-decoration:none">${BRAND.email}</a>
        </p>
      </td></tr>
      <!-- Footer -->
      <tr><td class="rwt-foot" align="center" style="padding:26px 24px 8px">
        <img src="${footerIcon}" alt="" width="32" height="32" style="display:block;margin:0 auto 10px;width:32px;height:32px" />
        <p style="margin:0;font-family:${FONT};font-size:13px;font-weight:700;color:${BRAND.ink}">${BRAND.name}</p>
        <p style="margin:4px 0 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${BRAND.muted}">${BRAND.tagline}</p>
        <p style="margin:12px 0 0;font-family:${FONT};font-size:12px;line-height:1.7;color:${BRAND.muted}">
          <a href="${site}" target="_blank" style="color:${BRAND.ink};font-weight:600;text-decoration:none">Website</a> &nbsp;·&nbsp;
          <a href="${site}/services" target="_blank" style="color:${BRAND.ink};font-weight:600;text-decoration:none">Services</a> &nbsp;·&nbsp;
          <a href="${site}/contact" target="_blank" style="color:${BRAND.ink};font-weight:600;text-decoration:none">Contact</a>
        </p>
        <p style="margin:12px 0 0;font-family:${FONT};font-size:11px;line-height:1.6;color:#a1a1aa">
          &copy; ${year} ${BRAND.legalName}<br/>${BRAND.location}
        </p>
        ${
          unsubscribeUrl
            ? `<p style="margin:10px 0 0;font-family:${FONT};font-size:11px;line-height:1.6;color:#a1a1aa">You're receiving this because you enquired with ${BRAND.name}. <a href="${unsubscribeUrl}" style="color:#a1a1aa;text-decoration:underline">Unsubscribe</a></p>`
            : ""
        }
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

/* --------------------------- Variables ----------------------------- */

export const TEMPLATE_VARS: { key: string; label: string; sample: string }[] = [
  { key: "first_name", label: "First name", sample: "Asha" },
  { key: "name", label: "Full name", sample: "Asha Mehta" },
  { key: "company", label: "Company", sample: "Northwind Foods" },
  { key: "services", label: "Services", sample: "Website, SEO" },
  { key: "book_call_link", label: "Book-a-call link", sample: "https://risewithtech.com/contact" },
  { key: "proposal_link", label: "Proposal link", sample: "https://risewithtech.com/p/sample" },
  { key: "proposal_number", label: "Proposal no.", sample: "RWT-P-0012" },
  { key: "invoice_link", label: "Invoice link", sample: "https://risewithtech.com/i/sample" },
  { key: "invoice_number", label: "Invoice no.", sample: "RWT/2026-27/014" },
];

export const SAMPLE_VARS: Record<string, string> = Object.fromEntries(TEMPLATE_VARS.map((v) => [v.key, v.sample]));

export function fillVars(template: string, vars: Record<string, string>) {
  return template.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (_, key: string) => esc(vars[key] ?? ""));
}

/** Render a stored template with sample data — used by the admin preview. */
export function previewEmail(opts: { html: string; preheader?: string; marketing?: boolean; siteUrl: string; vars?: Record<string, string> }) {
  const vars = { ...SAMPLE_VARS, ...(opts.vars || {}) };
  return renderEmail({
    body: fillVars(opts.html, vars),
    preheader: fillVars(opts.preheader || "", vars),
    siteUrl: opts.siteUrl,
    unsubscribeUrl: opts.marketing ? "#unsubscribe" : undefined,
  });
}
