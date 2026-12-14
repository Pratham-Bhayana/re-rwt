import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { trackSchema } from "@/lib/schemas";
import { AnalyticsEvent } from "@/models/AnalyticsEvent";

const BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|whatsapp|preview/i;

function deviceFromUa(ua: string, hinted?: string) {
  if (hinted === "mobile" || hinted === "tablet" || hinted === "desktop") return hinted;
  if (/ipad|tablet/i.test(ua)) return "tablet";
  if (/mobi|iphone|android/i.test(ua)) return "mobile";
  return "desktop";
}

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") || "";
  if (BOT.test(ua)) return NextResponse.json({ ok: true, ignored: true });

  const ip = clientIp(request);
  const limited = rateLimit(`track:${ip}`, 60, 60 * 1000);
  if (!limited.ok) return NextResponse.json({ ok: true });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = trackSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });

  try {
    await connectDb();
    const country =
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      request.headers.get("x-country") ||
      "";
    await AnalyticsEvent.insertMany(
      parsed.data.events.map((event) => ({
        type: event.type,
        path: event.path || "/",
        sessionId: event.sessionId,
        visitorId: event.visitorId,
        referrer: event.referrer || "",
        utm: event.utm || {},
        device: deviceFromUa(ua, event.device),
        country,
        meta: event.meta || {},
        timestamp: new Date(),
      })),
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[track]", error);
    return NextResponse.json({ ok: true });
  }
}
