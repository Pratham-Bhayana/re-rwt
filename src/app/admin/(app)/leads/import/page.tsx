"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Copy, FileSpreadsheet, Link2, RefreshCw, Trash2, Upload, Zap } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { Badge, Button, Card, Input, Label, PageHeader, Segmented, Select, Textarea, Toast } from "@/components/admin/ui";
import { decodeFileBuffer, looksLikeMetaLeads, parseTable, type TableRow } from "@/lib/table-parse";
import { formatIst } from "@/lib/format";

type Summary = { created: number; updated: number; duplicates: number; skipped: number; errors: { row: number; reason: string }[] };

type Source = {
  _id: string;
  name: string;
  kind: "google_sheet" | "sheet_push" | "meta_api";
  sheetUrl?: string;
  pushToken?: string;
  tags: string[];
  autoSync: boolean;
  intervalMinutes: number;
  notifyNew: boolean;
  lastSyncedAt?: string;
  lastStatus: "never" | "ok" | "error";
  lastMessage: string;
  stats?: { runs: number; created: number; updated: number; skipped: number };
};

type SourcesResponse = {
  items: Source[];
  meta: { configured: boolean; webhookReady: boolean; webhookUrl: string };
  pushUrl: string;
  cronReady: boolean;
};

const FIELDS = [
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["company", "Clinic / company"],
  ["city", "City"],
  ["website", "Website / Maps / Instagram"],
  ["services", "Services / speciality"],
  ["budget", "Budget"],
  ["timeline", "Timeline"],
  ["details", "Notes"],
] as const;

const KIND_LABEL: Record<Source["kind"], string> = {
  google_sheet: "Google Sheet",
  sheet_push: "Private sheet (Apps Script)",
  meta_api: "Meta API",
};

type Tab = "file" | "sheet" | "meta" | "push";

function appsScript(pushUrl: string, token: string) {
  return `// Rise With Tech CRM — push new rows from this sheet every 5 minutes.
// 1. Extensions → Apps Script → paste this → Save.
// 2. Run "pushLeads" once and allow access.
// 3. Triggers (clock icon) → Add trigger → pushLeads → Time-driven → Every 5 minutes.
const RWT_URL = "${pushUrl}";
const RWT_TOKEN = "${token}";

function pushLeads() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) return;
  const headers = values[0];
  const props = PropertiesService.getScriptProperties();
  const from = Number(props.getProperty("lastRow") || 1);
  const rows = values.slice(from).map(function (r) {
    const o = {};
    headers.forEach(function (h, i) { o[h] = r[i]; });
    return o;
  });
  if (!rows.length) return;
  for (let i = 0; i < rows.length; i += 200) {
    const res = UrlFetchApp.fetch(RWT_URL, {
      method: "post",
      contentType: "application/json",
      headers: { "x-rwt-token": RWT_TOKEN },
      payload: JSON.stringify({ rows: rows.slice(i, i + 200) }),
      muteHttpExceptions: true,
    });
    if (res.getResponseCode() !== 200) throw new Error(res.getContentText());
  }
  props.setProperty("lastRow", String(values.length));
}
`;
}

export default function ImportAndSyncPage() {
  const [tab, setTab] = useState<Tab>("sheet");
  const [toast, setToast] = useState("");
  const [data, setData] = useState<SourcesResponse | null>(null);
  const [busy, setBusy] = useState<string>("");
  const [role, setRole] = useState("");
  const [pendingSource, setPendingSource] = useState<Source | null>(null);

  async function loadSources() {
    try {
      setData(await adminFetch<SourcesResponse>("/api/admin/lead-syncs"));
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not load sources");
    }
  }
  useEffect(() => {
    Promise.resolve().then(loadSources);
    adminFetch<{ user: { role: string } }>("/api/admin/auth/me")
      .then((json) => setRole(json.user.role))
      .catch(() => undefined);
  }, []);

  function flash(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 3500);
  }

  /** Runs a pull sync until the backlog is empty (each call handles ~60 leads). */
  async function syncNow(id: string) {
    setBusy(id);
    let created = 0;
    let updated = 0;
    try {
      for (let i = 0; i < 20; i += 1) {
        const json = await adminFetch<{ result: Summary & { remaining?: number } }>(`/api/admin/lead-syncs/${id}/run`, { method: "POST" });
        created += json.result.created;
        updated += json.result.updated;
        if (!json.result.remaining) break;
      }
      flash(`Synced: ${created} new lead${created === 1 ? "" : "s"}${updated ? `, ${updated} refreshed` : ""}`);
    } catch (error) {
      flash(error instanceof Error ? error.message : "Sync failed");
    } finally {
      setBusy("");
      loadSources();
    }
  }

  async function patchSource(id: string, body: Record<string, unknown>) {
    try {
      await adminFetch(`/api/admin/lead-syncs/${id}`, { method: "PATCH", body: JSON.stringify(body) });
      loadSources();
    } catch (error) {
      flash(error instanceof Error ? error.message : "Could not save");
    }
  }

  async function removeSource() {
    if (!pendingSource) return;
    try {
      await adminFetch(`/api/admin/lead-syncs/${pendingSource._id}`, { method: "DELETE" });
      setToast(`Deleted ${pendingSource.name}`);
      setPendingSource(null);
      loadSources();
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not delete");
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Import & sync leads"
        subtitle="Bring in Meta ad leads and contact lists, and keep them syncing automatically."
        actions={
          <Link href="/admin/leads">
            <Button variant="light" tabIndex={-1}>
              <ArrowLeft size={15} /> Back to leads
            </Button>
          </Link>
        }
      />

      {data?.items.length ? (
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">Connected sources</h2>
            {!data.cronReady ? <Badge tone="warn">Auto-sync needs CRON_SECRET + a scheduled cron</Badge> : null}
          </div>
          <ul className="divide-y divide-[#f1f1f2]">
            {data.items.map((s) => (
              <li key={s._id} className="flex flex-col gap-3 py-3 md:flex-row md:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{s.name}</p>
                    <Badge>{KIND_LABEL[s.kind]}</Badge>
                    <Badge tone={s.lastStatus === "ok" ? "good" : s.lastStatus === "error" ? "bad" : "neutral"}>
                      {s.lastStatus === "never" ? "not synced yet" : s.lastStatus}
                    </Badge>
                    {s.tags.map((t) => (
                      <Badge key={t} tone="accent">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <p className="mt-1 text-[12.5px] text-[#71717a]">
                    {s.lastSyncedAt ? `Last sync ${formatIst(s.lastSyncedAt)} · ${s.lastMessage}` : "Waiting for first sync"}
                    {s.stats?.created ? ` · ${s.stats.created} leads imported in total` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {s.kind !== "sheet_push" ? (
                    <>
                      <label className="flex items-center gap-1.5 text-[12.5px]">
                        <input type="checkbox" checked={s.autoSync} onChange={(e) => patchSource(s._id, { autoSync: e.target.checked })} />
                        Auto-sync every
                      </label>
                      <Select
                        className="!mt-0 !w-auto !py-1.5"
                        value={s.intervalMinutes}
                        onChange={(e) => patchSource(s._id, { intervalMinutes: Number(e.target.value) })}
                      >
                        {[5, 15, 30, 60, 180].map((m) => (
                          <option key={m} value={m}>
                            {m < 60 ? `${m} min` : `${m / 60} h`}
                          </option>
                        ))}
                      </Select>
                      <Button variant="light" className="h-9" disabled={busy === s._id} onClick={() => syncNow(s._id)}>
                        <RefreshCw size={14} className={busy === s._id ? "animate-spin" : ""} /> Sync now
                      </Button>
                    </>
                  ) : null}
                  <label className="flex items-center gap-1.5 text-[12.5px]">
                    <input type="checkbox" checked={s.notifyNew} onChange={(e) => patchSource(s._id, { notifyNew: e.target.checked })} />
                    Notify on new leads
                  </label>
                  {role === "admin" ? (
                    <Button variant="ghost" className="h-9 text-[#dc2626]" onClick={() => setPendingSource(s)} aria-label={`Delete ${s.name}`}>
                      <Trash2 size={15} />
                    </Button>
                  ) : null}
                </div>
                {s.kind === "sheet_push" && data ? <PushScript url={data.pushUrl} token={s.pushToken || ""} onCopied={() => flash("Script copied")} /> : null}
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: "sheet", label: "Google Sheet (auto)" },
          { value: "file", label: "Upload file" },
          { value: "meta", label: "Meta API (realtime)" },
          { value: "push", label: "Private sheet" },
        ]}
      />

      {tab === "file" ? <FileImport onDone={flash} /> : null}
      {tab === "sheet" ? <SheetConnect onConnected={(id) => { loadSources(); syncNow(id); }} onError={flash} /> : null}
      {tab === "meta" && data ? <MetaConnect info={data.meta} onConnected={(id) => { loadSources(); syncNow(id); }} onError={flash} /> : null}
      {tab === "push" ? <PushConnect onCreated={() => loadSources()} onError={flash} /> : null}

      <ConfirmDelete
        open={Boolean(pendingSource)}
        title={`Delete ${pendingSource?.name || "sync source"}?`}
        body={`Delete ${pendingSource?.name || "this sync source"}? This cannot be undone. Leads already imported stay in the CRM.`}
        onClose={() => setPendingSource(null)}
        onConfirm={removeSource}
      />
      <Toast message={toast} />
    </div>
  );
}

function PushScript({ url, token, onCopied }: { url: string; token: string; onCopied: () => void }) {
  const [open, setOpen] = useState(false);
  const script = appsScript(url, token);
  return (
    <div className="w-full md:w-auto">
      <Button variant="light" className="h-9" onClick={() => setOpen(!open)}>
        {open ? "Hide script" : "Show Apps Script"}
      </Button>
      {open ? (
        <div className="mt-2 md:fixed md:inset-x-[12%] md:bottom-8 md:z-50">
          <Card className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium">Paste in Extensions → Apps Script of your sheet</p>
              <div className="flex gap-2">
                <Button
                  variant="light"
                  className="h-8"
                  onClick={async () => {
                    await navigator.clipboard.writeText(script);
                    onCopied();
                  }}
                >
                  <Copy size={14} /> Copy
                </Button>
                <Button variant="ghost" className="h-8" onClick={() => setOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
            <pre className="max-h-[50vh] overflow-auto rounded-xl bg-[#0a0a0a] p-3 text-[11.5px] leading-relaxed text-white">{script}</pre>
          </Card>
        </div>
      ) : null}
    </div>
  );
}

function SheetConnect({ onConnected, onError }: { onConnected: (id: string) => void; onError: (m: string) => void }) {
  const [name, setName] = useState("RWT Doctor Leads (Meta)");
  const [sheetUrl, setSheetUrl] = useState("");
  const [tags, setTags] = useState("Doctors campaign");
  const [syncEvery, setSyncEvery] = useState(15);
  const [notify, setNotify] = useState(true);
  const [preview, setPreview] = useState<{ headers: string[]; sample: TableRow[]; total: number; meta: boolean } | null>(null);
  const [checking, setChecking] = useState(false);
  const [saving, setSaving] = useState(false);

  return (
    <Card className="max-w-3xl space-y-4">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#ecfdf3] text-[#15803d]">
          <FileSpreadsheet size={18} />
        </span>
        <div>
          <h2 className="text-[16px] font-semibold">Connect the Meta leads Google Sheet</h2>
          <p className="mt-0.5 text-[13px] text-[#71717a]">
            Imports every existing lead now, then checks the sheet on a schedule and adds new rows. Leads keep their campaign, ad set, ad
            and form, so you can filter by campaign.
          </p>
        </div>
      </div>
      <ol className="list-decimal space-y-1 pl-5 text-[12.5px] text-[#52525b]">
        <li>Open the sheet in Google Sheets → Share → General access → “Anyone with the link” → Viewer.</li>
        <li>Copy the link from the address bar (keep the #gid=… part if the leads are on another tab).</li>
        <li>Paste it below, check it, and connect.</li>
      </ol>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <Label>Name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <Label>Tags for these leads (comma separated)</Label>
          <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Doctors campaign" />
        </div>
      </div>
      <div>
        <Label>Google Sheets link</Label>
        <div className="flex gap-2">
          <Input value={sheetUrl} onChange={(e) => { setSheetUrl(e.target.value); setPreview(null); }} placeholder="https://docs.google.com/spreadsheets/d/…/edit#gid=0" />
          <Button
            variant="light"
            className="mt-1.5"
            disabled={!sheetUrl || checking}
            onClick={async () => {
              setChecking(true);
              try {
                setPreview(await adminFetch("/api/admin/lead-syncs/preview", { method: "POST", body: JSON.stringify({ sheetUrl }) }));
              } catch (error) {
                onError(error instanceof Error ? error.message : "Could not read the sheet");
              } finally {
                setChecking(false);
              }
            }}
          >
            <Link2 size={15} /> {checking ? "Checking…" : "Check sheet"}
          </Button>
        </div>
      </div>
      {preview ? (
        <div className="rounded-xl border border-[#ececec] bg-[#fafafa] p-3 text-[12.5px]">
          <p className="flex flex-wrap items-center gap-2 font-medium">
            <CheckCircle2 size={15} className="text-[#15803d]" /> {preview.total} rows found
            {preview.meta ? <Badge tone="good">Meta lead-ads format detected</Badge> : <Badge tone="warn">Not a Meta sheet — columns will be matched by name</Badge>}
          </p>
          <p className="mt-1 truncate text-[#71717a]">Columns: {preview.headers.join(" · ")}</p>
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-4 text-[13px]">
        <label className="flex items-center gap-2">
          Check for new leads every
          <Select className="!mt-0 !w-auto !py-1.5" value={syncEvery} onChange={(e) => setSyncEvery(Number(e.target.value))}>
            {[5, 15, 30, 60].map((m) => (
              <option key={m} value={m}>
                {m} min
              </option>
            ))}
          </Select>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} />
          Email + push me for each new lead (not for the first import)
        </label>
      </div>
      <Button
        disabled={!preview || saving}
        onClick={async () => {
          setSaving(true);
          try {
            const json = await adminFetch<{ item: { _id: string } }>("/api/admin/lead-syncs", {
              method: "POST",
              body: JSON.stringify({ kind: "google_sheet", name, sheetUrl, tags, intervalMinutes: syncEvery, notifyNew: notify }),
            });
            onConnected(json.item._id);
          } catch (error) {
            onError(error instanceof Error ? error.message : "Could not connect");
          } finally {
            setSaving(false);
          }
        }}
      >
        <Zap size={15} /> Connect & import existing leads
      </Button>
    </Card>
  );
}

function MetaConnect({
  info,
  onConnected,
  onError,
}: {
  info: SourcesResponse["meta"];
  onConnected: (id: string) => void;
  onError: (m: string) => void;
}) {
  const [tags, setTags] = useState("");
  return (
    <Card className="max-w-3xl space-y-4">
      <div>
        <h2 className="text-[16px] font-semibold">Meta API — every form, realtime</h2>
        <p className="mt-0.5 text-[13px] text-[#71717a]">
          Reads leads straight from Meta for all lead forms on the Page (last 90 days), then adds new leads within seconds through the
          webhook. No sheet needed, and it covers every future campaign automatically.
        </p>
      </div>
      <div className="grid gap-2 text-[13px]">
        <p className="flex items-center gap-2">
          <Badge tone={info.configured ? "good" : "warn"}>{info.configured ? "Page token found" : "Not configured"}</Badge>
          META_PAGE_ID + META_PAGE_ACCESS_TOKEN
        </p>
        <p className="flex items-center gap-2">
          <Badge tone={info.webhookReady ? "good" : "neutral"}>{info.webhookReady ? "Webhook ready" : "Optional"}</Badge>
          META_APP_SECRET + META_WEBHOOK_VERIFY_TOKEN for realtime
        </p>
      </div>
      <div className="rounded-xl bg-[#fafafa] p-3 text-[12.5px] leading-relaxed text-[#52525b]">
        <p className="font-medium text-[#0a0a0a]">One-time setup (developers.facebook.com)</p>
        <ol className="mt-1 list-decimal space-y-1 pl-5">
          <li>Create a Business app, add the Webhooks and Marketing API products.</li>
          <li>Generate a long-lived Page access token with leads_retrieval, pages_manage_ads, pages_show_list and pages_read_engagement.</li>
          <li>Add the four env variables on Netlify and redeploy.</li>
          <li>
            Webhooks → Page → subscribe to <b>leadgen</b> with callback URL <code className="break-all">{info.webhookUrl}</code> and your verify token.
          </li>
          <li>In Meta Business Suite → Leads Access, allow the app (if Leads Access Manager is on).</li>
        </ol>
      </div>
      <div className="max-w-sm">
        <Label>Tags for these leads (optional)</Label>
        <Input value={tags} onChange={(e) => setTags(e.target.value)} />
      </div>
      <Button
        disabled={!info.configured}
        onClick={async () => {
          try {
            const json = await adminFetch<{ item: { _id: string } }>("/api/admin/lead-syncs", {
              method: "POST",
              body: JSON.stringify({ kind: "meta_api", name: "Meta lead ads (API)", tags, intervalMinutes: 30 }),
            });
            onConnected(json.item._id);
          } catch (error) {
            onError(error instanceof Error ? error.message : "Could not connect");
          }
        }}
      >
        <Zap size={15} /> Connect & import last 90 days
      </Button>
    </Card>
  );
}

function PushConnect({ onCreated, onError }: { onCreated: () => void; onError: (m: string) => void }) {
  const [name, setName] = useState("Private leads sheet");
  const [tags, setTags] = useState("");
  return (
    <Card className="max-w-3xl space-y-4">
      <div>
        <h2 className="text-[16px] font-semibold">Private sheet (no public link)</h2>
        <p className="mt-0.5 text-[13px] text-[#71717a]">
          Keep the sheet private. A small Google Apps Script inside the sheet sends new rows to the CRM every 5 minutes. After creating it,
          click “Show Apps Script” in Connected sources and paste it into the sheet.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <Label>Name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <Label>Tags (optional)</Label>
          <Input value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>
      </div>
      <Button
        onClick={async () => {
          try {
            await adminFetch("/api/admin/lead-syncs", { method: "POST", body: JSON.stringify({ kind: "sheet_push", name, tags }) });
            onCreated();
          } catch (error) {
            onError(error instanceof Error ? error.message : "Could not create");
          }
        }}
      >
        Create & get script
      </Button>
    </Card>
  );
}

function FileImport({ onDone }: { onDone: (m: string) => void }) {
  const [fileName, setFileName] = useState("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<TableRow[]>([]);
  const [pasted, setPasted] = useState("");
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [tags, setTags] = useState("");
  const [notify, setNotify] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [result, setResult] = useState<Summary | null>(null);
  const isMeta = useMemo(() => looksLikeMetaLeads(headers), [headers]);

  function load(text: string, name: string) {
    const parsed = parseTable(text);
    setHeaders(parsed.headers);
    setRows(parsed.rows);
    setFileName(name);
    setResult(null);
    setMapping({});
  }

  async function runImport() {
    const total = rows.length;
    const sum: Summary = { created: 0, updated: 0, duplicates: 0, skipped: 0, errors: [] };
    setProgress({ done: 0, total });
    try {
      for (let i = 0; i < total; i += 40) {
        const chunk = rows.slice(i, i + 40);
        const json = await adminFetch<Summary>("/api/admin/leads/import", {
          method: "POST",
          body: JSON.stringify({ rows: chunk, mapping, tags, notify, fileName, mode: isMeta ? "meta" : "auto" }),
        });
        sum.created += json.created;
        sum.updated += json.updated;
        sum.duplicates += json.duplicates;
        sum.skipped += json.skipped;
        sum.errors.push(...json.errors.map((e) => ({ ...e, row: e.row + i })));
        setProgress({ done: Math.min(total, i + 40), total });
      }
      setResult(sum);
      onDone(`Imported ${sum.created} new lead${sum.created === 1 ? "" : "s"}`);
    } catch (error) {
      onDone(error instanceof Error ? error.message : "Import failed");
    } finally {
      setProgress(null);
    }
  }

  return (
    <Card className="max-w-4xl space-y-4">
      <div>
        <h2 className="text-[16px] font-semibold">Upload a file or paste rows</h2>
        <p className="mt-0.5 text-[13px] text-[#71717a]">
          Works with Meta “Download leads” CSVs (Ads Manager, Leads Center, Business Suite), a CSV exported from the Google Sheet, or any
          contact list. Duplicates (same Meta lead id, phone or email) are skipped.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#d4d4d8] p-6 text-center text-[13px] hover:bg-[#fafafa]">
          <Upload size={20} />
          <span className="font-medium">{fileName || "Choose CSV / TSV file"}</span>
          <span className="text-[12px] text-[#71717a]">From Meta, Google Sheets (File → Download → CSV) or Excel (Save as CSV)</span>
          <input
            type="file"
            className="hidden"
            accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              load(decodeFileBuffer(await file.arrayBuffer()), file.name);
            }}
          />
        </label>
        <div>
          <Textarea
            rows={5}
            value={pasted}
            onChange={(e) => setPasted(e.target.value)}
            placeholder="…or copy rows from Google Sheets (with the header row) and paste here"
            className="!mt-0"
          />
          <Button variant="light" className="mt-2" disabled={!pasted.trim()} onClick={() => load(pasted, "Pasted rows")}>
            Use pasted rows
          </Button>
        </div>
      </div>

      {headers.length ? (
        <>
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <Badge tone="dark">{rows.length} rows</Badge>
            {isMeta ? <Badge tone="good">Meta lead-ads format — campaign, ad set, ad and form are saved</Badge> : <Badge>Contact list</Badge>}
          </div>
          <details className="rounded-xl border border-[#ececec] p-3" open={!isMeta}>
            <summary className="cursor-pointer text-[13px] font-medium">Column matching {isMeta ? "(automatic — change only if needed)" : ""}</summary>
            <div className="mt-3 grid gap-2 md:grid-cols-2">
              {FIELDS.map(([field, label]) => (
                <label key={field} className="flex items-center justify-between gap-3 text-[13px]">
                  {label}
                  <Select className="!mt-0 !w-56" value={mapping[field] || ""} onChange={(e) => setMapping({ ...mapping, [field]: e.target.value })}>
                    <option value="">Auto-detect</option>
                    {headers.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </Select>
                </label>
              ))}
            </div>
          </details>
          <div className="overflow-x-auto rounded-xl border border-[#ececec]">
            <table className="min-w-full text-left text-[12px]">
              <thead className="bg-[#fafafa] text-[#71717a]">
                <tr>
                  {headers.slice(0, 10).map((h) => (
                    <th key={h} className="p-2 font-medium whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 4).map((r, i) => (
                  <tr key={i} className="border-t border-[#f1f1f2]">
                    {headers.slice(0, 10).map((h) => (
                      <td key={h} className="max-w-[180px] truncate p-2">
                        {r[h]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <Label>Tags for these leads (comma separated)</Label>
              <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="e.g. Doctors Dec 26, Cold list" />
            </div>
            <label className="flex items-center gap-2 pb-2 text-[13px]">
              <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} />
              Send notifications + auto emails
            </label>
          </div>
          <Button disabled={Boolean(progress)} onClick={runImport}>
            {progress ? `Importing ${progress.done}/${progress.total}…` : `Import ${rows.length} rows`}
          </Button>
        </>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-[#ececec] bg-[#fafafa] p-3 text-[13px]">
          <p className="font-medium">
            {result.created} new · {result.updated} refreshed · {result.duplicates} duplicates skipped · {result.skipped} not imported
          </p>
          {result.errors.length ? (
            <ul className="mt-2 list-disc pl-5 text-[12px] text-[#71717a]">
              {result.errors.slice(0, 10).map((e, i) => (
                <li key={i}>
                  Row {e.row}: {e.reason}
                </li>
              ))}
            </ul>
          ) : null}
          <Link href="/admin/leads?origin=meta" className="mt-2 inline-block text-[13px] font-medium text-[#ff6149]">
            View imported leads →
          </Link>
        </div>
      ) : null}
    </Card>
  );
}
