"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Card, Empty, Input, Skeleton } from "@/components/admin/ui";
import { formatIst } from "@/lib/format";

export default function EmailLogPage() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<{ _id: string; to: string; subject?: string; status: string; createdAt: string }[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    adminFetch<{ items: typeof items }>(`/api/admin/email-log?q=${encodeURIComponent(q)}`)
      .then((json) => setItems(json.items || []))
      .finally(() => setLoading(false));
  }, [q]);
  return (
    <div className="space-y-4">
      <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Email log</h1>
      <Input placeholder="Search recipient or subject" value={q} onChange={(e) => setQ(e.target.value)} />
      {loading ? (
        <Skeleton className="h-64" />
      ) : !items.length ? (
        <Empty title="No emails yet" body="Sent mail is logged here even if SendGrid is not configured." />
      ) : (
        <Card>
          <ul className="space-y-2 text-[13px]">
            {items.map((item) => (
              <li key={item._id} className="flex justify-between gap-3 border-b border-[#f4f4f5] py-2">
                <span>
                  {item.to} · {item.subject}
                </span>
                <span className="text-[#71717a]">
                  {item.status} · {formatIst(item.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
