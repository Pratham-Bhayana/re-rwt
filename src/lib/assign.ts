import { RoundRobin } from "@/models/RoundRobin";
import { User } from "@/models/User";

export async function nextAssignee() {
  const sales = await User.find({ role: "sales", active: true }).sort({ createdAt: 1 }).lean();
  const pool = sales.length ? sales : await User.find({ role: "admin", active: true }).sort({ createdAt: 1 }).lean();
  if (!pool.length) return null;

  const state = await RoundRobin.findOneAndUpdate(
    { key: "sales" },
    { $setOnInsert: { key: "sales" } },
    { upsert: true, new: true },
  );
  const ids = pool.map((u) => String(u._id));
  const last = state.lastUserId ? String(state.lastUserId) : "";
  const idx = Math.max(0, ids.indexOf(last));
  const next = pool[(idx + (last ? 1 : 0)) % pool.length];
  state.lastUserId = next._id;
  await state.save();
  return next;
}
