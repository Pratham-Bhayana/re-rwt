import { jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { ProductPackage } from "@/models/ProductPackage";

export async function GET() {
  try {
    await requireArea("proposals");
    const items = await ProductPackage.find({ active: true }).sort({ rate: 1 }).lean();
    return jsonOk({ items });
  } catch (error) {
    return publicError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireArea("proposals");
    const body = await readJson(request);
    const item = await ProductPackage.findOneAndUpdate(
      { name: String(body.name || "") },
      { name: body.name, rate: Number(body.rate || 0), unit: body.unit || "project", active: true },
      { upsert: true, new: true },
    );
    return jsonOk({ item });
  } catch (error) {
    return publicError(error);
  }
}
