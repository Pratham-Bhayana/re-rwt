"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { Button, Card, Input, Label } from "@/components/admin/ui";

function InviteForm() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/auth/invite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, name, password }),
    });
    const json = await res.json();
    setMsg(json.ok ? "Account ready. You can sign in." : json.error || "Could not accept invite.");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f7f7] px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Join the team</h1>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div>
            <Label>Password</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
          </div>
          <Button type="submit" className="w-full">
            Create account
          </Button>
        </form>
        {msg ? <p className="mt-3 text-[13px]">{msg}</p> : null}
        <p className="mt-4 text-[13px]">
          <Link href="/admin/login" className="underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}

export default function InvitePage() {
  return (
    <Suspense>
      <InviteForm />
    </Suspense>
  );
}
