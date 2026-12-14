"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Card, Skeleton } from "@/components/admin/ui";

export default function CampaignDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<{
    item: { name: string; status: string; stats: Record<string, number> };
    logs: { _id: string; to: string; status: string }[];
  } | null>(null);
  useEffect(() => {
    adminFetch<NonNullable<typeof data>>(`/api/admin/campaigns/${id}`).then(setData);
  }, [id]);
  if (!data) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-4">
      <Card>
        <h1 className="text-[22px] font-semibold tracking-[-0.04em]">{data.item.name}</h1>
        <p className="mt-2 text-[13px] text-[#52525b]">
          {Object.entries(data.item.stats || {})
            .map(([k, v]) => `${k}: ${v}`)
            .join(" · ")}
        </p>
      </Card>
      <Card>
        <h2 className="text-[15px] font-medium">Recipients</h2>
        <ul className="mt-3 space-y-1 text-[13px]">
          {data.logs.map((log) => (
            <li key={log._id}>
              {log.to} · {log.status}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
