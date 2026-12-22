import { jsonError, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { pdfResponse, quotationData } from "@/lib/doc-data";
import { quotationPdf } from "@/lib/pdf";

export async function GET(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("proposals");
    const { id } = await ctx.params;
    const data = await quotationData(id);
    if (!data) return jsonError("Quotation not found.", 404);
    const inline = new URL(request.url).searchParams.get("view") === "1";
    return pdfResponse(await quotationPdf(data), `Quotation ${data.number} - ${data.client.name}`, inline);
  } catch (error) {
    return publicError(error);
  }
}
