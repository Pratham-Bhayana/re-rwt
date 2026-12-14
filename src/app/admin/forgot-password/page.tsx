"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Card, Input, Label } from "@/components/admin/ui";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/auth/forgot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setDone(true);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f7f7] px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Forgot password</h1>
        {done ? (
          <p className="mt-4 text-[14px] text-[#52525b]">If that email is on the team, a reset link is on its way.</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full">
              Send reset link
            </Button>
          </form>
        )}
        <p className="mt-4 text-[13px]">
          <Link href="/admin/login" className="underline">
            Back to sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
