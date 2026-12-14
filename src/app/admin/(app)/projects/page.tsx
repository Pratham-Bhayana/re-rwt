"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Empty, Select, Skeleton } from "@/components/admin/ui";
import { formatInr, formatIst } from "@/lib/format";

export default function ProjectsPage() {
  const [status, setStatus] = useState("");
  const [renewals, setRenewals] = useState(false);
  const [items, setItems] = useState<
    { _id: string; name: string; status: string; value: number; dueDate?: string; renewalDate?: string; client?: { name?: string; company?: string } }[]
  >([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const p = new URLSearchParams();
    if (status) p.set("status", status);
    if (renewals) p.set("renewals", "1");
    adminFetch<{ items: typeof items }>(`/api/admin/projects?${p}`)
      .then((json) => setItems(json.items || []))
      .finally(() => setLoading(false));
  }, [status, renewals]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Projects</h1>
        <div className="flex gap-2">
          <Select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            <option>not_started</option>
            <option>in_progress</option>
            <option>on_hold</option>
            <option>completed</option>
          </Select>
          <Button variant={renewals ? "dark" : "light"} onClick={() => setRenewals((v) => !v)}>
            Renewals due in 30 days
          </Button>
        </div>
      </div>
      {loading ? (
        <Skeleton className="h-64" />
      ) : !items.length ? (
        <Empty title="No projects" body="Projects appear when a lead is converted." />
      ) : (
        items.map((p) => (
          <Card key={p._id}>
            <p className="font-medium">{p.name}</p>
            <p className="text-[13px] text-[#71717a]">
              {p.client?.company || p.client?.name} · {p.status} · {formatInr(p.value || 0)} · due {formatIst(p.dueDate, false)} · renewal{" "}
              {formatIst(p.renewalDate, false)}
            </p>
          </Card>
        ))
      )}
    </div>
  );
}
