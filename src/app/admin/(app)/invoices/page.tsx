"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Badge, Button, Card, Empty, Skeleton } from "@/components/admin/ui";
import { formatInr } from "@/lib/format";

export default function InvoicesPage() {
  const [data, setData] = useState<{
    items: { _id: string; number: string; status: string; total: number }[];
    totals: { billed: number; received: number; outstanding: number };
  } | null>(null);
  useEffect(() => {
    adminFetch<NonNullable<typeof data>>("/api/admin/invoices").then(setData);
  }, []);
  if (!data) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Invoices</h1>
        <div className="flex gap-2">
          <Link href="/admin/receipts">
            <Button variant="light" tabIndex={-1}>
              Receipts
            </Button>
          </Link>
          <Link href="/admin/invoices/new">
            <Button tabIndex={-1}>New invoice</Button>
          </Link>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Card>Billed {formatInr(data.totals.billed)}</Card>
        <Card>Received {formatInr(data.totals.received)}</Card>
        <Card>Outstanding {formatInr(data.totals.outstanding)}</Card>
      </div>
      {!data.items.length ? (
        <Empty title="No invoices" body="Create an invoice from a quotation, or click New invoice." />
      ) : (
        data.items.map((item) => (
          <Card key={item._id} className="flex items-center justify-between">
            <Link href={`/admin/invoices/${item._id}`} className="font-medium">
              {item.number} · {formatInr(item.total)}
            </Link>
            <Badge>{item.status}</Badge>
          </Card>
        ))
      )}
    </div>
  );
}
