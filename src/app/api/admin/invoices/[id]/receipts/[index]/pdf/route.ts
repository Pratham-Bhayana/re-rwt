import { jsonError, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { pdfResponse, receiptData } from "@/lib/doc-data";
import { receiptPdf } from "@/lib/pdf";

export async function GET(request: Request, ctx: { params: Promise<{ id: string; index: string }> }) {
  try {
    await requireArea("invoices");
    const { id, index } = await ctx.params;
    const data = await receiptData(id, Number(index));
    if (!data) return jsonError("Payment not found.", 404);
    const inline = new URL(request.url).searchParams.get("view") === "1";
    return pdfResponse(await receiptPdf(data), `Receipt ${data.number} - ${data.client.name}`, inline);
  } catch (error) {
    return publicError(error);
  }
}
