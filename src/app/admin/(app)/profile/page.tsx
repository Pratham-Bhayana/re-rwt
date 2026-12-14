"use client";

import { useEffect, useState } from "react";
import { Avatar, Badge, Button, Card, Input, Label, PageHeader, Toast } from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

type Prefs = { inApp: boolean; email: boolean; push: boolean; dailySummary: boolean };
const PREF_LABELS: Record<keyof Prefs, [string, string]> = {
  inApp: ["In-app notifications", "Bell alerts inside the admin panel"],
  email: ["Email alerts", "New leads and assignments by email"],
  push: ["Push notifications", "Browser / phone push alerts"],
  dailySummary: ["Daily summary", "9:00 AM IST digest email"],
};

export default function ProfilePage() {
  const [me, setMe] = useState({ name: "", email: "", role: "", avatarUrl: "", phone: "", jobTitle: "" });
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [prefs, setPrefs] = useState<Prefs>({ inApp: true, email: true, push: false, dailySummary: true });
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    adminFetch<{ user: typeof me & { notificationPrefs?: Prefs } }>("/api/admin/auth/me").then((json) => {
      const u = json.user;
      setMe({ name: u.name, email: u.email, role: u.role, avatarUrl: u.avatarUrl || "", phone: u.phone || "", jobTitle: u.jobTitle || "" });
      if (u.notificationPrefs) setPrefs((p) => ({ ...p, ...u.notificationPrefs }));
    });
  }, []);

  async function save() {
    setError("");
    if (password && password !== confirm) {
      setError("Passwords don't match.");
      return;
    }
    setBusy(true);
    try {
      await adminFetch("/api/admin/profile", {
        method: "PATCH",
        body: JSON.stringify({
          name: me.name,
          phone: me.phone,
          jobTitle: me.jobTitle,
          avatarUrl: me.avatarUrl,
          password: password || undefined,
          notificationPrefs: prefs,
        }),
      });
      setPassword("");
      setConfirm("");
      setToast("Profile saved");
      setTimeout(() => setToast(""), 2500);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4 md:space-y-5">
      <PageHeader title="My profile" subtitle="Your details, photo, password and alerts" />

      <Card className="flex items-center gap-4">
        <Avatar name={me.name} src={me.avatarUrl} size={64} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[18px] font-semibold tracking-[-0.03em]">{me.name || "…"}</p>
          <p className="truncate text-[13px] text-[#71717a]">{me.jobTitle || me.email}</p>
        </div>
        {me.role ? <Badge tone="dark">{me.role}</Badge> : null}
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3.5">
          <h2 className="text-[12px] font-semibold tracking-[0.04em] text-[#27272a] uppercase">Details</h2>
          <div>
            <Label>Profile photo URL</Label>
            <Input placeholder="https://…/photo.jpg" inputMode="url" value={me.avatarUrl} onChange={(e) => setMe({ ...me, avatarUrl: e.target.value })} />
            <p className="mt-1.5 text-[12px] text-[#71717a]">Direct link to an image. Leave empty to show initials.</p>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <Label>Full name</Label>
              <Input value={me.name} onChange={(e) => setMe({ ...me, name: e.target.value })} />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={me.email} disabled className="bg-[#fafafa] text-[#71717a]" />
            </div>
            <div>
              <Label>Phone</Label>
              <Input inputMode="tel" value={me.phone} onChange={(e) => setMe({ ...me, phone: e.target.value })} />
            </div>
            <div>
              <Label>Job title</Label>
              <Input value={me.jobTitle} onChange={(e) => setMe({ ...me, jobTitle: e.target.value })} />
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="space-y-3.5">
            <h2 className="text-[12px] font-semibold tracking-[0.04em] text-[#27272a] uppercase">Change password</h2>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <Label>New password</Label>
                <Input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <div>
                <Label>Confirm</Label>
                <Input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="mb-2 text-[12px] font-semibold tracking-[0.04em] text-[#27272a] uppercase">Notifications</h2>
            <div className="divide-y divide-[#f1f1f2]">
              {(Object.keys(PREF_LABELS) as (keyof Prefs)[]).map((key) => (
                <div key={key} className="flex items-center justify-between gap-3 py-3">
                  <span>
                    <span className="block text-[14px] font-medium">{PREF_LABELS[key][0]}</span>
                    <span className="block text-[12px] text-[#71717a]">{PREF_LABELS[key][1]}</span>
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={prefs[key]}
                    onClick={() => setPrefs({ ...prefs, [key]: !prefs[key] })}
                    className={`relative h-7 w-12 shrink-0 rounded-full transition ${prefs[key] ? "bg-[#0a0a0a]" : "bg-[#d4d4d8]"}`}
                  >
                    <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${prefs[key] ? "left-6" : "left-1"}`} />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {error ? <p className="rounded-xl bg-[#fef2f2] px-3.5 py-2.5 text-[13px] text-[#dc2626]">{error}</p> : null}
      <div className="flex justify-end">
        <Button onClick={save} disabled={busy} className="w-full sm:w-auto">
          {busy ? "Saving…" : "Save profile"}
        </Button>
      </div>
      <Toast message={toast} />
    </div>
  );
}
