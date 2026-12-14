"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Skeleton } from "@/components/admin/ui";

export default function SequenceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<{
    item: { name: string; trigger: string; active: boolean; steps: { delayDays: number }[] };
    enrollments: { _id: string; status: string; lead?: { name?: string } }[];
  } | null>(null);

  async function load() {
    setData(await adminFetch(`/api/admin/sequences/${id}`));
  }
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  if (!data) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-4">
      <Card>
        <h1 className="text-[22px] font-semibold tracking-[-0.04em]">{data.item.name}</h1>
        <p className="mt-1 text-[13px] text-[#71717a]">
          Trigger: {data.item.trigger} · {data.item.steps.length} steps
        </p>
        <Button
          className="mt-3"
          variant="light"
          onClick={async () => {
            await adminFetch(`/api/admin/sequences/${id}`, {
              method: "PATCH",
              body: JSON.stringify({ active: !data.item.active }),
            });
            load();
          }}
        >
          {data.item.active ? "Pause" : "Activate"}
        </Button>
      </Card>
      <Card>
        <h2 className="text-[15px] font-medium">Enrollments</h2>
        <ul className="mt-3 space-y-2 text-[13px]">
          {data.enrollments.map((e) => (
            <li key={e._id}>
              {e.lead?.name || "Lead"} · {e.status}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
