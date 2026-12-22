import { jsonError, publicError } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { invoiceData, pdfResponse } from "@/lib/doc-data";
import { invoicePdf } from "@/lib/pdf";

export async function GET(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    await requireArea("invoices");
    const { id } = await ctx.params;
    const data = await invoiceData(id);
    if (!data) return jsonError("Invoice not found.", 404);
    const inline = new URL(request.url).searchParams.get("view") === "1";
    return pdfResponse(await invoicePdf(data), `Invoice ${data.number} - ${data.client.name}`, inline);
  } catch (error) {
    return publicError(error);
  }
}
