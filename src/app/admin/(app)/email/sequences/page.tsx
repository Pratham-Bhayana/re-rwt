"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Badge, Card, Empty, Skeleton } from "@/components/admin/ui";

export default function SequencesPage() {
  const [items, setItems] = useState<{ _id: string; name: string; trigger: string; active: boolean; steps: unknown[] }[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    adminFetch<{ items: typeof items }>("/api/admin/sequences")
      .then((json) => setItems(json.items || []))
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-4">
      <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Sequences</h1>
      {!items.length ? (
        <Empty title="No sequences" body="Run npm run seed:admin to load the default follow-up sequence." />
      ) : (
        items.map((item) => (
          <Card key={item._id} className="flex items-center justify-between">
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-[13px] text-[#71717a]">
                {item.trigger} · {item.steps?.length || 0} steps
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge tone={item.active ? "good" : "neutral"}>{item.active ? "Active" : "Paused"}</Badge>
              <Link href={`/admin/email/sequences/${item._id}`} className="text-[13px] underline">
                Open
              </Link>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
