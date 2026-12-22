"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  BellRing,
  ChevronsUpDown,
  Grid2x2,
  House,
  LogOut,
  Plus,
  Search,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/constants";
import { NAV_GROUPS, isActive, navFor, titleFor, type NavItem } from "./nav";
import { Avatar, Button, IconButton } from "./ui";
import { clearAdminCache } from "./api";

type Me = { id: string; name: string; email: string; role: Role; avatarUrl?: string };
type Result = { type: string; id: string; label: string; href: string };

function useSearch() {
  const [q, setQ] = useState("");
  const [found, setFound] = useState<{ q: string; items: Result[] }>({ q: "", items: [] });
  useEffect(() => {
    if (q.trim().length < 2) return;
    const t = setTimeout(() => {
      fetch(`/api/admin/search?q=${encodeURIComponent(q)}`)
        .then((r) => r.json())
        .then((json) => setFound({ q, items: json.results || [] }))
        .catch(() => setFound({ q, items: [] }));
    }, 200);
    return () => clearTimeout(t);
  }, [q]);
  const results = q.trim().length >= 2 && found.q === q ? found.items : [];
  return { q, setQ, results, clear: () => setQ("") };
}

function SearchResults({ results, onPick }: { results: Result[]; onPick: () => void }) {
  return (
    <>
      {results.map((r) => (
        <Link
          key={`${r.type}-${r.id}`}
          href={r.href}
          onClick={onPick}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] hover:bg-[#f4f4f5]"
        >
          <span className="rounded-md bg-[#f4f4f5] px-1.5 py-0.5 text-[10.5px] font-semibold tracking-[0.04em] text-[#71717a] uppercase">
            {r.type}
          </span>
          <span className="truncate">{r.label}</span>
        </Link>
      ))}
    </>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/admin"
      className={`flex items-center gap-3 rounded-2xl border border-[#ececec] bg-white transition hover:border-[#dcdcdf] ${
        compact ? "justify-center p-2" : "p-2.5 pr-3"
      }`}
    >
      <Image src="/logo-icon.png" alt="Rise With Tech" width={40} height={40} priority className="size-10 shrink-0 object-contain" />
      {compact ? null : (
        <>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] font-semibold tracking-[-0.02em]">Rise With Tech</span>
            <span className="block truncate text-[12px] text-[#71717a]">Admin &amp; CRM</span>
          </span>
          <ChevronsUpDown size={15} className="text-[#a1a1aa]" />
        </>
      )}
    </Link>
  );
}

function SideLink({ item, active, badge }: { item: NavItem; active: boolean; badge?: number }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      title={item.label}
      className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] transition md:justify-center lg:justify-start ${
        active
          ? "border border-[#ececec] bg-white font-semibold text-[#0a0a0a] shadow-[0_1px_2px_rgba(10,10,10,0.05)]"
          : "border border-transparent text-[#3f3f46] hover:bg-[#f6f6f7] hover:text-[#0a0a0a]"
      }`}
    >
      {active ? <span className="absolute top-1/2 -left-[13px] h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#ff6149]" /> : null}
      <Icon size={18} strokeWidth={active ? 2.2 : 1.8} className={active ? "text-[#0a0a0a]" : "text-[#52525b]"} />
      <span className="md:hidden lg:inline">{item.label}</span>
      {badge ? (
        <span className="ml-auto grid min-w-5 place-items-center rounded-full bg-[#ff6149] px-1.5 text-[11px] leading-5 font-semibold text-white md:absolute md:top-1 md:right-1 md:min-w-4 md:text-[9px] md:leading-4 lg:static lg:ml-auto lg:min-w-5 lg:text-[11px] lg:leading-5">
          {badge > 99 ? "99+" : badge}
        </span>
      ) : null}
    </Link>
  );
}

function TabLink({ href, label, icon: Icon, active }: { href: string; label: string; icon: LucideIcon; active: boolean }) {
  return (
    <Link href={href} className="flex flex-1 flex-col items-center gap-1 py-1.5">
      <Icon size={22} strokeWidth={active ? 2.3 : 1.8} className={active ? "text-[#0a0a0a]" : "text-[#8a8a8f]"} />
      <span className={`text-[10.5px] ${active ? "font-semibold text-[#0a0a0a]" : "text-[#8a8a8f]"}`}>{label}</span>
    </Link>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [unread, setUnread] = useState(0);
  const [sheetAt, setSheetAt] = useState<string | null>(null);
  const [searchAt, setSearchAt] = useState<string | null>(null);
  // Overlays close automatically on navigation: they are only "open" for the path they were opened on.
  const sheet = sheetAt === pathname;
  const mobileSearch = searchAt === pathname;
  const setSheet = (v: boolean) => setSheetAt(v ? pathname : null);
  const setMobileSearch = (v: boolean) => setSearchAt(v ? pathname : null);
  const [pushState, setPushState] = useState<"idle" | "on" | "denied" | "unsupported">("idle");
  const [pushBusy, setPushBusy] = useState(false);
  const [pushBanner, setPushBanner] = useState(false);
  const [pushToast, setPushToast] = useState("");
  const desk = useSearch();
  const mob = useSearch();
  const mobInput = useRef<HTMLInputElement>(null);

  // Who is signed in: once per session, not on every page change.
  useEffect(() => {
    fetch("/api/admin/auth/me")
      .then((r) => r.json())
      .then((json) => {
        if (json.ok) setMe(json.user);
        else router.replace("/admin/login");
      })
      .catch(() => router.replace("/admin/login"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetch("/api/admin/notifications?unread=1")
      .then((r) => r.json())
      .then((json) => {
        if (json.ok) setUnread(json.unread || 0);
      })
      .catch(() => undefined);
  }, [pathname]);

  useEffect(() => {
    if (mobileSearch) setTimeout(() => mobInput.current?.focus(), 50);
  }, [mobileSearch]);

  useEffect(() => {
    document.body.style.overflow = sheet || mobileSearch ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheet, mobileSearch]);

  async function logout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    clearAdminCache();
    router.replace("/admin/login");
  }

  /** Base64url VAPID key → Uint8Array (needed by some Android browsers). */
  function keyBytes(base64: string) {
    const padded = (base64 + "=".repeat((4 - (base64.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/");
    const raw = atob(padded);
    return Uint8Array.from(raw, (c) => c.charCodeAt(0));
  }

  function pushSupported() {
    return typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  }

  async function subscribe(publicKey: string) {
    const reg = await navigator.serviceWorker.register("/sw-admin.js");
    await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(publicKey) });
    await fetch("/api/admin/push", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(sub) });
    return sub;
  }

  // Keep this device subscribed after every refresh, and offer alerts if they are not on yet.
  useEffect(() => {
    if (!pushSupported()) {
      Promise.resolve().then(() => setPushState("unsupported"));
      return;
    }
    const perm = Notification.permission;
    if (perm === "denied") {
      Promise.resolve().then(() => setPushState("denied"));
      return;
    }
    fetch("/api/admin/push")
      .then((r) => r.json())
      .then(async (json) => {
        if (!json.ok || !json.configured || !json.publicKey) return;
        if (perm === "granted") {
          await subscribe(json.publicKey);
          setPushState("on");
        } else {
          let dismissed = false;
          try {
            dismissed = localStorage.getItem("rwt-push-dismissed") === "1";
          } catch {
            dismissed = false;
          }
          if (!dismissed) setPushBanner(true);
        }
      })
      .catch(() => undefined);
  }, []);

  async function enablePush() {
    if (!pushSupported()) {
      setPushState("unsupported");
      setPushToast("This browser can't show notifications. On iPhone, add the app to the Home Screen from Safari first.");
      return;
    }
    setPushBusy(true);
    try {
      const info = await fetch("/api/admin/push").then((r) => r.json());
      if (!info.configured || !info.publicKey) {
        setPushToast("Push keys are missing on the server (VAPID). Add them on Netlify and redeploy.");
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm !== "granted") {
        setPushState(perm === "denied" ? "denied" : "idle");
        setPushToast("Notifications are blocked. Allow them in your browser or phone settings for this site.");
        return;
      }
      await subscribe(info.publicKey);
      setPushState("on");
      setPushBanner(false);
      const test = await fetch("/api/admin/push", { method: "PUT" }).then((r) => r.json());
      const results = (test.results || []) as { device: string; ok: boolean; status?: number; error?: string }[];
      const failed = results.filter((r) => !r.ok);
      setPushToast(
        !results.length
          ? "No devices registered yet — refresh and try again."
          : failed.length
            ? `Sent to ${results.length - failed.length}/${results.length} devices. Failed: ${failed.map((f) => `${f.device} (${f.status || ""} ${f.error || ""})`).join("; ")}`
            : `Test sent to ${results.length} device${results.length === 1 ? "" : "s"} ✓ If nothing pops up, notifications are blocked in your phone/computer settings.`,
      );
    } catch (error) {
      setPushToast(error instanceof Error ? error.message : "Could not turn on notifications");
    } finally {
      setPushBusy(false);
      window.setTimeout(() => setPushToast(""), 12000);
    }
  }

  const items = me ? navFor(me.role) : [];
  const badgeFor = (href: string) => (href === "/admin/notifications" ? unread : 0);
  const title = titleFor(pathname);
  const canLeads = items.some((i) => i.href === "/admin/leads");
  const fourth = items.find((i) => i.href === "/admin/clients") || items.find((i) => i.href === "/admin/analytics");
  const firstName = me?.name?.split(" ")[0];

  return (
    <div className="min-h-dvh bg-[#f2f2f3] text-[#0a0a0a] antialiased md:bg-[#e8e8ea] md:p-3 lg:p-4">
      <div className="mx-auto flex max-w-[1680px] gap-3 lg:gap-4">
        {/* ---------------- Desktop / tablet sidebar ---------------- */}
        <aside className="sticky top-3 hidden h-[calc(100dvh-24px)] shrink-0 flex-col rounded-[24px] border border-[#e4e4e7] bg-white p-3 md:flex md:w-[80px] lg:top-4 lg:h-[calc(100dvh-32px)] lg:w-[264px] lg:p-4">
          <div className="lg:hidden">
            <Brand compact />
          </div>
          <div className="hidden lg:block">
            <Brand />
          </div>

          <nav className="mt-5 flex-1 space-y-5 overflow-y-auto pr-0.5 [scrollbar-width:none]">
            {NAV_GROUPS.map((group) => {
              const list = items.filter((i) => i.group === group);
              if (!list.length) return null;
              return (
                <div key={group} className="border-b border-[#f0f0f1] pb-4 last:border-0">
                  <p className="mb-2 px-3 text-[11.5px] font-medium tracking-[0.06em] text-[#71717a] uppercase md:hidden lg:block">
                    {group}
                  </p>
                  <div className="space-y-0.5">
                    {list.map((item) => (
                      <SideLink key={item.href} item={item} active={isActive(pathname, item.href)} badge={badgeFor(item.href)} />
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#ececec] p-2.5 md:justify-center lg:justify-start">
            <Link href="/admin/profile" className="flex min-w-0 flex-1 items-center gap-3 md:flex-none lg:flex-1">
              <Avatar name={me?.name} src={me?.avatarUrl} size={38} dark />
              <span className="min-w-0 md:hidden lg:block">
                <span className="block truncate text-[14px] font-semibold">{me?.name || "…"}</span>
                <span className="block truncate text-[12px] text-[#71717a]">{me?.email || ""}</span>
              </span>
            </Link>
            <button
              onClick={logout}
              aria-label="Log out"
              title="Log out"
              className="grid size-8 place-items-center rounded-lg text-[#71717a] hover:bg-[#f4f4f5] hover:text-[#0a0a0a] md:hidden lg:grid"
            >
              <LogOut size={16} />
            </button>
          </div>
        </aside>

        {/* ---------------- Main column ---------------- */}
        <div className="flex min-h-dvh min-w-0 flex-1 flex-col md:h-[calc(100dvh-24px)] md:min-h-0 md:overflow-y-auto md:overscroll-contain md:rounded-[24px] md:border md:border-[#e4e4e7] md:bg-white lg:h-[calc(100dvh-32px)]">
          {/* Desktop top bar */}
          <header className="sticky top-0 z-30 hidden items-center gap-3 rounded-t-[24px] border-b border-[#efeff0] bg-white/90 px-5 py-4 backdrop-blur-md md:flex lg:px-6">
            <div className="relative w-full max-w-[340px]">
              <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#71717a]" />
              <input
                value={desk.q}
                onChange={(e) => desk.setQ(e.target.value)}
                placeholder="Search"
                className="h-11 w-full rounded-xl border border-[#e7e7e9] bg-white pr-3 pl-10 text-[14px] outline-none placeholder:text-[#71717a] focus:border-[#ff6149] focus:ring-4 focus:ring-[#ff6149]/12"
              />
              {desk.results.length ? (
                <div className="absolute top-[52px] z-40 w-[420px] rounded-2xl border border-[#ececec] bg-white p-2 shadow-[0_16px_40px_-12px_rgba(10,10,10,0.18)]">
                  <SearchResults results={desk.results} onPick={desk.clear} />
                </div>
              ) : null}
            </div>
            <div className="ml-auto flex items-center gap-2.5">
              <span className="hidden text-[13px] text-[#71717a] xl:inline">
                {firstName ? `Welcome back, ${firstName}` : ""}
              </span>
              <IconButton
                aria-label="Enable push alerts"
                title={pushState === "on" ? "Lead alerts on (click to send a test)" : pushState === "denied" ? "Notifications blocked in browser settings" : pushState === "unsupported" ? "Push not available" : "Turn on lead alerts"}
                onClick={enablePush}
                className="h-11 w-11"
              >
                <BellRing size={17} className={pushState === "on" ? "text-[#16a34a]" : ""} />
              </IconButton>
              <Link href="/admin/notifications" aria-label="Notifications">
                <IconButton className="h-11 w-11" tabIndex={-1}>
                  <Bell size={17} />
                  {unread ? <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-white bg-[#ff3b30]" /> : null}
                </IconButton>
              </Link>
              {canLeads ? (
                <Link href="/admin/leads/new">
                  <Button className="h-11 px-4 text-[14px]" tabIndex={-1}>
                    <Plus size={17} /> Add lead
                  </Button>
                </Link>
              ) : null}
            </div>
          </header>

          {/* Mobile app bar */}
          <header className="sticky top-0 z-30 border-b border-[#e9e9eb] bg-[#f2f2f3]/85 px-4 pt-[calc(10px+env(safe-area-inset-top))] pb-2.5 backdrop-blur-xl md:hidden">
            <div className="flex items-center gap-3">
              <Link href="/admin" className="shrink-0" aria-label="Dashboard">
                <Image src="/logo-icon.png" alt="Rise With Tech" width={38} height={38} priority className="size-[38px] object-contain" />
              </Link>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11.5px] text-[#71717a]">{pathname === "/admin" && firstName ? `Hi, ${firstName} 👋` : "Rise With Tech"}</p>
                <p className="truncate text-[17px] leading-tight font-semibold tracking-[-0.03em]">{title}</p>
              </div>
              <IconButton aria-label="Search" onClick={() => setMobileSearch(true)}>
                <Search size={18} />
              </IconButton>
              <Link href="/admin/notifications" aria-label="Notifications">
                <IconButton tabIndex={-1}>
                  <Bell size={18} />
                  {unread ? (
                    <span className="absolute -top-1 -right-1 grid min-w-[18px] place-items-center rounded-full border-2 border-[#f2f2f3] bg-[#ff3b30] px-1 text-[10px] leading-[14px] font-bold text-white">
                      {unread > 9 ? "9+" : unread}
                    </span>
                  ) : null}
                </IconButton>
              </Link>
            </div>
          </header>

          <main className="flex-1 px-4 pt-4 pb-[calc(104px+env(safe-area-inset-bottom))] md:px-5 md:pt-5 md:pb-6 lg:px-6 lg:pt-6">
            {pushBanner && pushState !== "on" ? (
              <div className="mb-4 flex flex-col gap-3 rounded-[18px] border border-[#ffd6cf] bg-[#fff4f2] p-4 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#ff6149] text-white">
                    <BellRing size={18} />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold">Get new-lead alerts on this device</p>
                    <p className="text-[12.5px] text-[#71717a]">A notification with the lead&apos;s name pops up the moment someone fills your form.</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="light"
                    className="h-10"
                    onClick={() => {
                      setPushBanner(false);
                      try {
                        localStorage.setItem("rwt-push-dismissed", "1");
                      } catch {
                        /* ignore */
                      }
                    }}
                  >
                    Later
                  </Button>
                  <Button className="h-10" disabled={pushBusy} onClick={enablePush}>
                    {pushBusy ? "Turning on…" : "Turn on"}
                  </Button>
                </div>
              </div>
            ) : null}
            {pushToast ? (
              <div className="fixed inset-x-4 bottom-24 z-[60] mx-auto max-w-md rounded-2xl bg-[#0a0a0a] px-4 py-3 text-[13px] text-white shadow-lg md:bottom-6">
                {pushToast}
              </div>
            ) : null}
            {children}
          </main>
        </div>
      </div>

      {/* ---------------- Mobile bottom tab bar ---------------- */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e7e7e9] bg-white/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-md items-end px-2 pt-1.5 pb-1">
          <TabLink href="/admin" label="Home" icon={House} active={pathname === "/admin"} />
          {canLeads ? (
            <TabLink href="/admin/leads" label="Leads" icon={Users} active={isActive(pathname, "/admin/leads") && pathname !== "/admin/leads/new"} />
          ) : null}
          {canLeads ? (
            <div className="flex flex-1 justify-center">
              <Link
                href="/admin/leads/new"
                aria-label="Add lead"
                className="-mt-6 grid size-14 place-items-center rounded-[20px] bg-[#0a0a0a] text-white shadow-[0_10px_24px_-8px_rgba(10,10,10,0.55)] ring-4 ring-[#f2f2f3] transition active:scale-95"
              >
                <Plus size={26} strokeWidth={2.2} />
              </Link>
            </div>
          ) : null}
          {fourth ? <TabLink href={fourth.href} label={fourth.label} icon={fourth.icon} active={isActive(pathname, fourth.href)} /> : null}
          <button onClick={() => setSheet(true)} className="flex flex-1 flex-col items-center gap-1 py-1.5">
            <span className="relative">
              <Grid2x2 size={22} strokeWidth={sheet ? 2.3 : 1.8} className={sheet ? "text-[#0a0a0a]" : "text-[#8a8a8f]"} />
              {unread ? <span className="absolute -top-0.5 -right-1 size-2 rounded-full bg-[#ff3b30]" /> : null}
            </span>
            <span className={`text-[10.5px] ${sheet ? "font-semibold text-[#0a0a0a]" : "text-[#8a8a8f]"}`}>More</span>
          </button>
        </div>
      </nav>

      {/* ---------------- Mobile "More" sheet ---------------- */}
      <div className={`fixed inset-0 z-50 md:hidden ${sheet ? "" : "pointer-events-none"}`} aria-hidden={!sheet}>
        <div
          onClick={() => setSheet(false)}
          className={`absolute inset-0 bg-black/35 backdrop-blur-[2px] transition-opacity duration-300 ${sheet ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-[28px] bg-[#f2f2f3] px-4 pt-2 pb-[calc(20px+env(safe-area-inset-bottom))] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            sheet ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#d4d4d8]" />
          <div className="flex items-center gap-3 rounded-[20px] border border-[#ececec] bg-white p-3">
            <Avatar name={me?.name} src={me?.avatarUrl} size={44} dark />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">{me?.name || "…"}</p>
              <p className="truncate text-[12.5px] text-[#71717a]">
                {me?.email} {me?.role ? `· ${me.role}` : ""}
              </p>
            </div>
            <IconButton aria-label="Close" onClick={() => setSheet(false)}>
              <X size={18} />
            </IconButton>
          </div>

          {NAV_GROUPS.map((group) => {
            const list = items.filter((i) => i.group === group);
            if (!list.length) return null;
            return (
              <div key={group} className="mt-4">
                <p className="mb-2 px-1 text-[11.5px] font-semibold tracking-[0.06em] text-[#71717a] uppercase">{group}</p>
                <div className="grid grid-cols-4 gap-2">
                  {list.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(pathname, item.href);
                    const badge = badgeFor(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`relative flex flex-col items-center gap-1.5 rounded-[18px] border px-1 py-3 text-center transition active:scale-95 ${
                          active ? "border-[#0a0a0a] bg-[#0a0a0a] text-white" : "border-[#ececec] bg-white text-[#27272a]"
                        }`}
                      >
                        <Icon size={20} strokeWidth={1.9} />
                        <span className="text-[11px] leading-tight font-medium">{item.label}</span>
                        {badge ? (
                          <span className="absolute top-1.5 right-1.5 grid min-w-[18px] place-items-center rounded-full bg-[#ff6149] px-1 text-[10px] leading-[18px] font-bold text-white">
                            {badge}
                          </span>
                        ) : null}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button variant="light" className="h-12 rounded-2xl" onClick={enablePush}>
              <BellRing size={17} />
              {pushState === "on" ? "Alerts on ✓" : pushState === "denied" ? "Blocked" : pushState === "unsupported" ? "Unavailable" : "Lead alerts"}
            </Button>
            <Button variant="light" className="h-12 rounded-2xl text-[#dc2626]" onClick={logout}>
              <LogOut size={17} /> Log out
            </Button>
          </div>
        </div>
      </div>

      {/* ---------------- Mobile search ---------------- */}
      {mobileSearch ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#f2f2f3] md:hidden">
          <div className="flex items-center gap-2 border-b border-[#e7e7e9] px-4 pt-[calc(10px+env(safe-area-inset-top))] pb-3">
            <div className="relative flex-1">
              <Search size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#71717a]" />
              <input
                ref={mobInput}
                value={mob.q}
                onChange={(e) => mob.setQ(e.target.value)}
                placeholder="Search leads, clients, invoices"
                className="h-11 w-full rounded-xl border border-[#e7e7e9] bg-white pr-3 pl-10 text-[16px] outline-none focus:border-[#ff6149]"
              />
            </div>
            <button
              className="px-2 text-[14px] font-medium text-[#ff6149]"
              onClick={() => {
                mob.clear();
                setMobileSearch(false);
              }}
            >
              Cancel
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            {mob.results.length ? (
              <div className="rounded-2xl border border-[#ececec] bg-white p-1.5">
                <SearchResults
                  results={mob.results}
                  onPick={() => {
                    mob.clear();
                    setMobileSearch(false);
                  }}
                />
              </div>
            ) : (
              <p className="px-2 pt-6 text-center text-[13px] text-[#71717a]">
                {mob.q.trim().length < 2 ? "Type at least 2 letters to search." : "No matches yet."}
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
