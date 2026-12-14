"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Input, Label, Textarea } from "@/components/admin/ui";

export default function NewLeadPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      const json = await adminFetch<{ item: { _id: string } }>("/api/admin/leads", {
        method: "POST",
        body: JSON.stringify({
          name: form.get("name"),
          phone: form.get("phone"),
          email: form.get("email"),
          company: form.get("company"),
          details: form.get("details"),
          services: String(form.get("services") || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      router.push(`/admin/leads/${json.item._id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create lead");
    }
  }

  return (
    <Card className="max-w-xl">
      <h1 className="text-[22px] font-semibold tracking-[-0.04em]">Add lead</h1>
      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <div>
          <Label>Name</Label>
          <Input name="name" required />
        </div>
        <div>
          <Label>Phone</Label>
          <Input name="phone" required />
        </div>
        <div>
          <Label>Email</Label>
          <Input name="email" type="email" />
        </div>
        <div>
          <Label>Company</Label>
          <Input name="company" />
        </div>
        <div>
          <Label>Services (comma separated)</Label>
          <Input name="services" />
        </div>
        <div>
          <Label>Details</Label>
          <Textarea name="details" rows={4} />
        </div>
        {error ? <p className="text-[13px] text-[#dc2626]">{error}</p> : null}
        <Button type="submit">Save lead</Button>
      </form>
    </Card>
  );
}
