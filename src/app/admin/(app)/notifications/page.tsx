"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Empty, Skeleton } from "@/components/admin/ui";
import { formatIst } from "@/lib/format";

export default function NotificationsPage() {
  const [items, setItems] = useState<{ _id: string; title: string; link: string; read: boolean; timestamp: string }[]>([]);
  const [loading, setLoading] = useState(true);
  async function load() {
    const json = await adminFetch<{ items: typeof items }>("/api/admin/notifications");
    setItems(json.items || []);
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);
  if (loading) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Notifications</h1>
        <Button
          variant="light"
          onClick={async () => {
            await adminFetch("/api/admin/notifications", { method: "PATCH", body: JSON.stringify({ all: true }) });
            load();
          }}
        >
          Mark all read
        </Button>
      </div>
      {!items.length ? (
        <Empty title="No notifications" body="New leads, assignments and proposal views will appear here." />
      ) : (
        items.map((item) => (
          <Card key={item._id} className={item.read ? "opacity-70" : ""}>
            <Link href={item.link} className="font-medium">
              {item.title}
            </Link>
            <p className="text-[12px] text-[#a1a1aa]">{formatIst(item.timestamp)}</p>
          </Card>
        ))
      )}
    </div>
  );
}
