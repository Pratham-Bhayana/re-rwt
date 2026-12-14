"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Badge, Button, Card, Input, Skeleton, Toast } from "@/components/admin/ui";
import { formatInr } from "@/lib/format";

export default function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<{
    number: string;
    status: string;
    total: number;
    publicToken: string;
    payments: { amount: number; method: string }[];
  } | null>(null);
  const [amount, setAmount] = useState("");
  const [toast, setToast] = useState("");
  async function load() {
    const json = await adminFetch<{ item: typeof item }>(`/api/admin/invoices/${id}`);
    setItem(json.item);
  }
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  if (!item) return <Skeleton className="h-64" />;
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-semibold tracking-[-0.04em]">{item.number}</h1>
        <Badge>{item.status}</Badge>
      </div>
      <p>Total {formatInr(item.total)}</p>
      <div className="flex flex-wrap gap-2">
        <a href={`/api/admin/invoices/${id}/pdf`}>
          <Button variant="light">PDF</Button>
        </a>
        <Button
          onClick={async () => {
            await adminFetch(`/api/admin/invoices/${id}/send`, { method: "POST" });
            setToast("Invoice sent");
            load();
          }}
        >
          Send
        </Button>
        <a className="text-[13px] underline" href={`/i/${item.publicToken}`} target="_blank" rel="noreferrer">
          Public link
        </a>
      </div>
      <div className="flex gap-2">
        <Input placeholder="Payment amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <Button
          variant="light"
          onClick={async () => {
            await adminFetch(`/api/admin/invoices/${id}/pay`, {
              method: "POST",
              body: JSON.stringify({ amount: Number(amount), method: "bank" }),
            });
            setAmount("");
            load();
          }}
        >
          Record payment
        </Button>
      </div>
      <ul className="text-[13px]">
        {item.payments?.map((p, i) => (
          <li key={i}>
            {formatInr(p.amount)} · {p.method}
          </li>
        ))}
      </ul>
      <Toast message={toast} />
    </Card>
  );
}
