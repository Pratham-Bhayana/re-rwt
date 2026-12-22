import { jsonError, jsonOk, publicError, readJson } from "@/lib/api";
import { requireArea } from "@/lib/admin-guard";
import { emailReceipt } from "@/lib/billing-email";

/** Emails the receipt PDF for payment #index to the client (or to body.to). */
export async function POST(request: Request, ctx: { params: Promise<{ id: string; index: string }> }) {
  try {
    const { session } = await requireArea("invoices");
    const { id, index } = await ctx.params;
    const body = await readJson(request).catch(() => ({}) as Record<string, unknown>);
    try {
      const result = await emailReceipt(id, Number(index), { to: body.to ? String(body.to) : undefined, userId: session.sub });
      return jsonOk(result);
    } catch (error) {
      return jsonError(error instanceof Error ? error.message : "Could not send the receipt.");
    }
  } catch (error) {
    return publicError(error);
  }
}
