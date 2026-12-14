"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Card, Empty, Skeleton } from "@/components/admin/ui";
import { formatIst } from "@/lib/format";

export default function AuditPage() {
  const [items, setItems] = useState<{ _id: string; action: string; entity: string; timestamp: string; user?: { name?: string } }[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    adminFetch<{ items: typeof items }>("/api/admin/audit")
      .then((json) => setItems(json.items || []))
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-4">
      <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Audit log</h1>
      {!items.length ? (
        <Empty title="No audit events" body="Logins, lead changes and exports will appear here." />
      ) : (
        items.map((item) => (
          <Card key={item._id}>
            <p className="text-[13px]">
              {item.user?.name || "System"} · {item.action} · {item.entity}
            </p>
            <p className="text-[12px] text-[#a1a1aa]">{formatIst(item.timestamp)}</p>
          </Card>
        ))
      )}
    </div>
  );
}
