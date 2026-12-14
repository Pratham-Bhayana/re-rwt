import { jsonError, jsonOk, parseListParams, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { Client } from "@/models/Client";

export async function GET(request: Request) {
  try {
    const { session } = await requireArea("clients");
    const url = new URL(request.url);
    const { page, limit, skip, q, sort, dir } = parseListParams(url);
    const filter: Record<string, unknown> = {};
    if (session.role === "sales") filter.assignedTo = session.sub;
    if (q) filter.$or = [{ name: new RegExp(q, "i") }, { email: new RegExp(q, "i") }, { company: new RegExp(q, "i") }, { phone: new RegExp(q, "i") }];
    const [items, total] = await Promise.all([
      Client.find(filter).sort({ [sort === "name" ? "name" : "createdAt"]: dir }).skip(skip).limit(limit).lean(),
      Client.countDocuments(filter),
    ]);
    return jsonOk({ items, total, page, limit });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("clients");
    const body = await readJson(request);
    const name = String(body.name || "").trim();
    if (!name) return jsonError("Name is required.");
    const item = await Client.create({ ...body, name, assignedTo: session.sub });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
