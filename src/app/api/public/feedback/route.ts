import { after, NextResponse } from "next/server";
import { z } from "zod";
import { connectDb } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { notifyAdminsAndSales } from "@/lib/notify";
import { Feedback } from "@/models/Feedback";

const feedbackSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  business: z.string().trim().max(160).optional().default(""),
  rating: z.number().int().min(1, "Pick a rating.").max(5, "Pick a rating."),
  message: z.string().trim().min(5, "Tell us a little more.").max(3000),
  pageUrl: z.string().max(500).optional().default(""),
  renderedAt: z.number().optional(),
  botField: z.string().optional().default(""),
});

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (String(body.botField || "").trim()) return NextResponse.json({ ok: true });

  const renderedAt = Number(body.renderedAt || 0);
  if (renderedAt && Date.now() - renderedAt < 2000) {
    return NextResponse.json({ ok: false, error: "Please wait a moment and try again." }, { status: 400 });
  }

  const ip = clientIp(request);
  const limited = rateLimit(`feedback:${ip}`, 5, 10 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Try again shortly." }, { status: 429 });
  }

  const parsed = feedbackSchema.safeParse({ ...body, rating: Number(body.rating) });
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

    const recent = await Feedback.findOne({
      email: data.email.toLowerCase(),
      message: data.message,
      createdAt: { $gte: new Date(Date.now() - 2 * 60 * 1000) },
    })
      .select("_id")
      .lean();
    if (recent) return NextResponse.json({ ok: true, id: String(recent._id), duplicate: true });

    const item = await Feedback.create({
      name: data.name,
      email: data.email,
      business: data.business,
      rating: data.rating,
      message: data.message,
      pageUrl: data.pageUrl,
      ip,
      userAgent: request.headers.get("user-agent") || "",
    });

    after(() => {
      void notifyAdminsAndSales({
        type: "feedback",
        title: `New feedback (${data.rating}/5): ${data.name}${data.business ? ` · ${data.business}` : ""}`,
        link: "/admin/feedback",
      }).catch((error) => console.error("[public/feedback notify]", error));
    });

    return NextResponse.json({ ok: true, id: String(item._id) });
  } catch (error) {
    console.error("[public/feedback]", error);
    return NextResponse.json(
      { ok: false, error: "Could not save your feedback. Email sale@risewithtech.com." },
      { status: 502 },
    );
  }
}
