"use client";

import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Code2, Eye, Monitor, RotateCcw, Save, Send, Smartphone, Trash2 } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { DesktopPreview, MobilePreview, useRenderedEmail } from "@/components/admin/EmailPreview";
import { Badge, Button, Card, Input, Label, Segmented, Select, Sheet, Skeleton, Textarea, Toast } from "@/components/admin/ui";
import { block, TEMPLATE_VARS } from "@/lib/email-brand";
import { DEFAULT_TEMPLATES, SYSTEM_SLUGS, TEMPLATE_CATEGORIES } from "@/lib/email-templates";

const BLOCKS: { label: string; html: () => string }[] = [
  { label: "Eyebrow", html: () => block.eyebrow("Small label") },
  { label: "Heading", html: () => block.heading("Your headline, {{first_name}}") },
  { label: "Paragraph", html: () => block.p("Write your message here.") },
  { label: "Button", html: () => block.button("Book a call", "{{book_call_link}}") },
  { label: "Info card", html: () => block.card([["Label", "Value"], ["Another", "Value"]], "Details") },
  { label: "Steps", html: () => block.steps([["First step", "What happens."], ["Second step", "What happens next."]]) },
  { label: "Checklist", html: () => block.checklist(["First point", "Second point", "Third point"]) },
  { label: "Highlight", html: () => block.highlight("Big announcement", "One line that explains it.") },
  { label: "Two tiles", html: () => block.tiles([["Feature one", "Short description."], ["Feature two", "Short description."]]) },
  { label: "Divider", html: () => block.divider() },
  { label: "Sign-off", html: () => block.signoff() },
];

const BLANK = [block.heading("Hi {{first_name}},"), block.p("Write your message here."), block.button("Book a call", "{{book_call_link}}"), block.signoff()].join("\n");

type Field = "subject" | "preheader" | "html";

export default function TemplateEditorPage() {
  const params = useParams<{ id?: string }>();
  const pathname = usePathname();
  const router = useRouter();
  const id = params.id || "";
  const isNew = !id || pathname.endsWith("/new");

  const [loaded, setLoaded] = useState(isNew);
  const [slug, setSlug] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("marketing");
  const [marketing, setMarketing] = useState(true);
  const [active, setActive] = useState(true);
  const [subject, setSubject] = useState("");
  const [preheader, setPreheader] = useState("");
  const [html, setHtml] = useState(BLANK);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [pane, setPane] = useState<"edit" | "preview">("edit");
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState<"restore" | "delete" | null>(null);

  const subjectRef = useRef<HTMLInputElement>(null);
  const preheaderRef = useRef<HTMLInputElement>(null);
  const htmlRef = useRef<HTMLTextAreaElement>(null);
  const lastField = useRef<Field>("html");

  const doc = useRenderedEmail(html, preheader, marketing);
  const fill = (s: string) => s.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k: string) => TEMPLATE_VARS.find((v) => v.key === k)?.sample ?? "");

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 2600);
  };

  useEffect(() => {
    if (isNew) return;
    adminFetch<{
      item: { slug: string; name: string; description?: string; category: string; marketing: boolean; active: boolean; subject: string; preheader?: string; html: string };
    }>(`/api/admin/templates/${id}`)
      .then(({ item }) => {
        setSlug(item.slug);
        setName(item.name);
        setDescription(item.description || "");
        setCategory(item.category);
        setMarketing(Boolean(item.marketing));
        setActive(item.active !== false);
        setSubject(item.subject);
        setPreheader(item.preheader || "");
        setHtml(item.html);
        setLoaded(true);
      })
      .catch((e) => flash(e instanceof Error ? e.message : "Could not load template"));
  }, [id, isNew]);

  function insert(text: string, field: Field = lastField.current) {
    const el = field === "subject" ? subjectRef.current : field === "preheader" ? preheaderRef.current : htmlRef.current;
    const setter = field === "subject" ? setSubject : field === "preheader" ? setPreheader : setHtml;
    const current = field === "subject" ? subject : field === "preheader" ? preheader : html;
    const start = el?.selectionStart ?? current.length;
    const end = el?.selectionEnd ?? current.length;
    const next = current.slice(0, start) + text + current.slice(end);
    setter(next);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + text.length, start + text.length);
    });
  }

  function startFrom(starterSlug: string) {
    const t = DEFAULT_TEMPLATES.find((d) => d.slug === starterSlug);
    if (!t) {
      setHtml(BLANK);
      return;
    }
    setName(`${t.name} (copy)`);
    setDescription(t.description);
    setCategory(t.category);
    setMarketing(t.marketing);
    setSubject(t.subject);
    setPreheader(t.preheader);
    setHtml(t.html);
  }

  async function save() {
    if (!name.trim()) return flash("Give the template a name");
    if (!subject.trim()) return flash("Add a subject line");
    setBusy(true);
    const body = JSON.stringify({ name, description, category, marketing, active, subject, preheader, html });
    try {
      if (isNew) {
        const json = await adminFetch<{ item: { _id: string } }>("/api/admin/templates", { method: "POST", body });
        router.replace(`/admin/email/templates/${json.item._id}`);
        flash("Template created");
      } else {
        await adminFetch(`/api/admin/templates/${id}`, { method: "PATCH", body });
        flash("Saved");
      }
    } catch (e) {
      flash(e instanceof Error ? e.message : "Could not save");
    } finally {
      setBusy(false);
    }
  }

  async function restore() {
    setBusy(true);
    try {
      await adminFetch("/api/admin/templates/install", { method: "POST", body: JSON.stringify({ slug }) });
      const t = DEFAULT_TEMPLATES.find((d) => d.slug === slug);
      if (t) {
        setName(t.name);
        setDescription(t.description);
        setCategory(t.category);
        setMarketing(t.marketing);
        setSubject(t.subject);
        setPreheader(t.preheader);
        setHtml(t.html);
      }
      flash("Restored branded default");
    } catch (e) {
      flash(e instanceof Error ? e.message : "Could not restore");
    } finally {
      setBusy(false);
      setConfirm(null);
    }
  }

  async function remove() {
    setBusy(true);
    try {
      await adminFetch(`/api/admin/templates/${id}`, { method: "DELETE" });
      router.replace("/admin/email/templates");
    } catch (e) {
      flash(e instanceof Error ? e.message : "Could not delete");
      setBusy(false);
      setConfirm(null);
    }
  }

  if (!loaded) return <Skeleton className="h-[70vh]" />;

  const hasDefault = DEFAULT_TEMPLATES.some((d) => d.slug === slug);
  const isSystem = SYSTEM_SLUGS.includes(slug);

  const editor = (
    <div className="space-y-4">
      {isNew ? (
        <Card className="space-y-2">
          <Label>Start from</Label>
          <Select defaultValue="" onChange={(e) => startFrom(e.target.value)} className="!mt-0">
            <option value="">Blank branded email</option>
            {DEFAULT_TEMPLATES.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name}
              </option>
            ))}
          </Select>
        </Card>
      ) : null}

      <Card className="space-y-3.5">
        <h2 className="text-[12px] font-semibold tracking-[0.04em] text-[#27272a] uppercase">Details</h2>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <Label>Template name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Diwali offer" />
          </div>
          <div>
            <Label>Category</Label>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              {TEMPLATE_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </Select>
          </div>
        </div>
        <div>
          <Label>Internal note</Label>
          <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="When is this email used?" />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              ["Marketing email", "Adds an unsubscribe link and respects opt-outs", marketing, setMarketing],
              ["Active", "Inactive templates are never sent", active, setActive],
            ] as const
          ).map(([label, hint, value, set]) => (
            <label key={label} className="flex items-center justify-between gap-3 rounded-xl border border-[#e7e7e9] px-3.5 py-3">
              <span className="min-w-0">
                <span className="block text-[13.5px] font-medium">{label}</span>
                <span className="block text-[11.5px] leading-snug text-[#71717a]">{hint}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={value}
                onClick={() => set(!value)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition ${value ? "bg-[#0a0a0a]" : "bg-[#d4d4d8]"}`}
              >
                <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${value ? "left-6" : "left-1"}`} />
              </button>
            </label>
          ))}
        </div>
      </Card>

      <Card className="space-y-3.5">
        <h2 className="text-[12px] font-semibold tracking-[0.04em] text-[#27272a] uppercase">Inbox</h2>
        <div>
          <div className="flex justify-between">
            <Label>Subject line</Label>
            <span className={`text-[11.5px] ${subject.length > 60 ? "text-[#c2410c]" : "text-[#a1a1aa]"}`}>{subject.length}/60</span>
          </div>
          <Input ref={subjectRef} onFocus={() => (lastField.current = "subject")} value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>
        <div>
          <div className="flex justify-between">
            <Label>Preview text</Label>
            <span className={`text-[11.5px] ${preheader.length > 90 ? "text-[#c2410c]" : "text-[#a1a1aa]"}`}>{preheader.length}/90</span>
          </div>
          <Input
            ref={preheaderRef}
            onFocus={() => (lastField.current = "preheader")}
            value={preheader}
            onChange={(e) => setPreheader(e.target.value)}
            placeholder="Shown next to the subject in the inbox"
          />
        </div>
        <div>
          <Label>Personalise — tap to insert where your cursor is</Label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TEMPLATE_VARS.map((v) => (
              <button
                key={v.key}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => insert(`{{${v.key}}}`)}
                className="rounded-full border border-[#e7e7e9] bg-white px-2.5 py-1 text-[12px] text-[#3f3f46] transition hover:border-[#ff6149] hover:text-[#ff6149]"
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Code2 size={16} className="text-[#52525b]" />
          <h2 className="flex-1 text-[12px] font-semibold tracking-[0.04em] text-[#27272a] uppercase">Email body</h2>
          <span className="text-[11.5px] text-[#a1a1aa]">Header, logo &amp; footer are added automatically</span>
        </div>
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] md:flex-wrap">
          {BLOCKS.map((b) => (
            <button
              key={b.label}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => insert(`\n${b.html()}\n`, "html")}
              className="shrink-0 rounded-lg bg-[#f4f4f5] px-2.5 py-1.5 text-[12px] font-medium text-[#27272a] transition hover:bg-[#0a0a0a] hover:text-white"
            >
              + {b.label}
            </button>
          ))}
        </div>
        <Textarea
          ref={htmlRef}
          onFocus={() => (lastField.current = "html")}
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          spellCheck={false}
          rows={18}
          className="font-mono text-[12.5px] leading-relaxed"
        />
      </Card>

      {!isNew ? (
        <div className="flex flex-wrap gap-2">
          {hasDefault ? (
            <Button variant="light" onClick={() => setConfirm("restore")}>
              <RotateCcw size={15} /> Restore branded default
            </Button>
          ) : null}
          {!isSystem ? (
            <Button variant="ghost" className="text-[#dc2626] hover:bg-[#fef2f2] hover:text-[#dc2626]" onClick={() => setConfirm("delete")}>
              <Trash2 size={15} /> Delete
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );

  const preview = (
    <div className="space-y-3 lg:sticky lg:top-[92px]">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          value={device}
          onChange={setDevice}
          options={[
            { value: "desktop", label: "Desktop" },
            { value: "mobile", label: "Mobile" },
          ]}
        />
        <span className="ml-auto flex items-center gap-1.5 text-[12px] text-[#71717a]">
          {device === "desktop" ? <Monitor size={14} /> : <Smartphone size={14} />} Sample data: Asha · Northwind Foods
        </span>
      </div>
      {device === "desktop" ? (
        <DesktopPreview doc={doc} subject={fill(subject)} preheader={fill(preheader)} />
      ) : (
        <div className="rounded-[18px] border border-[#ececec] bg-[#f6f6f7] py-6">
          <MobilePreview doc={doc} subject={fill(subject)} preheader={fill(preheader)} />
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/admin/email/templates" className="grid size-10 place-items-center rounded-xl border border-[#ececec] bg-white" aria-label="Back">
          <ArrowLeft size={18} />
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[20px] font-semibold tracking-[-0.04em] md:text-[24px]">{isNew ? "New template" : name || "Edit template"}</h1>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            {isSystem ? <Badge tone="dark">Auto-sent by the system</Badge> : null}
            <Badge tone={marketing ? "accent" : "neutral"}>{marketing ? "Marketing" : "Transactional"}</Badge>
            {!active ? <Badge tone="bad">Inactive</Badge> : null}
          </div>
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          {!isNew ? (
            <Button
              variant="light"
              className="flex-1 sm:flex-none"
              disabled={busy}
              onClick={async () => {
                try {
                  await save();
                  await adminFetch(`/api/admin/templates/${id}/test`, { method: "POST" });
                  flash("Test email sent to your inbox");
                } catch (e) {
                  flash(e instanceof Error ? e.message : "Could not send test");
                }
              }}
            >
              <Send size={15} /> Send test
            </Button>
          ) : null}
          <Button className="flex-1 sm:flex-none" disabled={busy} onClick={save}>
            <Save size={15} /> {busy ? "Saving…" : isNew ? "Create" : "Save"}
          </Button>
        </div>
      </div>

      <div className="lg:hidden">
        <Segmented
          value={pane}
          onChange={setPane}
          options={[
            { value: "edit", label: "Edit" },
            { value: "preview", label: "Preview" },
          ]}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className={pane === "edit" ? "" : "hidden lg:block"}>{editor}</div>
        <div className={pane === "preview" ? "" : "hidden lg:block"}>{preview}</div>
      </div>

      <button
        onClick={() => setPane(pane === "edit" ? "preview" : "edit")}
        className="fixed right-4 bottom-[calc(96px+env(safe-area-inset-bottom))] z-30 flex items-center gap-2 rounded-full bg-[#0a0a0a] px-4 py-3 text-[13px] font-semibold text-white shadow-lg lg:hidden"
      >
        {pane === "edit" ? <Eye size={16} /> : <Code2 size={16} />} {pane === "edit" ? "Preview" : "Edit"}
      </button>

      <Sheet
        open={confirm !== null}
        onClose={() => setConfirm(null)}
        title={confirm === "delete" ? "Delete this template?" : "Restore branded default?"}
        footer={
          <>
            <Button variant="light" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
            <Button variant={confirm === "delete" ? "dark" : "accent"} disabled={busy} onClick={confirm === "delete" ? remove : restore}>
              {confirm === "delete" ? "Delete" : "Restore"}
            </Button>
          </>
        }
      >
        <p className="text-[14px] leading-relaxed text-[#3f3f46]">
          {confirm === "delete"
            ? "This permanently removes the template. Campaigns already sent are not affected."
            : "This replaces the subject, preview text and body with the latest Rise With Tech branded version. Your active/inactive setting is kept."}
        </p>
      </Sheet>
      <Toast message={toast} />
    </div>
  );
}
