"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Eye, EyeOff, KeyRound, Mail, Pencil, Search, ShieldCheck, UserPlus, Wand2 } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { Avatar, Badge, Button, Card, Empty, Input, Label, PageHeader, Segmented, Select, Sheet, Skeleton, Toast } from "@/components/admin/ui";
import { formatIst } from "@/lib/format";

type Staff = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "sales" | "marketing";
  active: boolean;
  avatarUrl?: string;
  phone?: string;
  jobTitle?: string;
  lastLoginAt?: string;
  createdAt?: string;
};

const ROLE_TONE = { admin: "dark", sales: "accent", marketing: "warn" } as const;

function genPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%";
  const arr = new Uint32Array(14);
  crypto.getRandomValues(arr);
  return Array.from(arr, (n) => chars[n % chars.length]).join("");
}

function EditStaff({
  staff,
  all,
  onClose,
  onSaved,
  toast,
  initialTab = "profile",
}: {
  initialTab?: "profile" | "access" | "password";
  staff: Staff;
  all: Staff[];
  onClose: () => void;
  onSaved: () => void;
  toast: (m: string) => void;
}) {
  const [tab, setTab] = useState<"profile" | "access" | "password">(initialTab);
  const [form, setForm] = useState({
    name: staff.name,
    email: staff.email,
    phone: staff.phone || "",
    jobTitle: staff.jobTitle || "",
    avatarUrl: staff.avatarUrl || "",
    role: staff.role,
    active: staff.active,
    reassignTo: "",
  });
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const others = all.filter((u) => u._id !== staff._id && u.active);

  async function patch(body: Record<string, unknown>, done: string) {
    setBusy(true);
    setError("");
    try {
      await adminFetch("/api/admin/team", { method: "PATCH", body: JSON.stringify({ id: staff._id, ...body }) });
      toast(done);
      onSaved();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save");
      return false;
    } finally {
      setBusy(false);
    }
  }

  const footer =
    tab === "password" ? null : (
      <>
        <Button variant="light" onClick={onClose}>
          Cancel
        </Button>
        <Button
          disabled={busy}
          onClick={async () => {
            const body =
              tab === "profile"
                ? { name: form.name, email: form.email, phone: form.phone, jobTitle: form.jobTitle, avatarUrl: form.avatarUrl }
                : { role: form.role, active: form.active, reassignTo: form.reassignTo || undefined };
            if (await patch(body, "Staff member updated")) onClose();
          }}
        >
          {busy ? "Saving…" : "Save changes"}
        </Button>
      </>
    );

  return (
    <Sheet open onClose={onClose} title="Edit staff member" footer={footer}>
      <div className="flex items-center gap-3.5">
        <Avatar name={form.name} src={form.avatarUrl} size={56} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[16px] font-semibold">{form.name || "—"}</p>
          <p className="truncate text-[13px] text-[#71717a]">{form.email}</p>
        </div>
        <Badge tone={form.active ? "good" : "bad"}>{form.active ? "Active" : "Inactive"}</Badge>
      </div>

      <div className="mt-4">
        <Segmented
          value={tab}
          onChange={(v) => {
            setTab(v);
            setError("");
          }}
          options={[
            { value: "profile", label: "Profile" },
            { value: "access", label: "Access" },
            { value: "password", label: "Password" },
          ]}
        />
      </div>

      {tab === "profile" ? (
        <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label>Profile photo URL</Label>
            <Input
              placeholder="https://…/photo.jpg"
              value={form.avatarUrl}
              onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
              inputMode="url"
            />
            <p className="mt-1.5 text-[12px] text-[#71717a]">
              Paste a direct image link (LinkedIn, Google Drive public link, Cloudinary, etc.). Leave empty to use initials.
            </p>
          </div>
          <div>
            <Label>Full name</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <Label>Phone</Label>
            <Input inputMode="tel" placeholder="+91" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <Label>Job title</Label>
            <Input placeholder="e.g. Sales Executive" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} />
          </div>
        </div>
      ) : null}

      {tab === "access" ? (
        <div className="mt-4 space-y-4">
          <div>
            <Label>Role</Label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {(["admin", "sales", "marketing"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setForm({ ...form, role: r })}
                  className={`rounded-xl border px-3 py-3 text-left text-[13px] capitalize transition ${
                    form.role === r ? "border-[#0a0a0a] bg-[#0a0a0a] text-white" : "border-[#e7e7e9] bg-white hover:border-[#d4d4d8]"
                  }`}
                >
                  <span className="block font-semibold">{r}</span>
                  <span className={`mt-0.5 block text-[11px] ${form.role === r ? "text-white/70" : "text-[#71717a]"}`}>
                    {r === "admin" ? "Everything" : r === "sales" ? "Leads & deals" : "Email & analytics"}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-center justify-between gap-3 rounded-xl border border-[#e7e7e9] px-4 py-3">
            <span>
              <span className="block text-[14px] font-medium">Account active</span>
              <span className="block text-[12px] text-[#71717a]">Inactive staff can&apos;t sign in.</span>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={form.active}
              onClick={() => setForm({ ...form, active: !form.active })}
              className={`relative h-7 w-12 rounded-full transition ${form.active ? "bg-[#16a34a]" : "bg-[#d4d4d8]"}`}
            >
              <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${form.active ? "left-6" : "left-1"}`} />
            </button>
          </label>
          {staff.active && !form.active ? (
            <div>
              <Label>Reassign their open leads to</Label>
              <Select value={form.reassignTo} onChange={(e) => setForm({ ...form, reassignTo: e.target.value })}>
                <option value="">Choose a teammate</option>
                {others.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name} ({u.role})
                  </option>
                ))}
              </Select>
            </div>
          ) : null}
        </div>
      ) : null}

      {tab === "password" ? (
        <div className="mt-4 space-y-4">
          <Card className="!p-4">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4f4f5]">
                <KeyRound size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold">Set a new password</p>
                <p className="text-[12.5px] text-[#71717a]">Takes effect immediately. Share it with them securely.</p>
              </div>
            </div>
            <div className="relative mt-3">
              <Input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                className="!mt-0 pr-24"
              />
              <div className="absolute top-1/2 right-1.5 flex -translate-y-1/2 gap-0.5">
                <button type="button" title="Generate" onClick={() => (setPassword(genPassword()), setShow(true))} className="grid size-8 place-items-center rounded-lg text-[#52525b] hover:bg-[#f4f4f5]">
                  <Wand2 size={15} />
                </button>
                <button
                  type="button"
                  title="Copy"
                  onClick={() => password && navigator.clipboard?.writeText(password).then(() => toast("Password copied"))}
                  className="grid size-8 place-items-center rounded-lg text-[#52525b] hover:bg-[#f4f4f5]"
                >
                  <Copy size={15} />
                </button>
                <button type="button" title={show ? "Hide" : "Show"} onClick={() => setShow((v) => !v)} className="grid size-8 place-items-center rounded-lg text-[#52525b] hover:bg-[#f4f4f5]">
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <Button
              className="mt-3 w-full"
              disabled={busy || password.length < 8}
              onClick={async () => {
                if (await patch({ password }, "Password updated")) setPassword("");
              }}
            >
              Update password
            </Button>
          </Card>

          <Card className="!p-4">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#fff1ee] text-[#ff6149]">
                <Mail size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold">Email a reset link</p>
                <p className="text-[12.5px] text-[#71717a]">They&apos;ll get a link valid for 1 hour at {staff.email}.</p>
              </div>
            </div>
            <Button variant="light" className="mt-3 w-full" disabled={busy} onClick={() => patch({ sendReset: true }, "Reset link sent")}>
              Send reset link
            </Button>
          </Card>
        </div>
      ) : null}

      {error ? <p className="mt-4 rounded-xl bg-[#fef2f2] px-3.5 py-2.5 text-[13px] text-[#dc2626]">{error}</p> : null}
    </Sheet>
  );
}

export default function TeamPage() {
  const [items, setItems] = useState<Staff[] | null>(null);
  const [q, setQ] = useState("");
  const [invite, setInvite] = useState(false);
  const [editing, setEditing] = useState<{ staff: Staff; tab: "profile" | "access" | "password" } | null>(null);
  const [form, setForm] = useState({ name: "", email: "", role: "sales" });
  const [toast, setToastMsg] = useState("");
  const [inviteErr, setInviteErr] = useState("");

  const toastFn = useCallback((m: string) => {
    setToastMsg(m);
    setTimeout(() => setToastMsg(""), 2600);
  }, []);

  const load = useCallback(async () => {
    try {
      const json = await adminFetch<{ items: Staff[] }>("/api/admin/team");
      setItems(json.items || []);
    } catch (e) {
      toastFn(e instanceof Error ? e.message : "Could not load team");
      setItems([]);
    }
  }, [toastFn]);

  useEffect(() => {
    Promise.resolve().then(load);
  }, [load]);

  const list = (items || []).filter((u) => `${u.name} ${u.email} ${u.role} ${u.jobTitle || ""}`.toLowerCase().includes(q.toLowerCase()));
  const counts = {
    total: items?.length || 0,
    active: items?.filter((u) => u.active).length || 0,
    admins: items?.filter((u) => u.role === "admin").length || 0,
  };

  return (
    <div className="space-y-4 md:space-y-5">
      <PageHeader
        title="Team"
        subtitle={`${counts.active} active of ${counts.total} · ${counts.admins} admin${counts.admins === 1 ? "" : "s"}`}
        actions={
          <Button onClick={() => setInvite(true)}>
            <UserPlus size={16} /> Invite staff
          </Button>
        }
      />

      <div className="relative">
        <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#71717a]" />
        <Input placeholder="Search staff" value={q} onChange={(e) => setQ(e.target.value)} className="!mt-0 pl-10" />
      </div>

      {items === null ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-[150px]" />
          ))}
        </div>
      ) : !list.length ? (
        <Empty title="No staff found" body="Invite teammates to give them access to the CRM." />
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {list.map((u) => (
            <Card key={u._id} className={`flex flex-col ${u.active ? "" : "opacity-70"}`}>
              <div className="flex items-start gap-3">
                <Avatar name={u.name} src={u.avatarUrl} size={48} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold">{u.name}</p>
                  <p className="truncate text-[12.5px] text-[#71717a]">{u.jobTitle || u.email}</p>
                </div>
                <Badge tone={ROLE_TONE[u.role]}>{u.role}</Badge>
              </div>
              <div className="mt-4 space-y-1.5 text-[12.5px] text-[#52525b]">
                {u.jobTitle ? <p className="truncate">{u.email}</p> : null}
                {u.phone ? <p>{u.phone}</p> : null}
                <p className="flex items-center gap-1.5">
                  <span className={`size-1.5 rounded-full ${u.active ? "bg-[#16a34a]" : "bg-[#dc2626]"}`} />
                  {u.active ? "Active" : "Inactive"} · Last login {u.lastLoginAt ? formatIst(u.lastLoginAt) : "never"}
                </p>
              </div>
              <div className="mt-4 flex gap-2 border-t border-[#f1f1f2] pt-3.5">
                <Button variant="light" className="flex-1" onClick={() => setEditing({ staff: u, tab: "profile" })}>
                  <Pencil size={15} /> Edit
                </Button>
                <Button
                  variant="ghost"
                  title="Reset password"
                  onClick={() => setEditing({ staff: u, tab: "password" })}
                  className="px-3"
                  aria-label="Reset password"
                >
                  <ShieldCheck size={16} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Sheet
        open={invite}
        onClose={() => setInvite(false)}
        title="Invite staff"
        footer={
          <>
            <Button variant="light" onClick={() => setInvite(false)}>
              Cancel
            </Button>
            <Button
              onClick={async () => {
                setInviteErr("");
                try {
                  await adminFetch("/api/admin/team", { method: "POST", body: JSON.stringify(form) });
                  setForm({ name: "", email: "", role: "sales" });
                  setInvite(false);
                  toastFn("Invite sent");
                  load();
                } catch (e) {
                  setInviteErr(e instanceof Error ? e.message : "Could not invite");
                }
              }}
            >
              Send invite
            </Button>
          </>
        }
      >
        <div className="grid gap-3.5">
          <div>
            <Label>Full name</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <Label>Role</Label>
            <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="admin">Admin</option>
              <option value="sales">Sales</option>
              <option value="marketing">Marketing</option>
            </Select>
          </div>
          <p className="text-[12.5px] text-[#71717a]">They&apos;ll get an email with a link to set their password (valid 7 days).</p>
          {inviteErr ? <p className="rounded-xl bg-[#fef2f2] px-3.5 py-2.5 text-[13px] text-[#dc2626]">{inviteErr}</p> : null}
        </div>
      </Sheet>

      {editing ? <EditStaff key={editing.staff._id + editing.tab} staff={editing.staff} initialTab={editing.tab} all={items || []} onClose={() => setEditing(null)} onSaved={load} toast={toastFn} /> : null}
      <Toast message={toast} />
    </div>
  );
}
