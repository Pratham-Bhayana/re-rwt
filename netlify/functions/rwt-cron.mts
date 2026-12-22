/**
 * Netlify scheduled function: calls the admin cron every 10 minutes
 * (lead sync from Google Sheets / Meta, email sequences, reminders, overdue invoices).
 * Needs CRON_SECRET set in Netlify environment variables. Runs on the published deploy only.
 */
export default async () => {
  const base = process.env.URL || process.env.NEXT_PUBLIC_SITE_URL || "https://risewithtech.com";
  const secret = process.env.CRON_SECRET;
  if (!secret) return new Response("CRON_SECRET missing", { status: 500 });
  const res = await fetch(`${base}/api/cron/run`, {
    method: "POST",
    headers: { authorization: `Bearer ${secret}` },
  });
  const text = await res.text();
  console.log("[rwt-cron]", res.status, text.slice(0, 500));
  return new Response(text, { status: res.status });
};

export const config = { schedule: "*/10 * * * *" };
