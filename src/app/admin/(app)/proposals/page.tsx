"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { Badge, Button, Card, Empty, Skeleton, Toast } from "@/components/admin/ui";
import { formatInr } from "@/lib/format";

type Item = {
  _id: string;
  number: string;
  title: string;
  status: string;
  total: number;
  lead?: { name?: string } | null;
  client?: { name?: string; company?: string } | null;
};

export default function ProposalsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, setPending] = useState<Item[] | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState("");
  const canDelete = role === "admin";

  async function load() {
    try {
      const json = await adminFetch<{ items: Item[] }>("/api/admin/proposals");
      setItems(json.items || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(load);
    adminFetch<{ user: { role: string } }>("/api/admin/auth/me")
      .then((json) => setRole(json.user.role))
      .catch(() => undefined);
  }, []);

  function toggle(id: string) {
    setSelected((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  }

  async function confirmDelete() {
    if (!pending?.length) return;
    setDeleting(true);
    try {
      if (pending.length === 1) {
        await adminFetch(`/api/admin/proposals/${pending[0]._id}`, { method: "DELETE" });
        setToast("Quotation deleted");
      } else {
        const json = await adminFetch<{ deleted: number; blocked: number }>("/api/admin/proposals/bulk-delete", {
          method: "POST",
          body: JSON.stringify({ ids: pending.map((item) => item._id) }),
        });
        setToast(
          json.blocked
            ? `${json.deleted} deleted. Delete the linked invoice first for the rest.`
            : `${json.deleted} quotation${json.deleted === 1 ? "" : "s"} deleted`,
        );
      }
      setSelected([]);
      setPending(null);
      await load();
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not delete");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-[-0.04em]">Quotations</h1>
        <Link href="/admin/proposals/new">
          <Button>New quotation</Button>
        </Link>
      </div>
      {canDelete && selected.length ? (
        <div className="flex items-center gap-2 rounded-[14px] border border-[#ececec] bg-[#0a0a0a] px-4 py-2.5 text-white">
          <span className="text-[13.5px] font-medium">{selected.length} selected</span>
          <Button
            className="ml-auto h-9 bg-[#dc2626] hover:bg-[#b91c1c]"
            onClick={() => setPending(items.filter((item) => selected.includes(item._id)))}
          >
            <Trash2 size={15} /> Delete selected
          </Button>
        </div>
      ) : null}
      {loading ? (
        <Skeleton className="h-64" />
      ) : !items.length ? (
        <Empty title="No quotations yet" body="Create a quotation from a lead (Lead → Create quotation) or from scratch." />
      ) : (
        items.map((item) => (
          <Card key={item._id} className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              {canDelete ? (
                <input type="checkbox" className="mt-1" checked={selected.includes(item._id)} onChange={() => toggle(item._id)} aria-label={`Select ${item.number}`} />
              ) : null}
              <div className="min-w-0">
                <Link href={`/admin/proposals/${item._id}`} className="font-medium">
                  {item.number} · {item.title}
                </Link>
                <p className="text-[13px] text-[#71717a]">
                  {formatInr(item.total)}
                  {item.client?.company || item.client?.name || item.lead?.name ? ` · ${item.client?.company || item.client?.name || item.lead?.name}` : ""}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a href={`/api/admin/proposals/${item._id}/pdf`} className="text-[12.5px] font-medium text-[#ff6149]">
                PDF
              </a>
              <Badge>{item.status}</Badge>
              {canDelete ? (
                <button type="button" className="text-[#dc2626]" aria-label={`Delete ${item.number}`} onClick={() => setPending([item])}>
                  <Trash2 size={16} />
                </button>
              ) : null}
            </div>
          </Card>
        ))
      )}
      <ConfirmDelete
        open={Boolean(pending?.length)}
        title={pending?.length === 1 ? `Delete quotation ${pending[0].number}?` : `Delete ${pending?.length || 0} quotations?`}
        body={
          pending?.length === 1
            ? `Delete quotation ${pending[0].number}? This cannot be undone.`
            : `Delete ${pending?.length || 0} selected quotations? This cannot be undone.`
        }
        busy={deleting}
        onClose={() => setPending(null)}
        onConfirm={confirmDelete}
      />
      <Toast message={toast} />
    </div>
  );
}
