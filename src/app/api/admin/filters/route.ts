import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { SavedFilter } from "@/models/SavedFilter";

export async function GET() {
  try {
    const { session } = await requireArea("leads");
    const items = await SavedFilter.find({ user: session.sub }).sort({ createdAt: -1 }).lean();
    return jsonOk({ items });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { session } = await requireArea("leads");
    const body = await readJson(request);
    const name = String(body.name || "").trim();
    if (!name) return jsonError("Name is required.");
    const item = await SavedFilter.create({ user: session.sub, name, query: body.query || {} });
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
