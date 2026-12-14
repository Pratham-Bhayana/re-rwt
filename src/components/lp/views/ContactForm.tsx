"use client";

import { useSearchParams } from "next/navigation";
import LeadForm from "@/components/leads/LeadForm";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic")?.trim() || "";
  const plan = searchParams.get("plan")?.trim() || "";
  return <LeadForm variant="full" selectedPlan={plan} defaultServices={topic.toLowerCase().includes("website") ? ["Website"] : []} />;
}
