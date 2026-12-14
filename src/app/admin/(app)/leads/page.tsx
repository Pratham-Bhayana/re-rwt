"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Download, Plus, Search, Upload } from "lucide-react";
import { Avatar, Button, Card, Empty, Input, PageHeader, Segmented, Select, Skeleton, StageBadge, Toast } from "@/components/admin/ui";
import { LEAD_STAGES, LOST_REASONS } from "@/lib/constants";
import { formatIst } from "@/lib/format";

type Lead = {
  _id: string;
  name: string;
  phone: string;
  services: string[];
  budget: string;
  source: string;
  stage: string;
  score: number;
  assignedTo?: { name?: string } | null;
  createdAt: string;
  nextFollowUpAt?: string;
};

export default function LeadsPage() {
  const [view, setView] = useState<"table" | "kanban">("table");
  const [items, setItems] = useState<Lead[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [stage, setStage] = useState("");
  const [source, setSource] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [lostFor, setLostFor] = useState<string | null>(null);

  useEffect(() => {
    const st = new URLSearchParams(window.location.search).get("stage");
    if (st) Promise.resolve().then(() => setStage(st));
  }, []);

  const query = useMemo(() => {
    const p = new URLSearchParams({ page: String(page), limit: view === "kanban" ? "100" : "20" });
    if (q) p.set("q", q);
    if (stage) p.set("stage", stage);
    if (source) p.set("source", source);
    return p.toString();
  }, [page, q, stage, source, view]);

  async function load() {
    setLoading(true);
    try {
      const json = await adminFetch<{ items: Lead[]; total: number }>(`/api/admin/leads?${query}`);
      setItems(json.items || []);
      setTotal(json.total || 0);
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not load leads");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(load);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  async function move(id: string, next: string, lostReason?: string) {
    try {
      await adminFetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ stage: next, lostReason }),
      });
      setToast("Stage updated");
      load();
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not update");
    }
  }

  async function bulk(action: string, extra: Record<string, unknown> = {}) {
    if (!selected.length) return;
    await adminFetch("/api/admin/leads/bulk", { method: "POST", body: JSON.stringify({ ids: selected, action, ...extra }) });
    setSelected([]);
    setToast("Updated");
    load();
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Leads"
        subtitle={`${total} records`}
        actions={
          <>
            <Segmented
              value={view}
              onChange={setView}
              options={[
                { value: "table", label: "List" },
                { value: "kanban", label: "Board" },
              ]}
            />
            <Link href="/admin/leads/import" className="hidden sm:block">
              <Button variant="light" tabIndex={-1}>
                <Upload size={15} /> Import
              </Button>
            </Link>
            <a href={`/api/admin/leads/export?${query}`} className="hidden sm:block">
              <Button variant="light" tabIndex={-1}>
                <Download size={15} /> Export
              </Button>
            </a>
            <Link href="/admin/leads/new" className="hidden md:block">
              <Button tabIndex={-1}>
                <Plus size={16} /> Add lead
              </Button>
            </Link>
          </>
        }
      />

      <Card className="grid grid-cols-2 gap-2 !p-2.5 md:grid-cols-[minmax(0,2fr)_1fr_1fr_auto] md:items-center md:gap-2.5 md:!p-3">
        <div className="relative col-span-2 md:col-span-1">
          <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#71717a]" />
          <Input placeholder="Search name, email, phone" value={q} onChange={(e) => setQ(e.target.value)} className="!mt-0 pl-10" />
        </div>
        <Select value={stage} onChange={(e) => setStage(e.target.value)} className="!mt-0">
          <option value="">All stages</option>
          {LEAD_STAGES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
        <Select value={source} onChange={(e) => setSource(e.target.value)} className="!mt-0">
          <option value="">All sources</option>
          <option value="full_form">Full form</option>
          <option value="quick_popup">Quick popup</option>
          <option value="manual">Manual</option>
          <option value="import">Import</option>
        </Select>
        <div className={selected.length ? "col-span-2 md:col-span-1" : "hidden md:block"}>
          <Button variant="light" className="w-full" disabled={!selected.length} onClick={() => bulk("stage", { stage: "contacted" })}>
            Mark contacted{selected.length ? ` (${selected.length})` : ""}
          </Button>
        </div>
      </Card>

      {loading ? (
        <Skeleton className="h-64" />
      ) : !items.length ? (
        <Empty title="No leads yet" body="Website enquiries and manual leads will show up here." />
      ) : view === "table" ? (
        <>
        <ul className="space-y-2.5 md:hidden">
          {items.map((lead) => (
            <li key={lead._id}>
              <Link
                href={`/admin/leads/${lead._id}`}
                className="flex items-center gap-3 rounded-[18px] border border-[#ececec] bg-white p-3.5 active:scale-[0.99]"
              >
                <Avatar name={lead.name} size={44} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[15px] font-semibold">{lead.name}</p>
                    <span className="ml-auto shrink-0 text-[11.5px] text-[#a1a1aa]">{formatIst(lead.createdAt, false)}</span>
                  </div>
                  <p className="mt-0.5 truncate text-[12.5px] text-[#71717a]">{lead.services?.join(", ") || lead.phone}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <StageBadge stage={lead.stage} />
                    {lead.budget ? <span className="truncate text-[11.5px] font-medium text-[#3f3f46]">{lead.budget}</span> : null}
                    <span className="ml-auto shrink-0 rounded-md bg-[#f4f4f5] px-1.5 py-0.5 text-[11px] font-semibold">{lead.score}</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto rounded-[18px] border border-[#ececec] bg-white md:block">
          <table className="min-w-full text-left text-[13px]">
            <thead className="bg-[#fafafa] text-[12px] text-[#71717a]">
              <tr>
                <th className="p-3">
                  <input
                    type="checkbox"
                    checked={selected.length === items.length}
                    onChange={(e) => setSelected(e.target.checked ? items.map((i) => i._id) : [])}
                  />
                </th>
                {["Name", "Phone", "Services", "Budget", "Source", "Stage", "Score", "Assigned", "Created", "Follow-up"].map((h) => (
                  <th key={h} className="p-3 font-medium whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((lead) => (
                <tr key={lead._id} className="border-t border-[#f1f1f2] transition hover:bg-[#fcfcfc]">
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(lead._id)}
                      onChange={(e) =>
                        setSelected((cur) => (e.target.checked ? [...cur, lead._id] : cur.filter((id) => id !== lead._id)))
                      }
                    />
                  </td>
                  <td className="p-3">
                    <Link href={`/admin/leads/${lead._id}`} className="flex items-center gap-2.5 font-medium whitespace-nowrap hover:text-[#ff6149]">
                      <Avatar name={lead.name} size={30} />
                      {lead.name}
                    </Link>
                  </td>
                  <td className="p-3">{lead.phone}</td>
                  <td className="p-3">{lead.services?.join(", ")}</td>
                  <td className="p-3">{lead.budget || "—"}</td>
                  <td className="p-3">{lead.source}</td>
                  <td className="p-3">
                    <StageBadge stage={lead.stage} />
                  </td>
                  <td className="p-3">{lead.score}</td>
                  <td className="p-3">{lead.assignedTo?.name || "—"}</td>
                  <td className="p-3">{formatIst(lead.createdAt)}</td>
                  <td className="p-3">{formatIst(lead.nextFollowUpAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      ) : (
        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-4 md:mx-0 md:px-0">
          {LEAD_STAGES.map((col) => (
            <div
              key={col}
              className="w-[78vw] max-w-[280px] shrink-0 snap-start rounded-[18px] border border-[#ececec] bg-[#fafafa] p-3 md:w-auto md:min-w-[230px] md:flex-1"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const id = e.dataTransfer.getData("text/plain");
                if (col === "lost") setLostFor(id);
                else move(id, col);
              }}
            >
              <p className="mb-3 text-[12px] font-medium tracking-[0.08em] text-[#71717a] uppercase">{col.replace("_", " ")}</p>
              <div className="space-y-2">
                {items
                  .filter((l) => l.stage === col)
                  .map((lead) => (
                    <Link
                      key={lead._id}
                      href={`/admin/leads/${lead._id}`}
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData("text/plain", lead._id)}
                      className="block rounded-xl border border-[#ececec] bg-white p-3 shadow-[0_1px_2px_rgba(10,10,10,0.03)]"
                    >
                      <p className="text-[13px] font-medium">{lead.name}</p>
                      <p className="mt-1 text-[12px] text-[#71717a]">{lead.phone}</p>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {lostFor ? (
        <Card>
          <p className="text-[14px] font-medium">Why was this lead lost?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {LOST_REASONS.map((reason) => (
              <Button
                key={reason}
                variant="light"
                onClick={() => {
                  move(lostFor, "lost", reason);
                  setLostFor(null);
                }}
              >
                {reason}
              </Button>
            ))}
          </div>
        </Card>
      ) : null}

      <div className="flex items-center justify-between text-[13px]">
        <Button variant="light" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Previous
        </Button>
        <span>Page {page}</span>
        <Button variant="light" disabled={page * 20 >= total} onClick={() => setPage((p) => p + 1)}>
          Next
        </Button>
      </div>
      <Toast message={toast} />
    </div>
  );
}
