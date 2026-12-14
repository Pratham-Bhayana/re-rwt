"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw, Search, Sparkles, Zap } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { EmailThumb } from "@/components/admin/EmailPreview";
import { Badge, Button, Empty, Input, PageHeader, Sheet, Skeleton, Toast } from "@/components/admin/ui";
import { previewEmail } from "@/lib/email-brand";
import { DEFAULT_TEMPLATES, SYSTEM_SLUGS, TEMPLATE_CATEGORIES } from "@/lib/email-templates";

type Tpl = {
  _id: string;
  name: string;
  slug: string;
  subject: string;
  preheader?: string;
  description?: string;
  category: string;
  marketing: boolean;
  active: boolean;
  html: string;
  updatedAt?: string;
};

const CAT_LABEL: Record<string, string> = Object.fromEntries(TEMPLATE_CATEGORIES.map((c) => [c.value, c.label]));

export default function TemplatesPage() {
  const [items, setItems] = useState<Tpl[] | null>(null);
  const [canEdit, setCanEdit] = useState(false);
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmAll, setConfirmAll] = useState(false);

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 2600);
  };

  const load = useCallback(async () => {
    const json = await adminFetch<{ items: Tpl[]; canEdit: boolean }>("/api/admin/templates");
    setItems(json.items || []);
    setCanEdit(Boolean(json.canEdit));
  }, []);

  useEffect(() => {
    Promise.resolve().then(load).catch(() => setItems([]));
  }, [load]);

  async function install(mode: "missing" | "all") {
    setBusy(true);
    try {
      const r = await adminFetch<{ created: number; updated: number }>("/api/admin/templates/install", {
        method: "POST",
        body: JSON.stringify({ mode }),
      });
      flash(mode === "all" ? `Branded templates restored (${r.created + r.updated})` : `${r.created} branded templates added`);
      await load();
    } catch (e) {
      flash(e instanceof Error ? e.message : "Could not install");
    } finally {
      setBusy(false);
      setConfirmAll(false);
    }
  }

  const missing = useMemo(
    () => (items ? DEFAULT_TEMPLATES.filter((d) => !items.some((i) => i.slug === d.slug)).length : 0),
    [items],
  );

  const docs = useMemo(() => {
    const map: Record<string, string> = {};
    const origin = typeof window !== "undefined" ? window.location.origin : "https://risewithtech.com";
    (items || []).forEach((t) => {
      map[t._id] = previewEmail({ html: t.html, preheader: t.preheader, marketing: t.marketing, siteUrl: origin });
    });
    return map;
  }, [items]);

  const list = (items || []).filter(
    (t) =>
      (cat === "all" || t.category === cat) &&
      `${t.name} ${t.subject} ${t.description || ""}`.toLowerCase().includes(q.toLowerCase()),
  );
  const cats = [{ value: "all", label: "All" }, ...TEMPLATE_CATEGORIES];

  return (
    <div className="space-y-4 md:space-y-5">
      <PageHeader
        title="Email templates"
        subtitle={items ? `${items.length} templates · branded with Rise With Tech` : "Loading…"}
        actions={
          canEdit ? (
            <>
              {missing ? (
                <Button variant="accent" disabled={busy} onClick={() => install("missing")}>
                  <Sparkles size={16} /> Add {missing} branded
                </Button>
              ) : null}
              <Button variant="light" disabled={busy} onClick={() => setConfirmAll(true)} className="hidden sm:inline-flex">
                <RefreshCw size={15} /> Restore defaults
              </Button>
              <Link href="/admin/email/templates/new">
                <Button tabIndex={-1}>
                  <Plus size={16} /> New
                </Button>
              </Link>
            </>
          ) : null
        }
      />

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-1 md:flex-wrap md:px-0">
          {cats.map((c) => {
            const count = c.value === "all" ? items?.length || 0 : (items || []).filter((t) => t.category === c.value).length;
            return (
              <button
                key={c.value}
                onClick={() => setCat(c.value)}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-[13px] font-medium transition ${
                  cat === c.value ? "border-[#0a0a0a] bg-[#0a0a0a] text-white" : "border-[#e7e7e9] bg-white text-[#3f3f46] hover:border-[#d4d4d8]"
                }`}
              >
                {c.label} <span className={cat === c.value ? "text-white/60" : "text-[#a1a1aa]"}>{count}</span>
              </button>
            );
          })}
        </div>
        <div className="relative md:w-[280px]">
          <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#71717a]" />
          <Input placeholder="Search templates" value={q} onChange={(e) => setQ(e.target.value)} className="!mt-0 pl-10" />
        </div>
      </div>

      {items === null ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-[560px]" />
          ))}
        </div>
      ) : !items.length ? (
        <div className="space-y-3">
          <Empty title="No templates yet" body="Add the ready-made Rise With Tech branded templates to get started." />
          {canEdit ? (
            <div className="flex justify-center">
              <Button variant="accent" disabled={busy} onClick={() => install("missing")}>
                <Sparkles size={16} /> Add branded templates
              </Button>
            </div>
          ) : null}
        </div>
      ) : !list.length ? (
        <Empty title="No matches" body="Try another category or search." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((t) => (
            <Link
              key={t._id}
              href={`/admin/email/templates/${t._id}`}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-[#ececec] bg-white transition hover:-translate-y-0.5 hover:border-[#d4d4d8] hover:shadow-[0_18px_40px_-24px_rgba(10,10,10,0.3)]"
            >
              <div className="relative border-b border-[#f0f0f1]">
                <EmailThumb doc={docs[t._id] || ""} height={420} />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {SYSTEM_SLUGS.includes(t.slug) ? (
                    <Badge tone="dark">
                      <Zap size={11} /> Auto-sent
                    </Badge>
                  ) : null}
                  {!t.active ? <Badge tone="bad">Inactive</Badge> : null}
                </div>
              </div>
              <div className="flex min-h-[140px] flex-1 flex-col p-5">
                <div className="flex items-start gap-2">
                  <p className="min-w-0 flex-1 truncate text-[15px] font-semibold tracking-[-0.02em] group-hover:text-[#ff6149]">{t.name}</p>
                  <Badge tone={t.marketing ? "accent" : "neutral"}>{t.marketing ? "Marketing" : "Transactional"}</Badge>
                </div>
                <p className="mt-1 line-clamp-1 text-[13px] text-[#3f3f46]">{t.subject}</p>
                {t.description ? <p className="mt-1 line-clamp-2 text-[12.5px] text-[#71717a]">{t.description}</p> : null}
                <p className="mt-auto pt-3 text-[11.5px] font-semibold tracking-[0.04em] text-[#a1a1aa] uppercase">
                  {CAT_LABEL[t.category] || t.category}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      <Sheet
        open={confirmAll}
        onClose={() => setConfirmAll(false)}
        title="Restore branded defaults?"
        footer={
          <>
            <Button variant="light" onClick={() => setConfirmAll(false)}>
              Cancel
            </Button>
            <Button variant="accent" disabled={busy} onClick={() => install("all")}>
              Restore all
            </Button>
          </>
        }
      >
        <p className="text-[14px] leading-relaxed text-[#3f3f46]">
          This replaces the content of the {DEFAULT_TEMPLATES.length} built-in templates (subject, preview text and body) with the latest Rise With
          Tech branded versions. Templates you created yourself are not touched, and each template keeps its active/inactive setting.
        </p>
      </Sheet>
      <Toast message={toast} />
    </div>
  );
}
