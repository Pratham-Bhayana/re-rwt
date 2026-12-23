"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Badge, Button, Card, Input, Select, Sheet, Skeleton, Textarea, Toast } from "@/components/admin/ui";
import { LEAD_STAGES, LOST_REASONS } from "@/lib/constants";
import { formatIst } from "@/lib/format";

type Detail = {
  item: Record<string, unknown> & {
    _id: string;
    name: string;
    phone: string;
    email: string;
    company: string;
    services: string[];
    budget: string;
    timeline: string;
    details: string;
    stage: string;
    score: number;
    source: string;
    tags: string[];
    whatsappOk: boolean;
    utm?: Record<string, string>;
    city?: string;
    website?: string;
    meta?: {
      leadId?: string;
      formName?: string;
      campaignName?: string;
      adsetName?: string;
      adName?: string;
      platform?: string;
      isOrganic?: boolean;
      createdTime?: string;
      syncSource?: string;
      lastSyncedAt?: string;
    };
    answers?: { question: string; answer: string }[];
    landingPage?: string;
    pageUrl?: string;
    referrer?: string;
    nextFollowUpAt?: string;
    assignedTo?: { _id: string; name: string } | string | null;
  };
  activities: { _id: string; type: string; body: string; createdAt: string; createdBy?: { name?: string } }[];
  tasks: { _id: string; title: string; done: boolean; dueAt?: string }[];
  enrollments: { _id: string; status: string; sequence?: { name?: string } }[];
  duplicates: { _id: string; name: string }[];
};

export default function LeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<Detail | null>(null);
  const [users, setUsers] = useState<{ _id: string; name: string }[]>([]);
  const [note, setNote] = useState("");
  const [task, setTask] = useState("");
  const [toast, setToast] = useState("");
  const [role, setRole] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  async function load() {
    const json = await adminFetch<Detail>(`/api/admin/leads/${id}`);
    setData(json);
  }

  useEffect(() => {
    load().catch((e) => setToast(e.message));
    adminFetch<{ user: { role: string } }>("/api/admin/auth/me")
      .then((json) => setRole(json.user.role))
      .catch(() => undefined);
    adminFetch<{ items: { _id: string; name: string }[] }>("/api/admin/users")
      .then((json) => setUsers(json.items || []))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!data) return <Skeleton className="h-80" />;
  const lead = data.item;
  const phoneDigits = lead.phone.replace(/\D/g, "").slice(-10);

  async function patch(body: Record<string, unknown>) {
    await adminFetch(`/api/admin/leads/${id}`, { method: "PATCH", body: JSON.stringify(body) });
    setToast("Saved");
    load();
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
      <div className="space-y-4">
        <Card>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-[24px] font-semibold tracking-[-0.04em]">{lead.name}</h1>
              <p className="mt-1 text-[13px] text-[#71717a]">
                {lead.company || "No company"} · score {lead.score} · {lead.source}
              </p>
            </div>
            <Badge tone="accent">{lead.stage}</Badge>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={`tel:+91${phoneDigits}`}>
              <Button variant="light">Call</Button>
            </a>
            <a href={`https://wa.me/91${phoneDigits}`} target="_blank" rel="noreferrer">
              <Button variant="light">WhatsApp</Button>
            </a>
            {lead.email ? (
              <a href={`mailto:${lead.email}`}>
                <Button variant="light">Email</Button>
              </a>
            ) : null}
            <Link href={`/admin/proposals/new?lead=${lead._id}`}>
              <Button>Create quotation</Button>
            </Link>
            <Button
              variant="accent"
              onClick={async () => {
                await adminFetch(`/api/admin/leads/${id}/convert`, { method: "POST", body: JSON.stringify({ createProject: true }) });
                setToast("Converted to client");
                load();
              }}
            >
              Convert to client
            </Button>
            {role === "admin" ? (
              <Button
                variant="ghost"
                className="text-[#dc2626] hover:bg-[#fef2f2] hover:text-[#dc2626]"
                onClick={() => setConfirmDelete(true)}
              >
                <Trash2 size={15} /> Delete
              </Button>
            ) : null}
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-medium">Enquiry</h2>
          <dl className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
            {[
              ["Phone", lead.phone],
              ["Email", lead.email || "—"],
              ["Clinic / company", lead.company || "—"],
              ["City", lead.city || "—"],
              ["WhatsApp", lead.whatsappOk ? "Yes" : "No"],
              ["Services", lead.services?.join(", ")],
              ["Budget", lead.budget || "—"],
              ["Timeline", lead.timeline || "—"],
              ["Details", lead.details || "—"],
              ["UTM source", lead.utm?.source || "—"],
              ["UTM campaign", lead.utm?.campaign || "—"],
              ["Landing", lead.landingPage || "—"],
              ["Page", lead.pageUrl || "—"],
              ["Referrer", lead.referrer || "—"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[#a1a1aa]">{k}</dt>
                <dd className="break-words whitespace-pre-line">{v}</dd>
              </div>
            ))}
            {lead.website ? (
              <div>
                <dt className="text-[#a1a1aa]">Website / profile</dt>
                <dd className="break-all">
                  <a className="text-[#ff6149] underline" href={/^https?:/.test(lead.website) ? lead.website : `https://${lead.website}`} target="_blank" rel="noreferrer">
                    {lead.website}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </Card>

        {lead.meta ? (
          <Card>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[15px] font-medium">Meta lead ad</h2>
              <Badge tone="accent">{lead.meta.platform === "instagram" ? "Instagram" : lead.meta.platform === "facebook" ? "Facebook" : "Meta"}{lead.meta.isOrganic ? " · organic" : ""}</Badge>
            </div>
            <dl className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
              {[
                ["Campaign", lead.meta.campaignName],
                ["Ad set", lead.meta.adsetName],
                ["Ad", lead.meta.adName],
                ["Form", lead.meta.formName],
                ["Submitted", lead.meta.createdTime ? formatIst(lead.meta.createdTime) : ""],
                ["Synced from", lead.meta.syncSource],
                ["Meta lead id", lead.meta.leadId],
              ]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[#a1a1aa]">{k}</dt>
                    <dd className="break-words">{v}</dd>
                  </div>
                ))}
            </dl>
            {lead.meta.campaignName ? (
              <Link href={`/admin/leads?metaCampaign=${encodeURIComponent(lead.meta.campaignName)}`} className="mt-3 inline-block text-[12.5px] font-medium text-[#ff6149]">
                All leads from this campaign →
              </Link>
            ) : null}
          </Card>
        ) : null}

        {lead.answers?.length ? (
          <Card>
            <h2 className="text-[15px] font-medium">Form answers</h2>
            <dl className="mt-3 space-y-2 text-[13px]">
              {lead.answers.map((a, i) => (
                <div key={i} className="rounded-xl bg-[#fafafa] px-3 py-2">
                  <dt className="text-[#71717a]">{a.question}</dt>
                  <dd className="font-medium break-words">{a.answer}</dd>
                </div>
              ))}
            </dl>
          </Card>
        ) : null}

        <Card>
          <h2 className="text-[15px] font-medium">Timeline</h2>
          <ul className="mt-3 space-y-3">
            {data.activities.map((a) => (
              <li key={a._id} className="border-l-2 border-[#ff5a3c] pl-3">
                <p className="text-[13px]">{a.body || a.type}</p>
                <p className="text-[11px] text-[#a1a1aa]">
                  {a.type} · {a.createdBy?.name || "System"} · {formatIst(a.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="space-y-3">
          <Select value={lead.stage} onChange={(e) => patch({ stage: e.target.value, lostReason: e.target.value === "lost" ? "Other" : undefined })}>
            {LEAD_STAGES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
          {lead.stage === "lost" ? (
            <Select onChange={(e) => patch({ stage: "lost", lostReason: e.target.value })}>
              {LOST_REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </Select>
          ) : null}
          <Select
            value={typeof lead.assignedTo === "object" && lead.assignedTo ? lead.assignedTo._id : ""}
            onChange={(e) => patch({ assignedTo: e.target.value || null })}
          >
            <option value="">Unassigned</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </Select>
          <Input
            type="datetime-local"
            defaultValue={lead.nextFollowUpAt ? new Date(lead.nextFollowUpAt).toISOString().slice(0, 16) : ""}
            onBlur={(e) => patch({ nextFollowUpAt: e.target.value ? new Date(e.target.value).toISOString() : null })}
          />
          <Input
            defaultValue={(lead.tags || []).join(", ")}
            placeholder="Tags, comma separated"
            onBlur={(e) =>
              patch({
                tags: e.target.value
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
              })
            }
          />
        </Card>

        <Card>
          <h2 className="text-[15px] font-medium">Note / call</h2>
          <Textarea className="mt-2" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="mt-2 flex gap-2">
            <Button
              onClick={async () => {
                await adminFetch(`/api/admin/leads/${id}/activities`, { method: "POST", body: JSON.stringify({ type: "note", body: note }) });
                setNote("");
                load();
              }}
            >
              Add note
            </Button>
            <Button
              variant="light"
              onClick={async () => {
                await adminFetch(`/api/admin/leads/${id}/activities`, {
                  method: "POST",
                  body: JSON.stringify({ type: "call", body: note || "Call logged", outcome: "connected" }),
                });
                setNote("");
                load();
              }}
            >
              Log call
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-medium">Tasks</h2>
          <div className="mt-2 flex gap-2">
            <Input value={task} onChange={(e) => setTask(e.target.value)} placeholder="Follow up tomorrow" />
            <Button
              onClick={async () => {
                await adminFetch(`/api/admin/leads/${id}/tasks`, { method: "POST", body: JSON.stringify({ title: task }) });
                setTask("");
                load();
              }}
            >
              Add
            </Button>
          </div>
          <ul className="mt-3 space-y-2 text-[13px]">
            {data.tasks.map((t) => (
              <li key={t._id} className="flex items-center justify-between gap-2">
                <span className={t.done ? "line-through text-[#a1a1aa]" : ""}>{t.title}</span>
                <Button
                  variant="ghost"
                  onClick={async () => {
                    await adminFetch(`/api/admin/tasks/${t._id}`, { method: "PATCH", body: JSON.stringify({ done: !t.done }) });
                    load();
                  }}
                >
                  {t.done ? "Undo" : "Done"}
                </Button>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="text-[15px] font-medium">Sequences</h2>
          <ul className="mt-2 space-y-2 text-[13px]">
            {data.enrollments.map((e) => (
              <li key={e._id} className="flex items-center justify-between">
                <span>
                  {e.sequence?.name || "Sequence"} · {e.status}
                </span>
                {e.status === "active" ? (
                  <Button
                    variant="ghost"
                    onClick={async () => {
                      await adminFetch(`/api/admin/enrollments/${e._id}/stop`, { method: "POST" });
                      load();
                    }}
                  >
                    Stop
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        </Card>

        {data.duplicates.length ? (
          <Card>
            <h2 className="text-[15px] font-medium">Linked duplicates</h2>
            <ul className="mt-2 space-y-1 text-[13px]">
              {data.duplicates.map((d) => (
                <li key={d._id}>
                  <Link href={`/admin/leads/${d._id}`} className="underline">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
      </div>
      <Sheet
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={`Delete lead ${lead.name}?`}
        footer={
          <>
            <Button variant="light" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
            <Button
              className="bg-[#dc2626] hover:bg-[#b91c1c]"
              disabled={deleting}
              onClick={async () => {
                setDeleting(true);
                try {
                  await adminFetch(`/api/admin/leads/${id}`, { method: "DELETE" });
                  setToast("Lead deleted");
                  setConfirmDelete(false);
                  window.setTimeout(() => router.replace("/admin/leads"), 600);
                } catch (e) {
                  setToast(e instanceof Error ? e.message : "Could not delete");
                  setDeleting(false);
                  setConfirmDelete(false);
                }
              }}
            >
              <Trash2 size={15} /> {deleting ? "Deleting…" : "Delete permanently"}
            </Button>
          </>
        }
      >
        <p className="text-[14px] leading-relaxed text-[#3f3f46]">
          Delete lead {lead.name}? This cannot be undone. A lead with a linked quotation or invoice cannot be deleted unless it is a test lead.
        </p>
      </Sheet>
      <Toast message={toast} />
    </div>
  );
}
