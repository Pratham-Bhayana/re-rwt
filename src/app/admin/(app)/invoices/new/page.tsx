"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Input, Label, PageHeader, Select, Textarea } from "@/components/admin/ui";
import { DEFAULT_INVOICE_NOTES } from "@/lib/business";
import { formatInr } from "@/lib/format";

type Line = { description: string; details: string; qty: number; rate: number };
const inDays = (n: number) => new Date(Date.now() + n * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

export default function NewInvoicePage() {
  const router = useRouter();
  const [clients, setClients] = useState<{ _id: string; name: string; company?: string }[]>([]);
  const [client, setClient] = useState("");
  const [issueDate, setIssueDate] = useState(inDays(0));
  const [dueDate, setDueDate] = useState(inDays(7));
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState(DEFAULT_INVOICE_NOTES);
  const [lines, setLines] = useState<Line[]>([{ description: "Website Design & Development", details: "", qty: 1, rate: 0 }]);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<{ items: { _id: string; name: string; company?: string }[] }>("/api/admin/clients?limit=100")
      .then((json) => setClients(json.items || []))
      .catch(() => undefined);
  }, []);

  const total = Math.max(0, lines.reduce((s, l) => s + l.qty * l.rate, 0) - discount);
  const update = (i: number, patch: Partial<Line>) => setLines(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));

  return (
    <div className="max-w-3xl space-y-4">
      <PageHeader title="New invoice" subtitle="Tip: open a quotation and click “Create invoice” to copy its items automatically." />
      <Card className="grid gap-3 md:grid-cols-3">
        <div className="md:col-span-3">
          <Label>Client</Label>
          <Select value={client} onChange={(e) => setClient(e.target.value)}>
            <option value="">Choose a client…</option>
            {clients.map((c) => (
              <option key={c._id} value={c._id}>
                {c.company ? `${c.company} (${c.name})` : c.name}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label>Invoice date</Label>
          <Input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
        </div>
        <div>
          <Label>Due date</Label>
          <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>
        <div>
          <Label>Discount (₹)</Label>
          <Input type="number" min={0} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
        </div>
      </Card>
      <Card className="space-y-2">
        {lines.map((line, i) => (
          <div key={i} className="grid gap-2 md:grid-cols-[1fr_70px_120px_36px]">
            <div className="space-y-1.5">
              <Input className="!mt-0" placeholder="Service" value={line.description} onChange={(e) => update(i, { description: e.target.value })} />
              <Input className="!mt-0 !py-2 text-[12.5px]" placeholder="Short description (optional)" value={line.details} onChange={(e) => update(i, { details: e.target.value })} />
            </div>
            <Input className="!mt-0" type="number" min={0} value={line.qty} onChange={(e) => update(i, { qty: Number(e.target.value) })} />
            <Input className="!mt-0" type="number" min={0} value={line.rate} onChange={(e) => update(i, { rate: Number(e.target.value) })} />
            <Button variant="ghost" className="h-10 px-2 text-[#dc2626]" onClick={() => setLines(lines.filter((_, idx) => idx !== i))} aria-label="Remove line">
              <Trash2 size={15} />
            </Button>
          </div>
        ))}
        <Button variant="light" onClick={() => setLines([...lines, { description: "", details: "", qty: 1, rate: 0 }])}>
          <Plus size={15} /> Add line
        </Button>
        <p className="pt-2 text-[15px] font-semibold">Total {formatInr(total)}</p>
      </Card>
      <Card>
        <Label>Notes (one per line)</Label>
        <Textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Card>
      {error ? <p className="text-[13px] text-[#dc2626]">{error}</p> : null}
      <Button
        disabled={!client}
        onClick={async () => {
          setError("");
          try {
            const json = await adminFetch<{ item: { _id: string } }>("/api/admin/invoices", {
              method: "POST",
              body: JSON.stringify({ client, issueDate, dueDate, discount, notes, lineItems: lines.filter((l) => l.description.trim()) }),
            });
            router.push(`/admin/invoices/${json.item._id}`);
          } catch (e) {
            setError(e instanceof Error ? e.message : "Could not create invoice");
          }
        }}
      >
        Create invoice
      </Button>
    </div>
  );
}
