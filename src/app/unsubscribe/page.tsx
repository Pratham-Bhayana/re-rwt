import { connectDb } from "@/lib/db";
import { readUnsubscribe } from "@/lib/tokens";
import { Unsubscribe } from "@/models/Unsubscribe";

export const metadata = { title: "Unsubscribe | Rise With Tech", robots: { index: false, follow: false } };

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token = "" } = await searchParams;
  const email = readUnsubscribe(token);
  let message = "This unsubscribe link is invalid.";
  if (email) {
    try {
      await connectDb();
      await Unsubscribe.findOneAndUpdate({ email }, { email, reason: "one-click" }, { upsert: true });
      message = "You are unsubscribed from Rise With Tech marketing emails.";
    } catch {
      message = "Could not update your preference right now. Email sale@risewithtech.com.";
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f7] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_0_0_1px_rgba(10,10,20,0.06)]">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Unsubscribe</h1>
        <p className="mt-3 text-[14px] text-[#52525b]">{message}</p>
      </div>
    </main>
  );
}
