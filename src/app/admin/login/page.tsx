"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Button, Input, Label } from "@/components/admin/ui";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/admin/auth/me")
      .then((r) => r.json())
      .then((json) => {
        if (json.ok) router.replace(params.get("next") || "/admin");
      })
      .catch(() => undefined);
  }, [params, router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok || !json.ok) {
      setError(json.error || "Could not sign in.");
      return;
    }
    router.replace(params.get("next") || "/admin");
  }

  return (
    <div className="flex min-h-dvh bg-[#f2f2f3] md:bg-[#e8e8ea] md:p-4">
      <div className="mx-auto flex w-full max-w-[1200px] gap-4">
        {/* Brand panel */}
        <div className="relative hidden flex-1 overflow-hidden rounded-[28px] bg-[#0a0a0a] p-10 text-white lg:flex lg:flex-col">
          <div className="pointer-events-none absolute -right-24 -bottom-24 size-[420px] rounded-full bg-[#ff6149] opacity-30 blur-[110px]" />
          <div className="pointer-events-none absolute top-1/3 -left-20 size-[260px] rounded-full bg-[#ff6149] opacity-10 blur-[90px]" />
          <div className="flex items-center gap-3">
            <Image src="/logo-icon.png" alt="" width={44} height={44} className="size-11 object-contain invert" />
            <span>
              <span className="block text-[15px] font-semibold">Rise With Tech</span>
              <span className="block text-[12px] text-white/55">Admin &amp; CRM</span>
            </span>
          </div>
          <div className="relative mt-auto max-w-md">
            <p className="text-[40px] leading-[1.05] font-semibold tracking-[-0.05em]">Every lead, deal and invoice in one place.</p>
            <p className="mt-4 text-[15px] text-white/60">Track enquiries from the website, follow up on time, send proposals and get paid.</p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ["Leads", "Live"],
                ["Emails", "Automated"],
                ["Invoices", "PDF"],
              ].map(([a, b]) => (
                <div key={a} className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                  <p className="text-[12px] text-white/50">{a}</p>
                  <p className="mt-1 text-[15px] font-semibold">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="flex flex-1 flex-col justify-center px-5 py-10 md:rounded-[28px] md:bg-white md:px-12 lg:max-w-[520px]">
          <div className="mx-auto w-full max-w-sm">
            <Image src="/logo-icon.png" alt="Rise With Tech" width={56} height={56} className="size-14 object-contain lg:hidden" />
            <p className="mt-6 text-[12px] font-semibold tracking-[0.14em] text-[#ff6149] uppercase lg:mt-0">Rise With Tech</p>
            <h1 className="mt-2 text-[30px] font-semibold tracking-[-0.045em]">Welcome back</h1>
            <p className="mt-1 text-[14px] text-[#71717a]">Sign in to manage leads and clients.</p>

            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <div>
                <Label>Email</Label>
                <div className="relative">
                  <Mail size={17} className="pointer-events-none absolute top-[calc(50%+3px)] left-3.5 -translate-y-1/2 text-[#a1a1aa]" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="username"
                    placeholder="you@risewithtech.com"
                    className="h-12 pl-10 text-[15px]"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <Label>Password</Label>
                  <Link href="/admin/forgot-password" className="text-[12.5px] font-medium text-[#ff6149]">
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Lock size={17} className="pointer-events-none absolute top-[calc(50%+3px)] left-3.5 -translate-y-1/2 text-[#a1a1aa]" />
                  <Input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="h-12 pr-11 pl-10 text-[15px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute top-[calc(50%+3px)] right-2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-[#71717a] hover:bg-[#f4f4f5]"
                  >
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              {error ? <p className="rounded-xl bg-[#fef2f2] px-3.5 py-2.5 text-[13px] text-[#dc2626]">{error}</p> : null}
              <Button type="submit" disabled={loading} className="h-12 w-full rounded-2xl text-[15px]">
                {loading ? "Signing in…" : "Sign in"} {loading ? null : <ArrowRight size={17} />}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
