import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { notifyAdminsAndSales } from "@/lib/notify";
import { Activity } from "@/models/Activity";
import { Proposal } from "@/models/Proposal";

export async function GET(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  await connectDb();
  const proposal = await Proposal.findOne({ publicToken: token }).lean();
  if (!proposal) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  if (proposal.status === "sent") {
    await Proposal.updateOne({ _id: proposal._id, status: "sent" }, { $set: { status: "viewed", viewedAt: new Date() } });
    await Activity.create({ lead: proposal.lead, client: proposal.client, type: "proposal_viewed", body: `Proposal ${proposal.number} viewed` });
    await notifyAdminsAndSales({ type: "proposal_viewed", title: `Proposal viewed: ${proposal.number}`, link: `/admin/proposals/${proposal._id}` });
  }
  return NextResponse.json({ ok: true, item: { ...proposal, status: proposal.status === "sent" ? "viewed" : proposal.status } });
}

export async function POST(_: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  await connectDb();
  const proposal = await Proposal.findOne({ publicToken: token });
  if (!proposal) return NextResponse.json({ ok: false }, { status: 404 });
  proposal.status = "accepted";
  proposal.acceptedAt = new Date();
  await proposal.save();
  await Activity.create({
    lead: proposal.lead,
    client: proposal.client,
    type: "proposal_accepted",
    body: `Proposal ${proposal.number} accepted`,
  });
  await notifyAdminsAndSales({ type: "proposal_accepted", title: `Proposal accepted: ${proposal.number}`, link: `/admin/proposals/${proposal._id}` });
  return NextResponse.json({ ok: true });
}
