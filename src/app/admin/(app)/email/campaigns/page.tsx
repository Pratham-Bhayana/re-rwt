"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Badge, Button, Card, Empty, Input, Select, Skeleton } from "@/components/admin/ui";

export default function CampaignsPage() {
  const [items, setItems] = useState<{ _id: string; name: string; status: string; stats?: { sent: number } }[]>([]);
  const [templates, setTemplates] = useState<{ _id: string; name: string }[]>([]);
  const [name, setName] = useState("");
  const [templateId, setTemplateId] = useState("");
  const [stage, setStage] = useState("");
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    const [c, t] = await Promise.all([
      adminFetch<{ items: typeof items }>("/api/admin/campaigns"),
      adminFetch<{ items: typeof templates }>("/api/admin/templates"),
    ]);
    setItems(c.items || []);
    setTemplates(t.items || []);
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);

  if (loading) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-4">
      <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Campaigns</h1>
      <Card className="grid gap-3 md:grid-cols-2">
        <Input placeholder="Campaign name" value={name} onChange={(e) => setName(e.target.value)} />
        <Select value={templateId} onChange={(e) => setTemplateId(e.target.value)}>
          <option value="">Template</option>
          {templates.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </Select>
        <Select value={stage} onChange={(e) => setStage(e.target.value)}>
          <option value="">Any stage</option>
          <option value="new">new</option>
          <option value="contacted">contacted</option>
          <option value="qualified">qualified</option>
        </Select>
        <div className="flex gap-2">
          <Button
            variant="light"
            onClick={async () => {
              const json = await adminFetch<{ count: number }>("/api/admin/campaigns", {
                method: "POST",
                body: JSON.stringify({ countOnly: true, audience: { stage: stage ? [stage] : [] } }),
              });
              setCount(json.count);
            }}
          >
            Count audience
          </Button>
          <Button
            onClick={async () => {
              await adminFetch("/api/admin/campaigns", {
                method: "POST",
                body: JSON.stringify({ name, templateId, audience: { stage: stage ? [stage] : [] }, sendNow: true }),
              });
              load();
            }}
          >
            Send now
          </Button>
        </div>
        {count !== null ? <p className="text-[13px] text-[#52525b]">{count} recipients after unsubscribes</p> : null}
      </Card>
      {!items.length ? (
        <Empty title="No campaigns" body="Create a campaign to email a filtered audience." />
      ) : (
        items.map((item) => (
          <Card key={item._id} className="flex items-center justify-between">
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-[13px] text-[#71717a]">{item.stats?.sent || 0} sent</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge>{item.status}</Badge>
              <Link href={`/admin/email/campaigns/${item._id}`} className="text-[13px] underline">
                Stats
              </Link>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
