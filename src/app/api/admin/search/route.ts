import { jsonOk, publicError } from "@/lib/api";
import { requireUser } from "@/lib/api";
import { Client } from "@/models/Client";
import { Invoice } from "@/models/Invoice";
import { Lead } from "@/models/Lead";
import { Proposal } from "@/models/Proposal";
import { canAccess } from "@/lib/permissions";

export async function GET(request: Request) {
  try {
    const { session } = await requireUser();
    const q = new URL(request.url).searchParams.get("q")?.trim() || "";
    if (q.length < 2) return jsonOk({ results: [] });
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const results: { type: string; id: string; label: string; href: string }[] = [];

    if (canAccess(session.role, "leads")) {
      const leads = await Lead.find({ $or: [{ name: rx }, { email: rx }, { phone: rx }] }).limit(6).lean();
      results.push(...leads.map((l) => ({ type: "Lead", id: String(l._id), label: `${l.name} · ${l.phone}`, href: `/admin/leads/${l._id}` })));
    }
    if (canAccess(session.role, "clients")) {
      const clients = await Client.find({ $or: [{ name: rx }, { email: rx }, { phone: rx }, { company: rx }] }).limit(5).lean();
      results.push(...clients.map((c) => ({ type: "Client", id: String(c._id), label: c.company || c.name, href: `/admin/clients/${c._id}` })));
    }
    if (canAccess(session.role, "proposals")) {
      const proposals = await Proposal.find({ $or: [{ number: rx }, { title: rx }] }).limit(5).lean();
      results.push(...proposals.map((p) => ({ type: "Proposal", id: String(p._id), label: `${p.number} · ${p.title}`, href: `/admin/proposals/${p._id}` })));
    }
    if (canAccess(session.role, "invoices")) {
      const invoices = await Invoice.find({ number: rx }).limit(5).lean();
      results.push(...invoices.map((i) => ({ type: "Invoice", id: String(i._id), label: i.number, href: `/admin/invoices/${i._id}` })));
    }
    return jsonOk({ results });
  } catch (error) {
    return publicError(error);
  }
}
