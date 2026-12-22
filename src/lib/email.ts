import { join } from "path";
import nodemailer, { type Transporter } from "nodemailer";
import { connectDb } from "@/lib/db";
import { escapeHtml } from "@/lib/format";
import { siteUrl, signUnsubscribe } from "@/lib/tokens";
import { renderEmail } from "@/lib/email-brand";
import { EmailLog } from "@/models/EmailLog";
import { Unsubscribe } from "@/models/Unsubscribe";

const LOGO_CID = "rwt-white-logo";
const ICON_CID = "rwt-logo-icon";

export type SendMailInput = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  templateId?: string;
  leadId?: string;
  clientId?: string;
  campaignId?: string;
  sequenceId?: string;
  marketing?: boolean;
  /** Inbox preview text shown after the subject. */
  preheader?: string;
  /** Extra files, e.g. the invoice or receipt PDF. */
  attachments?: { filename: string; content: Buffer | Uint8Array; contentType?: string }[];
};

function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.EMAIL_FROM);
}

let cachedTransport: Transporter | null = null;

function transporter() {
  if (cachedTransport) return cachedTransport;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  cachedTransport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    pool: true,
    maxConnections: 3,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  return cachedTransport;
}

function brandAttachments() {
  return [
    {
      filename: "white-logo.png",
      path: join(process.cwd(), "public/white-logo.png"),
      cid: LOGO_CID,
    },
    {
      filename: "logo-icon.png",
      path: join(process.cwd(), "public/logo-icon.png"),
      cid: ICON_CID,
    },
  ];
}

export function unsubscribeUrl(email: string) {
  return `${siteUrl()}/unsubscribe?token=${signUnsubscribe(email)}`;
}

/** Wraps a template body in the Rise With Tech branded layout (shared with the admin preview). */
export function wrapEmail(body: string, email: string, marketing: boolean, preheader = "") {
  return renderEmail({
    body,
    preheader,
    siteUrl: siteUrl(),
    unsubscribeUrl: marketing ? unsubscribeUrl(email) : undefined,
    logoSrc: `cid:${LOGO_CID}`,
    iconSrc: `cid:${ICON_CID}`,
  });
}

export function applyVars(template: string, vars: Record<string, string>) {
  return template.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (_, key: string) => {
    const value = vars[key] ?? "";
    return escapeHtml(value);
  });
}

export async function sendMail(input: SendMailInput) {
  await connectDb();
  const to = input.to.trim().toLowerCase();
  if (!to) return { ok: false, error: "Missing recipient" };

  if (input.marketing) {
    const blocked = await Unsubscribe.findOne({ email: to }).lean();
    if (blocked) {
      await EmailLog.create({
        to,
        subject: input.subject,
        templateId: input.templateId,
        lead: input.leadId,
        client: input.clientId,
        campaign: input.campaignId,
        sequence: input.sequenceId,
        status: "unsubscribed",
        marketing: true,
      });
      return { ok: false, error: "unsubscribed" };
    }
  }

  const html = wrapEmail(input.html, to, Boolean(input.marketing), input.preheader || "");
  const log = await EmailLog.create({
    to,
    subject: input.subject,
    templateId: input.templateId,
    lead: input.leadId,
    client: input.clientId,
    campaign: input.campaignId,
    sequence: input.sequenceId,
    status: smtpConfigured() ? "queued" : "skipped",
    marketing: Boolean(input.marketing),
  });

  if (!smtpConfigured()) {
    return { ok: true, skipped: true, logId: String(log._id) };
  }

  try {
    const info = await transporter().sendMail({
      from: {
        name: process.env.EMAIL_FROM_NAME || "Rise With Tech",
        address: process.env.EMAIL_FROM as string,
      },
      to,
      subject: input.subject,
      html,
      replyTo: input.replyTo || process.env.EMAIL_FROM,
      attachments: [
        ...brandAttachments(),
        ...(input.attachments || []).map((a) => ({ ...a, content: Buffer.from(a.content) })),
      ],
    });
    log.status = "sent";
    log.sendgridMessageId = info.messageId;
    await log.save();
    return { ok: true, logId: String(log._id), messageId: info.messageId };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Send failed";
    log.status = "error";
    log.error = message;
    await log.save();
    console.error("[email]", message);
    return { ok: false, error: message, logId: String(log._id) };
  }
}

export { escapeHtml };
