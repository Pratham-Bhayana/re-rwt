"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Star } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Empty, Input, PageHeader, Segmented, Skeleton, Toast } from "@/components/admin/ui";
import { formatIst } from "@/lib/format";

type Item = {
  _id: string;
  name: string;
  email: string;
  business?: string;
  rating: number;
  message: string;
  createdAt: string;
};

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={15} className={n <= value ? "fill-[#ff6149] text-[#ff6149]" : "text-[#d4d4d8]"} />
      ))}
    </span>
  );
}

export default function FeedbackPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [average, setAverage] = useState(0);
  const [count, setCount] = useState(0);
  const [rating, setRating] = useState(0);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  const load = useCallback(async () => {
    const params = new URLSearchParams({ limit: "50" });
    if (rating) params.set("rating", String(rating));
    if (q.trim()) params.set("q", q.trim());
    try {
      const json = await adminFetch<{ items: Item[]; average: number; count: number }>(`/api/admin/feedback?${params}`);
      setItems(json.items || []);
      setAverage(json.average || 0);
      setCount(json.count || 0);
    } finally {
      setLoading(false);
    }
  }, [rating, q]);

  useEffect(() => {
    const t = setTimeout(load, q ? 250 : 0);
    return () => clearTimeout(t);
  }, [load, q]);

  async function copyLink() {
    const url = `${window.location.origin}/feedback`;
    try {
      await navigator.clipboard.writeText(url);
      setToast("Feedback link copied");
    } catch {
      setToast(url);
    }
    setTimeout(() => setToast(""), 2500);
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Feedback"
        subtitle={count ? `${count} response${count === 1 ? "" : "s"} · ${average.toFixed(1)} / 5 average` : "Client feedback from your share link"}
        actions={
          <Button variant="light" onClick={copyLink}>
            <Copy size={15} /> Copy share link
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <Input placeholder="Search name, email, business, message" value={q} onChange={(e) => setQ(e.target.value)} className="!mt-0 max-w-[320px]" />
        <Segmented
          value={rating}
          onChange={setRating}
          options={[
            { value: 0, label: "All" },
            { value: 5, label: "5★" },
            { value: 4, label: "4★" },
            { value: 3, label: "3★" },
            { value: 2, label: "2★" },
            { value: 1, label: "1★" },
          ]}
        />
      </div>

      {loading ? (
        <Skeleton className="h-64" />
      ) : !items.length ? (
        <Empty title="No feedback yet" body="Share the feedback link with clients. Responses will appear here." />
      ) : (
        <div className="grid gap-3">
          {items.map((item) => (
            <Card key={item._id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold">
                    {item.name}
                    {item.business ? <span className="font-normal text-[#71717a]"> · {item.business}</span> : null}
                  </p>
                  <a href={`mailto:${item.email}`} className="text-[13px] text-[#ff6149]">
                    {item.email}
                  </a>
                </div>
                <div className="text-right">
                  <Stars value={item.rating} />
                  <p className="mt-0.5 text-[12px] text-[#a1a1aa]">{formatIst(item.createdAt)}</p>
                </div>
              </div>
              <p className="mt-3 text-[14px] leading-[1.6] whitespace-pre-wrap text-[#3f3f46]">{item.message}</p>
            </Card>
          ))}
        </div>
      )}
      {toast ? <Toast message={toast} /> : null}
    </div>
  );
}
