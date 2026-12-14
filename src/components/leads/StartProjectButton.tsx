"use client";

import { openLeadModal } from "./LeadModalHost";

export default function StartProjectButton({
  children,
  className,
  plan,
  services,
}: {
  children: React.ReactNode;
  className?: string;
  plan?: string;
  services?: string[];
}) {
  return (
    <button
      type="button"
      className={className}
      data-track={plan ? `choose-${plan}` : "start-project"}
      onClick={() => openLeadModal({ plan, services: services || (plan ? ["Website"] : undefined) })}
    >
      {children}
    </button>
  );
}
