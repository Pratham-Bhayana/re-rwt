"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Card, Skeleton } from "@/components/admin/ui";

export default function AnalyticsPage() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    adminFetch<Record<string, unknown>>(`/api/admin/analytics?days=${days}`).then(setData);
  }, [days]);
  if (!data) return <Skeleton className="h-80" />;
  const form = data.form as { views: number; submits: number; conversion: number };
  const popup = data.popup as { views: number; closes: number; submits: number; conversion: number };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Website analytics</h1>
        <select className="rounded-xl bg-white px-3 py-2 text-[13px]" value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value={7}>7 days</option>
          <option value={30}>30 days</option>
          <option value={90}>90 days</option>
        </select>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        <Card>Visitors {String(data.visitors)}</Card>
        <Card>Sessions {String(data.sessions)}</Card>
        <Card>Page views {String(data.pageViews)}</Card>
        <Card>Pages / session {String(data.pagesPerSession)}</Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-medium">Form performance</h2>
          <p className="mt-2 text-[13px]">
            {form.views} views → {form.submits} submits · {form.conversion}%
          </p>
        </Card>
        <Card>
          <h2 className="font-medium">Popup performance</h2>
          <p className="mt-2 text-[13px]">
            {popup.views} views · {popup.closes} closes · {popup.submits} submits · {popup.conversion}%
          </p>
        </Card>
        <Card>
          <h2 className="font-medium">Top pages</h2>
          <ul className="mt-2 space-y-1 text-[13px]">
            {((data.pages as { _id: string; views: number }[]) || []).map((p) => (
              <li key={p._id}>
                {p._id} · {p.views}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-medium">CTA clicks</h2>
          <ul className="mt-2 space-y-1 text-[13px]">
            {((data.ctas as { _id: string; count: number }[]) || []).map((p) => (
              <li key={String(p._id)}>
                {p._id || "cta"} · {p.count}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-medium">Devices</h2>
          <ul className="mt-2 space-y-1 text-[13px]">
            {((data.devices as { _id: string; count: number }[]) || []).map((p) => (
              <li key={p._id}>
                {p._id} · {p.count}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-medium">UTM campaigns</h2>
          <ul className="mt-2 space-y-1 text-[13px]">
            {((data.campaigns as { _id: string; count: number }[]) || []).map((p) => (
              <li key={String(p._id)}>
                {p._id || "none"} · {p.count}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
