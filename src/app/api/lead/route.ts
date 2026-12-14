import { POST as publicLeads } from "@/app/api/public/leads/route";

export async function POST(request: Request) {
  const body = await request.clone().json().catch(() => ({}));
  const variant =
    String((body as { leadTag?: string; variant?: string }).variant || "") ||
    (String((body as { leadTag?: string }).leadTag || "") === "Quick popup" ? "quick" : "full");
  const next = new Request(request.url, {
    method: "POST",
    headers: request.headers,
    body: JSON.stringify({ ...(body as object), variant }),
  });
  return publicLeads(next);
}
