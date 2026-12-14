"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity as ActivityIcon,
  CalendarClock,
  ChartColumn,
  Clock,
  Download,
  Eye,
  Gauge as GaugeIcon,
  IndianRupee,
  Layers,
  ListTodo,
  Target,
  UserPlus,
  Users,
} from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import Gauge from "@/components/admin/charts/Gauge";
import HatchBars from "@/components/admin/charts/HatchBars";
import Heatmap from "@/components/admin/charts/Heatmap";
import TrendChart, { type TrendPoint } from "@/components/admin/charts/TrendChart";
import { Avatar, Button, Delta, Empty, Panel, Segmented, Skeleton, StageBadge, StatCard } from "@/components/admin/ui";
import { formatInr, formatIst } from "@/lib/format";

type Row = { _id: string; count: number };
type Dash = {
  kpis: {
    leadsToday: number;
    leads7: number;
    leads30: number;
    leads30Change: number;
    conversion: number;
    pipeline: number;
    revenueWon: number;
    outstanding: number;
  };
  bySource: Row[];
  byUtm: Row[];
  overTime: Row[];
  prevOverTime?: Row[];
  byService?: Row[];
  heatmap?: { dow: number; slot: number; count: number }[];
  devices?: Row[];
  recentLeads?: { _id: string; name: string; services?: string[]; budget?: string; source: string; stage: string; createdAt: string }[];
  openLeads?: number;
  leadsTotal?: number;
  funnel: Row[];
  website: { visitors: number; pageViews: number; topPages: Row[]; formConversion: number };
  followUps: { _id: string; name: string; nextFollowUpAt?: string }[];
  tasks: { _id: string; title: string; dueAt?: string }[];
  unassigned: { _id: string; name: string }[];
  activity: { _id: string; body: string; type: string; createdAt: string; createdBy?: { name?: string } | null }[];
};

const SOURCES: Record<string, { label: string; color: string }> = {
  full_form: { label: "Full lead form", color: "#0a0a0a" },
  quick_popup: { label: "Quick popup", color: "#ff6149" },
  manual: { label: "Added manually", color: "#8e8e93" },
  import: { label: "CSV import", color: "#d4d4d8" },
};
const STAGES = ["new", "contacted", "qualified", "proposal_sent", "negotiation", "won", "lost"];
const DEVICE_DOT: Record<string, string> = { mobile: "#ff6149", desktop: "#0a0a0a", tablet: "#a1a1aa" };

function ago(value: string) {
  const s = Math.max(0, (Date.now() - new Date(value).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)} d ago`;
  return formatIst(value, false);
}

function dayKey(d: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

function buildTrend(days: number, cur: Row[], prev: Row[]): TrendPoint[] {
  const cm = new Map(cur.map((r) => [r._id, r.count]));
  const pm = new Map(prev.map((r) => [r._id, r.count]));
  const fmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" });
  const points: TrendPoint[] = [];
  const now = Date.now();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now - i * 86400000);
    const p = new Date(now - (i + days) * 86400000);
    points.push({ label: fmt.format(d), current: cm.get(dayKey(d)) || 0, previous: pm.get(dayKey(p)) || 0 });
  }
  if (days <= 31) return points;
  // Weekly buckets for long ranges.
  const weekly: TrendPoint[] = [];
  for (let i = 0; i < points.length; i += 7) {
    const chunk = points.slice(i, i + 7);
    weekly.push({
      label: chunk[0].label,
      current: chunk.reduce((s, x) => s + x.current, 0),
      previous: chunk.reduce((s, x) => s + x.previous, 0),
    });
  }
  return weekly;
}

export default function AdminDashboardPage() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Dash | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<Dash>(`/api/admin/dashboard?days=${days}`)
      .then((d) => {
        setData(d);
        setError("");
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Could not load dashboard"));
  }, [days]);

  const trend = useMemo(() => (data ? buildTrend(days, data.overTime, data.prevOverTime || []) : []), [data, days]);

  const header = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="hidden text-[26px] font-semibold tracking-[-0.04em] md:block">Overview</h1>
        <p className="text-[13px] text-[#71717a] md:mt-0.5">
          {new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long" }).format(new Date())}
        </p>
      </div>
      <div className="flex w-full items-center gap-2 sm:w-auto">
        <Segmented
          value={days}
          onChange={setDays}
          options={[
            { value: 7, label: "7 days" },
            { value: 30, label: "30 days" },
            { value: 90, label: "90 days" },
          ]}
        />
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/api/admin/leads/export" className="ml-auto sm:ml-0">
          <Button variant="light" tabIndex={-1}>
            <Download size={16} /> <span className="hidden sm:inline">Export</span>
          </Button>
        </a>
      </div>
    </div>
  );

  if (!data) {
    return (
      <div className="space-y-4">
        {header}
        {error ? <Empty title="Dashboard unavailable" body={error} /> : null}
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[132px]" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)]">
          <Skeleton className="h-[420px]" />
          <Skeleton className="h-[420px]" />
        </div>
      </div>
    );
  }

  const k = data.kpis;
  const sourceRows = Object.keys(SOURCES)
    .map((key) => ({ key, ...SOURCES[key], value: data.bySource.find((r) => r._id === key)?.count || 0 }))
    .sort((a, b) => b.value - a.value);
  const sourceTotal = sourceRows.reduce((s, r) => s + r.value, 0);
  const periodTotal = trend.reduce((s, p) => s + p.current, 0);
  const funnelMax = Math.max(1, ...data.funnel.map((f) => f.count));
  const services = (data.byService || []).slice(0, 3).map((r) => ({ label: r._id, value: r.count }));
  const devices = data.devices || [];

  return (
    <div className="space-y-4 md:space-y-5">
      {header}

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <StatCard
          title="Total leads"
          icon={Users}
          value={k.leads30.toLocaleString("en-IN")}
          unit="Leads"
          delta={k.leads30Change}
          hint="vs previous"
          href="/admin/leads"
        />
        <StatCard
          title="New today"
          icon={UserPlus}
          value={k.leadsToday}
          extra={k.leads7 ? `+${k.leads7} wk` : undefined}
          hint={`${data.openLeads ?? 0} open in pipeline`}
          href="/admin/leads?stage=new"
        />
        <StatCard
          title="Conversion"
          icon={Target}
          value={`${k.conversion}%`}
          hint={`Won of ${data.leadsTotal ?? 0} leads`}
          href="/admin/leads?stage=won"
        />
        <StatCard
          title="Outstanding"
          icon={IndianRupee}
          value={formatInr(k.outstanding)}
          hint="Unpaid invoices"
          href="/admin/invoices"
        />
      </div>

      {/* Sources + trend */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)]">
        <Panel title="Lead sources" icon={GaugeIcon} href="/admin/leads">
          <div className="pt-4">
            <Gauge
              total={sourceTotal}
              caption="Total leads"
              slices={sourceRows.filter((r) => r.value > 0).map((r) => ({ label: r.label, value: r.value, color: r.color }))}
            />
          </div>
          <ul className="mt-6 space-y-4">
            {sourceRows.map((r) => (
              <li key={r.key} className="flex items-center gap-3">
                <span className="size-2 shrink-0 rounded-full" style={{ background: r.color, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)" }} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium">{r.label}</p>
                  <p className="mt-0.5 flex items-center gap-3 text-[12.5px] text-[#71717a]">
                    {r.value} {r.value === 1 ? "lead" : "leads"}
                    <span className="font-semibold text-[#0a0a0a]">{sourceTotal ? Math.round((r.value / sourceTotal) * 100) : 0}%</span>
                  </p>
                </div>
                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#f1f1f2] sm:w-28">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${sourceTotal ? (r.value / sourceTotal) * 100 : 0}%`, background: r.color === "#d4d4d8" ? "#a1a1aa" : r.color }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title="Leads trend"
          icon={ChartColumn}
          href="/admin/analytics"
          actions={
            <span className="hidden rounded-[10px] border border-[#ececec] px-2.5 py-1.5 text-[12.5px] text-[#3f3f46] sm:inline">
              Last {days} days
            </span>
          }
        >
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[28px] leading-none font-semibold tracking-[-0.04em] md:text-[32px]">{periodTotal}</p>
            <Delta value={k.leads30Change} />
            <span className="text-[13px] text-[#71717a]">leads this period</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
            <span className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#ff6149]" /> This period
            </span>
            <span className="flex items-center gap-2 text-[#52525b]">
              <span className="size-2 rounded-full bg-[#d4d4d8]" /> Previous
            </span>
            <span className="ml-auto flex items-center gap-1.5 text-[#52525b]">
              Avg / day: <b className="text-[#0a0a0a]">{(periodTotal / days).toFixed(1)}</b>
              <span className="size-2 rounded-full bg-[#16a34a]" />
            </span>
          </div>
          <div className="mt-3 -mx-1 min-w-0 overflow-hidden">
            <TrendChart data={trend} />
          </div>
        </Panel>
      </div>

      {/* Recent leads + services + visitors */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)]">
        <Panel title="Recent leads" icon={Clock} href="/admin/leads" className="lg:order-1">
          <p className="mb-3 text-[14px] text-[#3f3f46]">New enquiries</p>
          {data.recentLeads?.length ? (
            <ul className="space-y-2.5">
              {data.recentLeads.map((l) => (
                <li key={l._id}>
                  <Link
                    href={`/admin/leads/${l._id}`}
                    className="flex items-center gap-3 rounded-[14px] border border-[#ececec] bg-[#fcfcfc] p-3 transition hover:border-[#d4d4d8] hover:bg-white"
                  >
                    <Avatar name={l.name} size={40} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14.5px] font-medium">{l.name}</p>
                      <p className="mt-0.5 flex items-center gap-2 truncate text-[12.5px] text-[#71717a]">
                        <span className="truncate">{l.services?.[0] || SOURCES[l.source]?.label || l.source}</span>
                        <span className="shrink-0 text-[#ff6149]">{ago(l.createdAt)}</span>
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="text-[12.5px] font-semibold">{l.budget || "—"}</span>
                      <StageBadge stage={l.stage} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Empty title="No leads yet" body="Website enquiries will appear here." />
          )}
        </Panel>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:order-2">
          <Panel title="Top services" icon={Layers} href="/admin/leads">
            <div className="mb-4 flex items-center justify-between text-[13px] text-[#3f3f46]">
              <span>Requested this period</span>
              <span className="flex items-center gap-1.5 font-medium text-[#0a0a0a]">
                {services.reduce((s, r) => s + r.value, 0)} picks <span className="size-2 rounded-full bg-[#16a34a]" />
              </span>
            </div>
            {services.length ? (
              <HatchBars rows={services.map((s) => ({ ...s, label: s.label.replace(/\s*\(.*\)/, "") }))} />
            ) : (
              <Empty title="No data yet" body="Service picks from forms show here." />
            )}
          </Panel>

          <Panel title="Website visitors" icon={Eye} href="/admin/analytics">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[28px] leading-none font-semibold tracking-[-0.04em] md:text-[32px]">
                {data.website.visitors.toLocaleString("en-IN")}
              </p>
              <span className="rounded-md bg-[#ecfdf3] px-1.5 py-0.5 text-[12px] font-semibold text-[#16a34a]">
                {data.website.formConversion}% form CVR
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {(devices.length ? devices : [{ _id: "mobile", count: 0 }, { _id: "desktop", count: 0 }, { _id: "tablet", count: 0 }]).map((d) => (
                <li key={d._id} className="flex items-center justify-between">
                  <span className="text-[#3f3f46] capitalize">{d._id || "unknown"} :</span>
                  <span className="flex items-center gap-2 font-medium">
                    {d.count} people <span className="size-2 rounded-full" style={{ background: DEVICE_DOT[d._id] || "#d4d4d8" }} />
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Heatmap cells={data.heatmap || []} />
            </div>
          </Panel>
        </div>
      </div>

      {/* Pipeline + my day + activity */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Panel title="Pipeline" icon={ListTodo} href="/admin/leads">
          <ul className="space-y-3">
            {STAGES.map((stage) => {
              const count = data.funnel.find((f) => f._id === stage)?.count || 0;
              return (
                <li key={stage}>
                  <Link href={`/admin/leads?stage=${stage}`} className="block">
                    <div className="mb-1.5 flex items-center justify-between text-[13px]">
                      <span className="text-[#3f3f46] capitalize">{stage.replace(/_/g, " ")}</span>
                      <span className="font-semibold">{count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#f1f1f2]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(count / funnelMax) * 100}%`,
                          background: stage === "won" ? "#16a34a" : stage === "lost" ? "#d4d4d8" : stage === "new" ? "#ff6149" : "#27272a",
                        }}
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title="My day" icon={CalendarClock}>
          {!data.followUps.length && !data.tasks.length && !data.unassigned.length ? (
            <Empty title="Clear day" body="No follow-ups or tasks due." />
          ) : (
            <ul className="space-y-2">
              {data.followUps.map((l) => (
                <li key={l._id}>
                  <Link href={`/admin/leads/${l._id}`} className="flex items-center gap-3 rounded-xl px-1 py-1.5 hover:bg-[#fafafa]">
                    <span className="grid size-9 place-items-center rounded-xl bg-[#fff1ee] text-[#ff6149]">
                      <CalendarClock size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-medium">Follow up · {l.name}</span>
                      <span className="block text-[12px] text-[#71717a]">{formatIst(l.nextFollowUpAt)}</span>
                    </span>
                  </Link>
                </li>
              ))}
              {data.tasks.map((t) => (
                <li key={t._id} className="flex items-center gap-3 px-1 py-1.5">
                  <span className="grid size-9 place-items-center rounded-xl bg-[#f4f4f5] text-[#27272a]">
                    <ListTodo size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-medium">{t.title}</span>
                    <span className="block text-[12px] text-[#71717a]">{formatIst(t.dueAt)}</span>
                  </span>
                </li>
              ))}
              {data.unassigned.map((l) => (
                <li key={l._id}>
                  <Link href={`/admin/leads/${l._id}`} className="flex items-center gap-3 rounded-xl px-1 py-1.5 hover:bg-[#fafafa]">
                    <span className="grid size-9 place-items-center rounded-xl bg-[#0a0a0a] text-white">
                      <UserPlus size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-medium">{l.name}</span>
                      <span className="block text-[12px] text-[#71717a]">Unassigned new lead</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Recent activity" icon={ActivityIcon} className="md:col-span-2 xl:col-span-1">
          {data.activity.length ? (
            <ol className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-[#ececec]">
              {data.activity.slice(0, 7).map((a) => (
                <li key={a._id} className="relative pl-6">
                  <span className="absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-white bg-[#27272a] ring-1 ring-[#e4e4e7]" />
                  <p className="text-[13.5px] leading-snug">{a.body || a.type.replace(/_/g, " ")}</p>
                  <p className="mt-0.5 text-[12px] text-[#71717a]">
                    {a.createdBy?.name ? `${a.createdBy.name} · ` : ""}
                    {ago(a.createdAt)}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <Empty title="Nothing yet" body="Activity on leads will show here." />
          )}
        </Panel>
      </div>

      {data.website.topPages.length ? (
        <Panel title="Top pages" icon={Eye} href="/admin/analytics">
          <ul className="divide-y divide-[#f1f1f2]">
            {data.website.topPages.map((p) => (
              <li key={p._id} className="flex items-center justify-between gap-3 py-2.5 text-[13.5px]">
                <span className="truncate text-[#3f3f46]">{p._id}</span>
                <span className="shrink-0 font-semibold">{p.count.toLocaleString("en-IN")} views</span>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}
    </div>
  );
}
