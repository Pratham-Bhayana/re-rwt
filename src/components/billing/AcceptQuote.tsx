"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function AcceptQuote({ token, accepted }: { token: string; accepted: boolean }) {
  const [state, setState] = useState<"idle" | "busy" | "done">(accepted ? "done" : "idle");
  if (state === "done") {
    return (
      <span className="inline-flex items-center gap-2 rounded-xl bg-[#ecfdf3] px-4 py-2.5 text-[13.5px] font-semibold text-[#15803d]">
        <CheckCircle2 size={16} /> Quotation accepted — we will be in touch
      </span>
    );
  }
  return (
    <button
      type="button"
      disabled={state === "busy"}
      onClick={async () => {
        setState("busy");
        const res = await fetch(`/api/public/proposals/${token}`, { method: "POST" }).catch(() => null);
        setState(res?.ok ? "done" : "idle");
      }}
      className="inline-flex items-center gap-2 rounded-xl bg-[#ff6149] px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#f24f36] disabled:opacity-60"
    >
      <CheckCircle2 size={16} /> {state === "busy" ? "Accepting…" : "Accept quotation"}
    </button>
  );
}
