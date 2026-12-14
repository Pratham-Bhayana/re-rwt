"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Card, Skeleton, Textarea } from "@/components/admin/ui";
import { formatInr, formatIst } from "@/lib/format";

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<{
    item: { name: string; company: string; email: string; phone: string; notes: string };
    projects: { _id: string; name: string; status: string }[];
    proposals: { _id: string; number: string; status: string }[];
    invoices: { _id: string; number: string; status: string; total: number }[];
    activities: { _id: string; body: string; createdAt: string }[];
    totals: { billed: number; paid: number; outstanding: number };
  } | null>(null);
  useEffect(() => {
    adminFetch<NonNullable<typeof data>>(`/api/admin/clients/${id}`).then(setData);
  }, [id]);
  if (!data) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-4">
      <Card>
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">{data.item.company || data.item.name}</h1>
        <p className="text-[13px] text-[#71717a]">
          {data.item.name} · {data.item.email} · {data.item.phone}
        </p>
        <p className="mt-3 text-[13px]">
          Billed {formatInr(data.totals.billed)} · Paid {formatInr(data.totals.paid)} · Outstanding {formatInr(data.totals.outstanding)}
        </p>
        <Textarea
          className="mt-3"
          defaultValue={data.item.notes}
          onBlur={(e) => adminFetch(`/api/admin/clients/${id}`, { method: "PATCH", body: JSON.stringify({ notes: e.target.value }) })}
        />
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <h2 className="font-medium">Projects</h2>
          <ul className="mt-2 space-y-1 text-[13px]">
            {data.projects.map((p) => (
              <li key={p._id}>
                {p.name} · {p.status}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-medium">Proposals</h2>
          <ul className="mt-2 space-y-1 text-[13px]">
            {data.proposals.map((p) => (
              <li key={p._id}>
                <Link href={`/admin/proposals/${p._id}`}>{p.number}</Link> · {p.status}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-medium">Invoices</h2>
          <ul className="mt-2 space-y-1 text-[13px]">
            {data.invoices.map((p) => (
              <li key={p._id}>
                <Link href={`/admin/invoices/${p._id}`}>{p.number}</Link> · {formatInr(p.total)}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card>
        <h2 className="font-medium">Timeline</h2>
        <ul className="mt-2 space-y-2 text-[13px]">
          {data.activities.map((a) => (
            <li key={a._id}>
              {a.body} · {formatIst(a.createdAt)}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
