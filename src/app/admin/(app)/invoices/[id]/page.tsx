"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Eye, Mail, Trash2 } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { Badge, Button, Card, Input, Label, PageHeader, Select, Skeleton, Toast } from "@/components/admin/ui";
import { PAYMENT_METHODS } from "@/lib/constants";
import { formatInr, formatIst } from "@/lib/format";

type Payment = { amount: number; method: string; reference?: string; date?: string; receiptNumber?: string; note?: string; emailedAt?: string };
type Item = {
  _id: string;
  number: string;
  status: string;
  total: number;
  discount: number;
  publicToken: string;
  issueDate?: string;
  dueDate?: string;
  client?: { _id: string; name?: string; company?: string } | null;
  lineItems: { description: string; details?: string; qty: number; rate: number }[];
  payments: Payment[];
};

const today = () => new Date().toISOString().slice(0, 10);

export default function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<Item | null>(null);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<string>("UPI");
  const [reference, setReference] = useState("");
  const [date, setDate] = useState(today());
  const [note, setNote] = useState("");
  const [toast, setToast] = useState("");
  const [saving, setSaving] = useState(false);
  const [emailIt, setEmailIt] = useState(true);
  const [sending, setSending] = useState<number | null>(null);
  const [role, setRole] = useState("");
  const [confirmInvoice, setConfirmInvoice] = useState(false);
  const [paymentIndex, setPaymentIndex] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  async function sendReceipt(i: number) {
    setSending(i);
    try {
      const json = await adminFetch<{ to: string; skipped?: boolean }>(`/api/admin/invoices/${id}/receipts/${i}/send`, { method: "POST", body: "{}" });
      setToast(json.skipped ? "Email is not configured (SMTP) — receipt not sent" : `Receipt emailed to ${json.to}`);
      load();
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not send");
    } finally {
      setSending(null);
    }
  }

  async function load() {
    const json = await adminFetch<{ item: Item }>(`/api/admin/invoices/${id}`);
    setItem(json.item);
  }
  useEffect(() => {
    Promise.resolve().then(load);
    adminFetch<{ user: { role: string } }>("/api/admin/auth/me")
      .then((json) => setRole(json.user.role))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!item) return <Skeleton className="h-64" />;
  const paid = (item.payments || []).reduce((s, p) => s + (p.amount || 0), 0);
  const due = Math.max(0, item.total - paid);
  const clientName = item.client?.company || item.client?.name || "Client";

  return (
    <div className="max-w-4xl space-y-4">
      <PageHeader
        title={item.number}
        subtitle={
          <>
            {clientName} · issued {formatIst(item.issueDate, false)}
            {item.dueDate ? ` · due ${formatIst(item.dueDate, false)}` : ""}
          </>
        }
        actions={
          <>
            <Badge tone={item.status === "paid" ? "good" : item.status === "overdue" ? "bad" : item.status === "partially_paid" ? "warn" : "neutral"}>
              {item.status.replace(/_/g, " ")}
            </Badge>
            <a href={`/api/admin/invoices/${id}/pdf?view=1`} target="_blank" rel="noreferrer">
              <Button variant="light" tabIndex={-1}>
                <Eye size={15} /> Preview
              </Button>
            </a>
            <a href={`/api/admin/invoices/${id}/pdf`}>
              <Button variant="light" tabIndex={-1}>
                <Download size={15} /> PDF
              </Button>
            </a>
            <Button
              onClick={async () => {
                try {
                  await adminFetch(`/api/admin/invoices/${id}/send`, { method: "POST" });
                  setToast("Invoice emailed");
                  load();
                } catch (error) {
                  setToast(error instanceof Error ? error.message : "Could not send");
                }
              }}
            >
              Send by email
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <p className="text-[12px] text-[#71717a]">Total</p>
          <p className="text-[22px] font-semibold">{formatInr(item.total)}</p>
        </Card>
        <Card>
          <p className="text-[12px] text-[#71717a]">Received</p>
          <p className="text-[22px] font-semibold text-[#15803d]">{formatInr(paid)}</p>
        </Card>
        <Card>
          <p className="text-[12px] text-[#71717a]">Balance due</p>
          <p className="text-[22px] font-semibold text-[#ff6149]">{formatInr(due)}</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-[15px] font-semibold">Items</h2>
        <ul className="mt-2 divide-y divide-[#f1f1f2] text-[13px]">
          {item.lineItems.map((l, i) => (
            <li key={i} className="flex justify-between gap-3 py-2">
              <span>
                <span className="font-medium">{l.description}</span> × {l.qty}
                {l.details ? <span className="block text-[12px] text-[#71717a]">{l.details}</span> : null}
              </span>
              <span className="font-medium">{l.rate ? formatInr(l.qty * l.rate) : "Included"}</span>
            </li>
          ))}
        </ul>
        <a className="mt-2 inline-block text-[12.5px] underline" href={`/i/${item.publicToken}`} target="_blank" rel="noreferrer">
          Client link
        </a>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-[15px] font-semibold">Record a payment</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <div>
            <Label>Amount (₹)</Label>
            <Input type="number" min={0} placeholder={String(due)} value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div>
            <Label>Mode</Label>
            <Select value={method} onChange={(e) => setMethod(e.target.value)}>
              {PAYMENT_METHODS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label>UTR / reference</Label>
            <Input value={reference} onChange={(e) => setReference(e.target.value)} />
          </div>
          <div>
            <Label>Date</Label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>
        <div>
          <Label>Towards (shown on receipt, optional)</Label>
          <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. 60% advance for website project" />
        </div>
        <label className="flex items-center gap-2 text-[13px]">
          <input type="checkbox" checked={emailIt} onChange={(e) => setEmailIt(e.target.checked)} />
          Email the receipt PDF to the client
        </label>
        <div className="flex flex-wrap gap-2">
          <Button
            disabled={saving || !Number(amount)}
            onClick={async () => {
              setSaving(true);
              try {
                const json = await adminFetch<{ receiptIndex: number; receiptNumber: string; emailed?: string; emailError?: string }>(
                  `/api/admin/invoices/${id}/pay`,
                  { method: "POST", body: JSON.stringify({ amount: Number(amount), method, reference, date, note, emailReceipt: emailIt }) },
                );
                setAmount("");
                setReference("");
                setNote("");
                setToast(
                  json.emailed
                    ? `Receipt ${json.receiptNumber} saved and emailed to ${json.emailed}`
                    : json.emailError
                      ? `Receipt ${json.receiptNumber} saved · email not sent: ${json.emailError}`
                      : `Payment saved · receipt ${json.receiptNumber}`,
                );
                load();
              } catch (error) {
                setToast(error instanceof Error ? error.message : "Could not save");
              } finally {
                setSaving(false);
              }
            }}
          >
            Save payment & create receipt
          </Button>
          {due ? (
            <Button variant="light" onClick={() => setAmount(String(due))}>
              Fill balance {formatInr(due)}
            </Button>
          ) : null}
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-semibold">Payments & receipts</h2>
        {!item.payments?.length ? (
          <p className="mt-2 text-[13px] text-[#71717a]">No payments yet.</p>
        ) : (
          <ul className="mt-2 divide-y divide-[#f1f1f2] text-[13px]">
            {item.payments.map((p, i) => (
              <li key={i} className="flex flex-wrap items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">
                    {formatInr(p.amount)} · {p.method || "—"}
                    {p.reference ? ` · ${p.reference}` : ""}
                  </p>
                  <p className="text-[12px] text-[#71717a]">
                    {formatIst(p.date, false)} · {p.receiptNumber || "receipt number on first download"}
                    {p.emailedAt ? ` · emailed ${formatIst(p.emailedAt)}` : ""}
                  </p>
                </div>
                <Button variant="light" className="h-9" disabled={sending === i} onClick={() => sendReceipt(i)}>
                  <Mail size={14} /> {sending === i ? "Sending…" : p.emailedAt ? "Resend" : "Email"}
                </Button>
                <a href={`/api/admin/invoices/${id}/receipts/${i}/pdf?view=1`} target="_blank" rel="noreferrer">
                  <Button variant="light" className="h-9" tabIndex={-1}>
                    <Eye size={14} /> Receipt
                  </Button>
                </a>
                <a href={`/api/admin/invoices/${id}/receipts/${i}/pdf`}>
                  <Button variant="light" className="h-9" tabIndex={-1}>
                    <Download size={14} /> PDF
                  </Button>
                </a>
                {role === "admin" ? (
                  <Button
                    variant="ghost"
                    className="h-9 text-[#dc2626]"
                    aria-label="Delete payment"
                    onClick={() => setPaymentIndex(i)}
                  >
                    <Trash2 size={14} />
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        )}
        <Link href="/admin/receipts" className="mt-2 inline-block text-[12.5px] font-medium text-[#ff6149]">
          All receipts →
        </Link>
      </Card>
      {role === "admin" ? (
        <Card className="border-[#fecaca]">
          <h2 className="text-[15px] font-semibold text-[#dc2626]">Danger zone</h2>
          <p className="mt-1 text-[13px] text-[#71717a]">Deleting an invoice cannot be undone.</p>
          <Button className="mt-3 bg-[#dc2626] hover:bg-[#b91c1c]" onClick={() => setConfirmInvoice(true)}>
            <Trash2 size={15} /> Delete invoice
          </Button>
        </Card>
      ) : null}
      <ConfirmDelete
        open={confirmInvoice}
        title={`Delete invoice ${item.number}?`}
        body={
          item.payments?.length
            ? `This invoice has ${item.payments.length} payment(s) and receipts. Deleting it removes them too.`
            : `Delete invoice ${item.number}? This cannot be undone.`
        }
        busy={deleting}
        onClose={() => setConfirmInvoice(false)}
        onConfirm={async () => {
          setDeleting(true);
          try {
            const force = item.payments?.length ? "?force=1" : "";
            await adminFetch(`/api/admin/invoices/${id}${force}`, { method: "DELETE" });
            setToast("Invoice deleted");
            setConfirmInvoice(false);
            window.setTimeout(() => router.replace("/admin/invoices"), 600);
          } catch (error) {
            setToast(error instanceof Error ? error.message : "Could not delete");
            setDeleting(false);
          }
        }}
      />
      <ConfirmDelete
        open={paymentIndex !== null}
        title={`Delete receipt ${paymentIndex !== null ? item.payments[paymentIndex]?.receiptNumber || "" : ""}?`.trim()}
        body="This removes the payment and its receipt, and recalculates the invoice paid amount, balance and status."
        busy={deleting}
        onClose={() => setPaymentIndex(null)}
        onConfirm={async () => {
          if (paymentIndex === null) return;
          setDeleting(true);
          try {
            await adminFetch(`/api/admin/invoices/${id}/pay?index=${paymentIndex}`, { method: "DELETE" });
            setToast("Payment deleted");
            setPaymentIndex(null);
            await load();
          } catch (error) {
            setToast(error instanceof Error ? error.message : "Could not delete");
          } finally {
            setDeleting(false);
          }
        }}
      />
      <Toast message={toast} />
    </div>
  );
}
