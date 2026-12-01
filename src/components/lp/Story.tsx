"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Ico, { type IcoName } from "./Ico";
import { getGsapAsync } from "./gsap";

const STEPS: { t: string; d: string; icon: IcoName; url: string }[] = [
  { t: "Website", d: "A fast, mobile-first site with a CMS your team runs without a developer.", icon: "web", url: "yourlogo.in" },
  { t: "Mobile app", d: "iOS and Android apps that share the same backend and brand.", icon: "app", url: "yourlogo.in / app" },
  { t: "AI assistant", d: "A chatbot that answers customers and qualifies leads around the clock.", icon: "ai", url: "yourlogo.in / assistant" },
  { t: "ERP & dashboards", d: "Orders, inventory and finance in one live view for your team.", icon: "erp", url: "admin.yourlogo.in" },
  { t: "Launch & care", d: "Monitored releases, hosting, backups and updates after go-live.", icon: "rocket", url: "status.yourlogo.in" },
];

const sk = "rounded-full bg-white/10";

function PanelWebsite() {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[#0a0a0e]">
      <div
        data-in
        className="flex shrink-0 items-center justify-between border-b border-white/[0.07] px-4 py-2.5 md:px-5"
      >
        <span className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#ff5a3c] text-[9px] font-bold text-white">
            Y
          </span>
          <span className="text-[11px] font-semibold tracking-tight text-white">
            YOUR LOGO
          </span>
        </span>
        <nav className="hidden items-center gap-4 text-[10.5px] text-white/55 sm:flex">
          <span>Home</span>
          <span>Services</span>
          <span>Work</span>
          <span>Contact</span>
        </nav>
        <span className="rounded-md bg-white px-2.5 py-1 text-[10px] font-medium text-[#0a0a0c]">
          Get started
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col justify-center px-4 py-3 md:px-6">
          <p
            data-in
            className="text-[9px] font-semibold tracking-[0.14em] text-[#ff8a6b] uppercase"
          >
            Built for growth
          </p>
          <h4
            data-in
            className="mt-2 text-[17px] leading-[1.15] font-semibold tracking-[-0.03em] text-white md:text-[21px]"
          >
            Launch a site your customers trust.
          </h4>
          <span
            data-in
            data-grow
            className="mt-2 block h-0.5 w-16 origin-left rounded-full bg-[#ff5a3c]"
          />
          <p
            data-in
            className="mt-2 max-w-[260px] text-[11px] leading-[1.55] text-white/55 md:text-[12px]"
          >
            Fast pages, clear offers, and a CMS your team can update without
            calling a developer.
          </p>
          <div data-in className="mt-3.5 flex flex-wrap gap-2">
            <span className="rounded-md bg-[#ff5a3c] px-3 py-1.5 text-[10.5px] font-medium text-white">
              Book a call
            </span>
            <span className="rounded-md bg-white/10 px-3 py-1.5 text-[10.5px] font-medium text-white ring-1 ring-white/15">
              See pricing
            </span>
          </div>
        </div>

        <div
          data-in
          className="relative hidden overflow-hidden border-l border-white/[0.06] sm:block"
        >
          <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_60%_40%,rgba(255,90,60,0.35),transparent_70%)]" />
          <div className="lp-stripes absolute inset-0 opacity-40" />
          <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/[0.08] p-3 ring-1 ring-white/15 backdrop-blur-sm">
            <p className="text-[10px] font-medium text-white">New enquiry</p>
            <p className="mt-0.5 text-[9.5px] text-white/50">
              WhatsApp · 2 min ago
            </p>
          </div>
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-3 border-t border-white/[0.07] bg-[#0c0c11]">
        {[
          { icon: "bolt" as IcoName, t: "Fast load", d: "Core Web Vitals" },
          { icon: "search" as IcoName, t: "SEO ready", d: "Titles & schema" },
          { icon: "web" as IcoName, t: "Easy CMS", d: "Edit anytime" },
        ].map((f) => (
          <div
            key={f.t}
            data-in
            className="border-r border-white/[0.06] px-3 py-2.5 last:border-r-0"
          >
            <Ico name={f.icon} className="h-3.5 w-3.5 text-[#ff8a6b]" />
            <p className="mt-1 text-[10.5px] font-medium text-white">{f.t}</p>
            <p className="text-[9px] text-white/45">{f.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PanelApp() {
  const tags = ["Fashion", "Editorial", "Beauty", "Commercial", "Skincare"];
  const details = [
    { icon: "users" as IcoName, label: "Full Name", value: "Ava Collins" },
    { icon: "bolt" as IcoName, label: "Phone Number", value: "+1 (555) 123-4567" },
    { icon: "mail" as IcoName, label: "Email", value: "ava.collins@gmail.com" },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4 overflow-hidden p-2 md:gap-5 md:p-4">
      <div
        data-phone
        className="relative aspect-[9/19.4] h-auto max-h-[min(100%,410px)] w-[min(48%,210px)] min-w-[180px] shrink-0"
      >
        <span className="absolute top-[14%] -left-[3px] z-20 h-[4%] w-[3px] rounded-l-[2px] bg-gradient-to-b from-[#d4d4d8] to-[#3f3f46]" aria-hidden />
        <span className="absolute top-[22%] -left-[3px] z-20 h-[7%] w-[3px] rounded-l-[2px] bg-gradient-to-b from-[#d4d4d8] to-[#3f3f46]" aria-hidden />
        <span className="absolute top-[32%] -left-[3px] z-20 h-[7%] w-[3px] rounded-l-[2px] bg-gradient-to-b from-[#d4d4d8] to-[#3f3f46]" aria-hidden />
        <span className="absolute top-[26%] -right-[3px] z-20 h-[10%] w-[3px] rounded-r-[2px] bg-gradient-to-b from-[#d4d4d8] to-[#3f3f46]" aria-hidden />

        <div className="relative h-full w-full rounded-[44px] bg-[linear-gradient(145deg,#f4f4f5_0%,#9a9aa2_16%,#2a2a30_42%,#09090b_68%,#71717a_100%)] p-[2.5px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.4)]">
          <div className="relative h-full overflow-hidden rounded-[41.5px] bg-[#050506] p-[8px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
            {/* Exact dark portfolio profile UI */}
            <div className="relative flex h-full flex-col overflow-hidden rounded-[33px] bg-black text-white">
              <div className="pointer-events-none absolute top-[7px] left-1/2 z-30 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-black" />

              {/* Status */}
              <div data-in className="relative z-10 flex items-center justify-between px-4 pt-2 text-[8px] font-semibold text-white">
                <span>9:41</span>
                <span className="flex items-center gap-1 opacity-80">
                  <svg width="11" height="7" viewBox="0 0 12 8" fill="currentColor" aria-hidden>
                    <rect x="0" y="5" width="2" height="3" rx="0.4" />
                    <rect x="3.2" y="3.5" width="2" height="4.5" rx="0.4" />
                    <rect x="6.4" y="2" width="2" height="6" rx="0.4" />
                    <rect x="9.6" y="0.5" width="2" height="7.5" rx="0.4" />
                  </svg>
                  <span className="h-[7px] w-[14px] rounded-[2px] border border-white/80 p-px">
                    <span className="block h-full w-3/4 rounded-[1px] bg-white" />
                  </span>
                </span>
              </div>

              {/* Profile */}
              <div data-in className="relative z-10 mt-2 flex flex-col items-center px-3">
                <div className="relative h-[58px] w-[58px] overflow-hidden rounded-full ring-[2.5px] ring-[#1a1a1a]">
                  <Image
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&q=80"
                    alt=""
                    width={116}
                    height={116}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 text-[14px] font-semibold tracking-[-0.03em]">Ava Collins</p>
                <p className="mt-0.5 text-[8.5px] text-white/45">International Fashion Model</p>
                <div className="mt-2 flex max-w-[160px] flex-wrap justify-center gap-1">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#1a1a1a] px-2 py-[3px] text-[7.5px] font-medium text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div data-in className="relative z-10 mt-3 grid grid-cols-2 gap-2 px-3">
                <div className="rounded-[14px] bg-white p-2.5 text-[#111]">
                  <p className="text-[7.5px] font-medium text-[#8b8b93]">Height</p>
                  <p className="mt-0.5 text-[13px] font-semibold tracking-tight">182 cm</p>
                  <p className="mt-0.5 text-[7.5px] font-medium text-[#e8713a]">Above Average</p>
                  <div className="mt-2 flex h-3 items-end gap-[2px]">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <span
                        key={i}
                        className={`w-[2px] rounded-full ${i === 10 ? "h-3 bg-[#e8713a]" : "h-2 bg-[#d4d4d8]"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-[14px] bg-[#141414] p-2.5 ring-1 ring-white/5">
                  <p className="text-[7.5px] font-medium text-white/40">Shoe Size</p>
                  <p className="mt-0.5 text-[12px] font-semibold tracking-tight">EU 39 / US 8</p>
                  <p className="mt-0.5 text-[7.5px] font-medium text-[#e8713a]">Standard Fit</p>
                  <div className="mt-2 flex h-3 items-end gap-[2px]">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <span
                        key={i}
                        className={`w-[2px] rounded-full ${i === 7 ? "h-3 bg-[#e8713a]" : "h-2 bg-white/15"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Orange detail sheet */}
              <div
                data-in
                className="relative z-10 mt-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-[28px] bg-[linear-gradient(165deg,#f08a4b_0%,#e8713a_40%,#d4562a_100%)] px-3.5 pt-3.5 pb-2"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <p className="text-[11px] font-semibold tracking-[-0.02em]">Detailed Information</p>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/15">
                    <Ico name="menu" className="h-3 w-3" strokeWidth={2} />
                  </span>
                </div>
                <div className="space-y-2">
                  {details.map((d) => (
                    <div key={d.label} className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/15">
                        <Ico name={d.icon} className="h-3 w-3" strokeWidth={2} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[7.5px] text-white/70">{d.label}</p>
                        <p className="truncate text-[9.5px] font-semibold">{d.value}</p>
                      </div>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/15">
                        <Ico name="pen" className="h-2.5 w-2.5" strokeWidth={2} />
                      </span>
                    </div>
                  ))}
                </div>

                {/* Floating tab bar */}
                <div className="mt-auto mb-1 flex justify-center pt-2">
                  <div className="flex items-center gap-1 rounded-full bg-[#111]/95 px-2 py-1.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
                    {(
                      [
                        ["store", false],
                        ["building", false],
                        ["users", true],
                        ["sparkle", false],
                        ["chart", false],
                      ] as const
                    ).map(([icon, on], i) => (
                      <span
                        key={`${icon}-${i}`}
                        className={`relative flex h-7 w-7 items-center justify-center rounded-full ${on ? "bg-[#e8713a] text-white" : "text-white/45"}`}
                      >
                        <Ico name={icon} className="h-3 w-3" strokeWidth={2} />
                        {i === 4 ? (
                          <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#e8713a]" />
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mx-auto h-[3px] w-14 rounded-full bg-black/35" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden w-[120px] flex-col justify-center gap-2 sm:flex">
        {(
          [
            ["app", "iOS & Android"],
            ["bolt", "Push & realtime"],
            ["shield", "Secure profiles"],
          ] as const
        ).map(([icon, t]) => (
          <div
            key={t}
            data-in
            className="rounded-2xl bg-white/[0.05] px-3 py-2.5 text-[11px] font-medium text-white/85 ring-1 ring-white/10"
          >
            <Ico name={icon} className="mb-1.5 h-3.5 w-3.5 text-[#ff8a6b]" />
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function PanelAI() {
  return (
    <div className="absolute inset-0 flex flex-col justify-end gap-2.5 p-5 md:p-7">
      <div data-in className="self-end rounded-2xl rounded-br-md bg-white px-3.5 py-2.5 text-[12.5px] text-[#0a0a0c]">
        Is the blue kurta available in size M?
      </div>
      <div data-in className="flex items-center gap-2 text-[11px] text-white/50">
        <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-[#0a0a0c] ring-1 ring-white/15">
          <Image
            src="/logo-icon.png"
            alt=""
            width={14}
            height={14}
            className="h-3.5 w-3.5 object-contain brightness-0 invert"
          />
        </span>
        YOUR LOGO assistant
        <span className="flex gap-0.5">{[0, 1, 2].map((d) => <span key={d} className="h-1 w-1 animate-bounce rounded-full bg-white/50" style={{ animationDelay: `${d * 0.15}s` }} />)}</span>
      </div>
      <div data-type className="max-w-[88%] rounded-2xl rounded-bl-md bg-white/[0.08] px-3.5 py-2.5 text-[12.5px] leading-relaxed ring-1 ring-white/10">
        Yes, 4 left in M. I can reserve one and send a payment link on WhatsApp. Shall I go ahead?
      </div>
      <div data-in className="flex flex-wrap gap-2">
        {["Reserve it", "Show other colours", "Talk to a human"].map((c) => (
          <span key={c} className="rounded-full bg-white/[0.06] px-3 py-1.5 text-[11px] ring-1 ring-white/15">{c}</span>
        ))}
      </div>
      <div data-in className="mt-1 flex items-center justify-between rounded-xl bg-white/[0.04] px-3.5 py-2.5 text-[11px] text-white/60 ring-1 ring-white/10">
        <span>Lead qualified → CRM</span>
        <span className="text-[#4ade80]">Synced</span>
      </div>
    </div>
  );
}

function PanelERP() {
  const bars = [42, 55, 48, 68, 60, 78, 70, 88, 74, 92, 80, 96];
  const rows = [
    { id: "#4821", customer: "Nova Retail", status: "Paid", amt: "₹48,200", tone: "bg-[#ecfdf5] text-[#059669]" },
    { id: "#4820", customer: "Orbit Labs", status: "Pending", amt: "₹12,900", tone: "bg-[#fff7ed] text-[#c2410c]" },
    { id: "#4819", customer: "Pixel Hub", status: "Shipped", amt: "₹27,450", tone: "bg-[#eff6ff] text-[#2563eb]" },
  ];

  return (
    <div className="absolute inset-0 flex overflow-hidden bg-[#f6f7f9] text-[#111]">
      {/* Sidebar */}
      <aside
        data-in
        className="hidden w-[72px] shrink-0 flex-col border-r border-[#e8e8ec] bg-white py-3 sm:flex"
      >
        <div className="mx-auto mb-4 flex h-8 w-8 items-center justify-center rounded-lg bg-[#0a0a0c]">
          <Image
            src="/logo-icon.png"
            alt=""
            width={16}
            height={16}
            className="h-3.5 w-3.5 object-contain brightness-0 invert"
          />
        </div>
        <nav className="flex flex-1 flex-col items-center gap-1.5">
          {(
            [
              ["chart", true],
              ["cart", false],
              ["layers", false],
              ["wallet", false],
              ["users", false],
            ] as const
          ).map(([icon, on]) => (
            <span
              key={icon}
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                on
                  ? "bg-[#fff1ee] text-[#ff5a3c]"
                  : "text-[#a1a1aa] hover:bg-[#f4f4f5]"
              }`}
            >
              <Ico name={icon} className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          ))}
        </nav>
        <span className="mx-auto mt-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#ececf0] text-[9px] font-bold text-[#52525b]">
          Y
        </span>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header
          data-in
          className="flex items-center justify-between border-b border-[#e8e8ec] bg-white px-3.5 py-2.5 md:px-4"
        >
          <div>
            <p className="text-[12px] font-semibold tracking-[-0.02em] md:text-[13px]">
              YOUR ADMIN PANEL
            </p>
            <p className="text-[9px] text-[#8b8b93]">Overview · Today</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-2.5 py-1.5 text-[9.5px] text-[#8b8b93] sm:flex">
              <Ico name="search" className="h-3 w-3" strokeWidth={2} />
              Search…
            </span>
            <span className="rounded-lg bg-[#0a0a0c] px-2.5 py-1.5 text-[9.5px] font-medium text-white">
              Export
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-hidden p-3 md:p-3.5">
          {/* KPIs */}
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ["Revenue", "₹24.7L", "+12.4%", true],
                ["Orders", "2,843", "+8.1%", true],
                ["Low stock", "4 SKUs", "Action", false],
              ] as const
            ).map(([l, v, s, up]) => (
              <div
                key={l}
                data-in
                className="rounded-xl bg-white p-2.5 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)] ring-1 ring-[#ececee]"
              >
                <p className="text-[8.5px] font-medium text-[#8b8b93]">{l}</p>
                <p className="mt-0.5 text-[14px] font-semibold tracking-tight md:text-[15px]">
                  {v}
                </p>
                <p
                  className={`mt-1 text-[8px] font-semibold ${up ? "text-[#059669]" : "text-[#ff5a3c]"}`}
                >
                  {s}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid min-h-0 grid-cols-1 gap-2.5 sm:grid-cols-[1.35fr_0.9fr]">
            {/* Chart */}
            <div
              data-in
              className="rounded-xl bg-white p-3 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)] ring-1 ring-[#ececee]"
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10.5px] font-semibold">Sales trend</p>
                <p className="text-[8.5px] font-medium text-[#8b8b93]">12 weeks</p>
              </div>
              <div className="flex h-[100px] items-end gap-1.5 md:h-[112px]">
                {bars.map((h, i) => (
                  <span
                    key={i}
                    data-bar
                    className="flex-1 origin-bottom rounded-t-[4px] bg-[linear-gradient(180deg,#ff5a3c_0%,rgba(255,90,60,0.25)_100%)]"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Donut + legend */}
            <div
              data-in
              className="hidden rounded-xl bg-white p-3 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)] ring-1 ring-[#ececee] sm:block"
            >
              <p className="text-[10.5px] font-semibold">Channels</p>
              <div className="mt-2 flex items-center gap-3">
                <svg viewBox="0 0 100 100" className="h-[78px] w-[78px] -rotate-90">
                  <circle cx="50" cy="50" r="34" fill="none" stroke="#f0f0f2" strokeWidth="12" />
                  <circle
                    data-arc
                    cx="50"
                    cy="50"
                    r="34"
                    fill="none"
                    stroke="#ff5a3c"
                    strokeWidth="12"
                    pathLength={1}
                    strokeDasharray="0.48 1"
                    strokeLinecap="round"
                  />
                  <circle
                    data-arc
                    cx="50"
                    cy="50"
                    r="34"
                    fill="none"
                    stroke="#0a0a0c"
                    strokeWidth="12"
                    pathLength={1}
                    strokeDasharray="0.28 1"
                    strokeDashoffset="-0.5"
                    strokeLinecap="round"
                  />
                  <circle
                    data-arc
                    cx="50"
                    cy="50"
                    r="34"
                    fill="none"
                    stroke="#a1a1aa"
                    strokeWidth="12"
                    pathLength={1}
                    strokeDasharray="0.18 1"
                    strokeDashoffset="-0.8"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="space-y-1.5 text-[9px]">
                  <p className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a3c]" /> Website 48%
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0c]" /> App 28%
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a1a1aa]" /> Store 18%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div
            data-in
            className="mt-2.5 overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)] ring-1 ring-[#ececee]"
          >
            <div className="flex items-center justify-between border-b border-[#f0f0f2] px-3 py-2">
              <p className="text-[10.5px] font-semibold">Recent orders</p>
              <p className="text-[8.5px] font-semibold text-[#ff5a3c]">View all</p>
            </div>
            <div className="divide-y divide-[#f3f3f5]">
              {rows.map((r) => (
                <div
                  key={r.id}
                  data-in
                  className="flex items-center gap-2 px-3 py-1.5 text-[9.5px]"
                >
                  <span className="w-10 font-semibold text-[#52525b]">{r.id}</span>
                  <span className="min-w-0 flex-1 truncate font-medium">
                    {r.customer}
                  </span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[7.5px] font-bold ${r.tone}`}
                  >
                    {r.status}
                  </span>
                  <span className="w-12 text-right font-semibold">{r.amt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PanelLaunch() {
  const checks = ["Lighthouse audit", "SEO and sitemap", "Analytics connected", "Backups scheduled"];
  return (
    <div className="absolute inset-0 grid grid-cols-1 gap-4 p-5 sm:grid-cols-[1fr_1fr] md:p-7">
      <div className="flex flex-col gap-2">
        {checks.map((c) => (
          <div key={c} data-in className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-3.5 py-3 text-[12.5px] ring-1 ring-white/10">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="rgba(74,222,128,0.15)" />
              <path data-draw d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" />
            </svg>
            {c}
          </div>
        ))}
      </div>
      <div data-in className="relative hidden items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(70%_70%_at_50%_100%,rgba(255,90,60,0.35),transparent)] ring-1 ring-white/10 sm:flex">
        <div className="lp-stripes absolute inset-0 opacity-70" />
        <div className="relative text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0a0a0c] shadow-[0_0_40px_-6px_rgba(255,90,60,0.8)]">
            <Ico name="rocket" className="h-7 w-7" />
          </span>
          <p className="mt-4 flex items-center justify-center gap-2 text-[13px] font-semibold">
            <span className="h-2 w-2 rounded-full bg-[#4ade80] shadow-[0_0_10px_#4ade80]" /> Live on yourlogo.in
          </p>
          <p className="mt-1 text-[11px] text-white/50">Monitored 24×7</p>
        </div>
      </div>
    </div>
  );
}

const PANELS = [PanelWebsite, PanelApp, PanelAI, PanelERP, PanelLaunch];

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    getGsapAsync().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { clipPath: "circle(0% at 50% 0%)" },
          {
            clipPath: "circle(150% at 50% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top top",
              scrub: true,
            },
          },
        );

        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
        const items = gsap.utils.toArray<HTMLElement>("[data-step]");
        const urlEl = el.querySelector<HTMLElement>("[data-url]");
        const SEG = 10;

        // Clear any inline visibility — GSAP owns show/hide
        panels.forEach((p) => {
          p.style.visibility = "";
          p.style.opacity = "";
        });

        // Initial state (same behavior as before: hidden until scrubbed in)
        gsap.set(panels, { autoAlpha: 0, y: 26, scale: 0.97 });
        gsap.set(el.querySelectorAll("[data-in]"), { autoAlpha: 0, y: 14 });
        gsap.set(el.querySelectorAll("[data-grow]"), {
          scaleX: 0,
          transformOrigin: "0% 50%",
        });
        gsap.set(el.querySelectorAll("[data-bar]"), {
          scaleY: 0,
          transformOrigin: "50% 100%",
        });
        gsap.set(el.querySelectorAll("[data-phone]"), {
          y: 90,
          rotate: -8,
          transformOrigin: "50% 100%",
        });
        gsap.set(el.querySelectorAll("[data-draw]"), { strokeDashoffset: 1 });
        gsap.set(el.querySelectorAll("[data-progress]"), {
          scaleY: 0,
          transformOrigin: "50% 0%",
        });
        el.querySelectorAll<SVGGeometryElement>("[data-arc]").forEach((arc) => {
          const full = arc.getAttribute("stroke-dasharray") || "1 1";
          arc.setAttribute("data-arc-full", full);
          gsap.set(arc, { strokeDasharray: "0 1" });
        });

        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        panels.forEach((p, i) => {
          const t = i * SEG;
          const ins = p.querySelectorAll("[data-in]");
          const grow = p.querySelectorAll("[data-grow]");
          const phone = p.querySelector("[data-phone]");
          const type = p.querySelectorAll("[data-type]");
          const bars = p.querySelectorAll("[data-bar]");
          const draws = p.querySelectorAll("[data-draw]");
          const arcs = p.querySelectorAll<SVGElement>("[data-arc]");

          tl.to(
            p,
            { autoAlpha: 1, y: 0, scale: 1, duration: 2 },
            t,
          );

          if (ins.length) {
            tl.to(
              ins,
              { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.28 },
              t + 0.45,
            );
          }
          if (grow.length) {
            tl.to(
              grow,
              { scaleX: 1, duration: 1.5, stagger: 0.25 },
              t + 0.7,
            );
          }
          if (phone) {
            tl.to(
              phone,
              { y: 0, rotate: 0, duration: 2.8, ease: "power3.out" },
              t + 0.15,
            );
          }
          if (type.length) {
            tl.fromTo(
              type,
              { clipPath: "inset(0 100% 0 0 round 16px)" },
              {
                clipPath: "inset(0 0% 0 0 round 16px)",
                duration: 2.8,
                ease: "none",
              },
              t + 2.2,
            );
          }
          if (bars.length) {
            tl.to(
              bars,
              { scaleY: 1, duration: 1.8, stagger: 0.12, ease: "power2.out" },
              t + 0.9,
            );
          }
          if (draws.length) {
            tl.to(
              draws,
              { strokeDashoffset: 0, duration: 1.8, stagger: 0.35 },
              t + 1.2,
            );
          }
          if (arcs.length) {
            arcs.forEach((arc, ai) => {
              const full = arc.getAttribute("data-arc-full") || "1 1";
              tl.to(
                arc,
                { strokeDasharray: full, duration: 2.2, ease: "power2.out" },
                t + 1 + ai * 0.25,
              );
            });
          }

          if (i < panels.length - 1) {
            tl.to(
              p,
              {
                autoAlpha: 0,
                y: -22,
                scale: 1.02,
                duration: 1.5,
                ease: "power2.in",
              },
              t + SEG - 1.5,
            );
          }
        });

        tl.to({}, { duration: 2 });
        tl.to(
          "[data-progress]",
          { scaleY: 1, ease: "none", duration: tl.duration() },
          0,
        );
        tl.fromTo(
          "[data-glow]",
          { xPercent: -50, rotate: -18 },
          {
            xPercent: -50,
            rotate: 18,
            ease: "none",
            duration: tl.duration(),
          },
          0,
        );

        let last = -1;
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "+=450%",
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          animation: tl,
          onUpdate: (self) => {
            const idx = Math.min(
              STEPS.length - 1,
              Math.floor(self.progress * STEPS.length * 0.999),
            );
            if (idx === last) return;
            last = idx;
            items.forEach((it, k) =>
              it.setAttribute("data-active", String(k === idx)),
            );
            if (urlEl) urlEl.textContent = STEPS[idx].url;
          },
        });

        requestAnimationFrame(() => ScrollTrigger.refresh());
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-panel]", { autoAlpha: 0, clearProps: "transform" });
        gsap.set("[data-panel]:first-child", { autoAlpha: 1 });
        gsap.set("[data-in]", { autoAlpha: 1, y: 0 });
        gsap.set("[data-bar]", { scaleY: 1 });
        gsap.set("[data-phone]", { y: 0, rotate: 0 });
      });
      }, el);
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section ref={root} id="build" className="lp-story relative overflow-hidden" aria-labelledby="story-heading">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="lp-stripes lp-stripes--drift absolute inset-0 [mask-image:radial-gradient(80%_70%_at_50%_90%,#000,transparent)]"
          aria-hidden="true"
        />
        <div
          className="lp-stripes lp-stripes--pulse absolute inset-0 opacity-50 [mask-image:radial-gradient(80%_70%_at_50%_90%,#000,transparent)]"
          aria-hidden="true"
        />
        <div data-glow className="lp-glow-arc" />
      </div>

      <div className="lp-wrap relative grid min-h-svh grid-cols-1 content-center gap-6 py-20 md:grid-cols-[minmax(0,350px)_minmax(0,1fr)] md:items-center md:gap-14 md:py-0">
        <div>
          <p className="lp-mono text-[#ff8a6b]">01 — What we build</p>
          <h2 id="story-heading" className="lp-h2 mt-3 text-white">
            One team. Five layers. <span className="whitespace-nowrap text-white/45">No hand-offs.</span>
          </h2>
          <ol className="relative mt-6 space-y-1 md:mt-8">
            <span className="absolute top-2 bottom-2 left-[15px] w-px bg-white/10" aria-hidden="true" />
            <span data-progress className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-[linear-gradient(#ff5a3c,#7c5cff)]" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <li key={s.t} data-step data-active={i === 0 ? "true" : "false"} className="lp-story-item relative flex gap-3.5 py-1.5 transition-opacity duration-300 max-md:data-[active=false]:hidden">
                <span className="lp-story-ico relative z-10 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full bg-[#15151b] text-white/80 ring-1 ring-white/15 transition-all duration-300">
                  <Ico name={s.icon} className="h-[15px] w-[15px]" />
                </span>
                <div className="pt-1.5">
                  <h3 className="lp-h3 text-white">{s.t}</h3>
                  <div className="lp-story-desc">
                    <p className="lp-sm pt-1 text-white/55">{s.d}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative">
          <div className="absolute -inset-10 rounded-[40px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(124,92,255,0.25),transparent)] blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[22px] bg-[#0e0e13] shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_50px_100px_-30px_rgba(0,0,0,0.9)]">
            <div className="flex h-10 items-center gap-2 border-b border-white/[0.07] px-4">
              <span className="flex gap-1.5">{[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-white/15" />)}</span>
              <span className="mx-auto flex items-center gap-1.5 rounded-md bg-white/[0.06] px-3 py-1 text-[11px] text-white/60">
                <Ico name="shield" className="h-3 w-3" />
                <span data-url>{STEPS[0].url}</span>
              </span>
            </div>
            <div className="relative h-[330px] text-white md:h-[400px]" aria-hidden="true">
              {PANELS.map((P, i) => (
                <div key={i} data-panel className="absolute inset-0">
                  <P />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
