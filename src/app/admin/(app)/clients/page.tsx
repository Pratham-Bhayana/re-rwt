"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Card, Empty, Input, Skeleton } from "@/components/admin/ui";

export default function ClientsPage() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<{ _id: string; name: string; company: string; email: string; phone: string }[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    adminFetch<{ items: typeof items }>(`/api/admin/clients?q=${encodeURIComponent(q)}`)
      .then((json) => setItems(json.items || []))
      .finally(() => setLoading(false));
  }, [q]);
  return (
    <div className="space-y-4">
      <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Clients</h1>
      <Input placeholder="Search clients" value={q} onChange={(e) => setQ(e.target.value)} />
      {loading ? (
        <Skeleton className="h-64" />
      ) : !items.length ? (
        <Empty title="No clients yet" body="Convert a won lead to create the first client." />
      ) : (
        items.map((c) => (
          <Card key={c._id}>
            <Link href={`/admin/clients/${c._id}`} className="font-medium">
              {c.company || c.name}
            </Link>
            <p className="text-[13px] text-[#71717a]">
              {c.name} · {c.email} · {c.phone}
            </p>
          </Card>
        ))
      )}
    </div>
  );
}
