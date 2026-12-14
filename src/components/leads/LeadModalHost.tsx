"use client";

import { useEffect, useState } from "react";
import LeadForm from "./LeadForm";

type OpenDetail = { plan?: string; services?: string[] };

export function openLeadModal(detail: OpenDetail = {}) {
  window.dispatchEvent(new CustomEvent("rwt:open-lead", { detail }));
}

export default function LeadModalHost() {
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState("");
  const [services, setServices] = useState<string[]>([]);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<OpenDetail>).detail || {};
      setPlan(detail.plan || "");
      setServices(detail.services || (detail.plan ? ["Website"] : []));
      setOpen(true);
    };
    window.addEventListener("rwt:open-lead", onOpen);
    return () => window.removeEventListener("rwt:open-lead", onOpen);
  }, []);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/40 p-3 sm:items-center" role="dialog" aria-modal="true">
      <div className="max-h-[90vh] w-full max-w-lg overflow-auto rounded-[24px] bg-white">
        <div className="flex items-center justify-between px-5 pt-4">
          <p className="text-[13px] font-medium">Start a project</p>
          <button type="button" onClick={() => setOpen(false)} className="text-[20px] leading-none text-[#71717a]" aria-label="Close">
            ×
          </button>
        </div>
        <LeadForm variant="compact" selectedPlan={plan} defaultServices={services} />
      </div>
    </div>
  );
}
