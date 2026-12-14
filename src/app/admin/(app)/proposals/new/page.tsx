"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Input, Label, Textarea } from "@/components/admin/ui";
import { formatInr } from "@/lib/format";

type Line = { description: string; qty: number; rate: number };

function Builder() {
  const router = useRouter();
  const lead = useSearchParams().get("lead") || "";
  const [title, setTitle] = useState("Website proposal");
  const [discount, setDiscount] = useState(0);
  const [terms, setTerms] = useState("50% to start, 50% before launch. Prices in INR.");
  const [lines, setLines] = useState<Line[]>([{ description: "Starter Website", qty: 1, rate: 25000 }]);
  const [packages, setPackages] = useState<{ name: string; rate: number }[]>([]);

  useEffect(() => {
    adminFetch<{ items: { name: string; rate: number }[] }>("/api/admin/packages").then((json) => setPackages(json.items || []));
  }, []);

  const total = Math.max(0, lines.reduce((s, l) => s + l.qty * l.rate, 0) - discount);

  return (
    <Card className="max-w-3xl space-y-3">
      <h1 className="text-[22px] font-semibold tracking-[-0.04em]">New proposal</h1>
      <div>
        <Label>Title</Label>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        {packages.map((p) => (
          <Button key={p.name} variant="light" type="button" onClick={() => setLines((cur) => [...cur, { description: p.name, qty: 1, rate: p.rate }])}>
            {p.name} · {formatInr(p.rate)}
          </Button>
        ))}
      </div>
      {lines.map((line, i) => (
        <div key={i} className="grid gap-2 md:grid-cols-[1fr_80px_120px]">
          <Input value={line.description} onChange={(e) => setLines(lines.map((l, idx) => (idx === i ? { ...l, description: e.target.value } : l)))} />
          <Input type="number" value={line.qty} onChange={(e) => setLines(lines.map((l, idx) => (idx === i ? { ...l, qty: Number(e.target.value) } : l)))} />
          <Input type="number" value={line.rate} onChange={(e) => setLines(lines.map((l, idx) => (idx === i ? { ...l, rate: Number(e.target.value) } : l)))} />
        </div>
      ))}
      <Button variant="light" type="button" onClick={() => setLines([...lines, { description: "", qty: 1, rate: 0 }])}>
        Add line
      </Button>
      <div>
        <Label>Discount</Label>
        <Input type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
      </div>
      <div>
        <Label>Terms</Label>
        <Textarea rows={3} value={terms} onChange={(e) => setTerms(e.target.value)} />
      </div>
      <p className="text-[15px] font-medium">Total {formatInr(total)}</p>
      <Button
        onClick={async () => {
          const json = await adminFetch<{ item: { _id: string } }>("/api/admin/proposals", {
            method: "POST",
            body: JSON.stringify({ title, lineItems: lines, discount, terms, lead: lead || undefined }),
          });
          router.push(`/admin/proposals/${json.item._id}`);
        }}
      >
        Save draft
      </Button>
    </Card>
  );
}

export default function NewProposalPage() {
  return (
    <Suspense>
      <Builder />
    </Suspense>
  );
}
