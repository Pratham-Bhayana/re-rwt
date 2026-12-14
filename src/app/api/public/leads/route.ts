import { after, NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { followUpLead, ingestLead } from "@/lib/ingest-lead";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { publicLeadSchema } from "@/lib/schemas";
import { Lead } from "@/models/Lead";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const honeypot = String(body.botField || body.honeypot || "").trim();
  if (honeypot) return NextResponse.json({ ok: true });

  const renderedAt = Number(body.renderedAt || 0);
  if (renderedAt && Date.now() - renderedAt < 3000) {
    return NextResponse.json({ ok: false, error: "Please wait a moment and try again." }, { status: 400 });
  }

  const ip = clientIp(request);
  const limited = rateLimit(`lead:${ip}`, 5, 10 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json({ ok: false, error: "Too many enquiries. Try again shortly." }, { status: 429 });
  }

  const parsed = publicLeadSchema.safeParse({
    ...body,
    whatsapp: body.whatsapp === true || body.whatsapp === "true" || body.whatsapp === "on" || body.whatsapp === "yes",
    consent: body.consent === true || body.consent === "true" || body.consent === "on" || body.consent === "yes",
    services: Array.isArray(body.services)
      ? body.services
      : String(body.services || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  try {
    await connectDb();
    const data = parsed.data;
    const services =
      data.variant === "quick"
        ? [data.need || data.services[0] || "Other"].filter(Boolean)
        : data.services;
    const source = data.variant === "quick" ? "quick_popup" : "full_form";
    const phone = data.phone.startsWith("+") ? data.phone : `+91${data.phone.replace(/\D/g, "").slice(-10)}`;
    const recent = await Lead.findOne({
      phone,
      source,
      createdAt: { $gte: new Date(Date.now() - 2 * 60 * 1000) },
    })
      .sort({ createdAt: -1 })
      .select("_id")
      .lean();
    if (recent) return NextResponse.json({ ok: true, id: String(recent._id), duplicate: true });

    const result = await ingestLead({
      name: data.fullName,
      phone: data.phone,
      whatsappOk: Boolean(data.whatsapp),
      email: data.email || "",
      company: data.company || "",
      services,
      budget: data.budget || "",
      timeline: data.timeline || "",
      details: data.details || (data.variant === "quick" ? "Quick popup callback request" : ""),
      heardFrom: data.heardFrom || "",
      consent: data.variant === "quick" ? true : Boolean(data.consent),
      selectedPlan: data.selectedPlan,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      source,
      utm: {
        source: data.utm_source,
        medium: data.utm_medium,
        campaign: data.utm_campaign,
        term: data.utm_term,
        content: data.utm_content,
      },
      landingPage: data.landingPage,
      pageUrl: data.pageUrl,
      referrer: data.referrer,
      ip,
      userAgent: request.headers.get("user-agent") || "",
    });
    after(() => {
      void followUpLead(result).catch((error) => console.error("[public/leads follow-up]", error));
    });
    return NextResponse.json({ ok: true, id: String(result.lead._id) });
  } catch (error) {
    console.error("[public/leads]", error);
    return NextResponse.json(
      { ok: false, error: "Could not save your enquiry. Email sale@risewithtech.com." },
      { status: 502 },
    );
  }
}
