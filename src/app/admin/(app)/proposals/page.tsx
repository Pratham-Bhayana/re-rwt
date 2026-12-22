"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Badge, Button, Card, Empty, Skeleton } from "@/components/admin/ui";
import { formatInr } from "@/lib/format";

export default function ProposalsPage() {
  const [items, setItems] = useState<{ _id: string; number: string; title: string; status: string; total: number; lead?: { name?: string } | null; client?: { name?: string; company?: string } | null }[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    adminFetch<{ items: typeof items }>("/api/admin/proposals")
      .then((json) => setItems(json.items || []))
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Quotations</h1>
        <Link href="/admin/proposals/new">
          <Button>New quotation</Button>
        </Link>
      </div>
      {loading ? (
        <Skeleton className="h-64" />
      ) : !items.length ? (
        <Empty title="No quotations yet" body="Create a quotation from a lead (Lead → Create quotation) or from scratch." />
      ) : (
        items.map((item) => (
          <Card key={item._id} className="flex items-center justify-between">
            <div>
              <Link href={`/admin/proposals/${item._id}`} className="font-medium">
                {item.number} · {item.title}
              </Link>
              <p className="text-[13px] text-[#71717a]">
                {formatInr(item.total)}
                {item.client?.company || item.client?.name || item.lead?.name ? ` · ${item.client?.company || item.client?.name || item.lead?.name}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a href={`/api/admin/proposals/${item._id}/pdf`} className="text-[12.5px] font-medium text-[#ff6149]">
                PDF
              </a>
              <Badge>{item.status}</Badge>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
