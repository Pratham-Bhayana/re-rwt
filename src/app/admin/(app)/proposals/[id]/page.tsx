"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { adminFetch } from "@/components/admin/api";
import { ConfirmDelete } from "@/components/admin/ConfirmDelete";
import { Badge, Button, Card, Skeleton, Toast } from "@/components/admin/ui";
import { formatInr } from "@/lib/format";

export default function ProposalDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<{
    _id: string;
    number: string;
    title: string;
    status: string;
    total: number;
    publicToken: string;
    lineItems: { description: string; qty: number; rate: number }[];
  } | null>(null);
  const [toast, setToast] = useState("");
  const [role, setRole] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();
  async function load() {
    const json = await adminFetch<{ item: typeof item }>(`/api/admin/proposals/${id}`);
    setItem(json.item);
  }
  useEffect(() => {
    load();
    adminFetch<{ user: { role: string } }>("/api/admin/auth/me")
      .then((json) => setRole(json.user.role))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  if (!item) return <Skeleton className="h-64" />;
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-semibold tracking-[-0.04em]">
          {item.number} · {item.title}
        </h1>
        <Badge>{item.status}</Badge>
      </div>
      <ul className="text-[13px]">
        {item.lineItems.map((l, i) => (
          <li key={i}>
            {l.description} × {l.qty} · {l.rate ? formatInr(l.qty * l.rate) : "Included"}
          </li>
        ))}
      </ul>
      <p className="font-medium">Total {formatInr(item.total)}</p>
      <div className="flex flex-wrap gap-2">
        <a href={`/api/admin/proposals/${id}/pdf?view=1`} target="_blank" rel="noreferrer">
          <Button variant="light">Preview quotation</Button>
        </a>
        <a href={`/api/admin/proposals/${id}/pdf`}>
          <Button variant="light">Download PDF</Button>
        </a>
        <Button
          onClick={async () => {
            await adminFetch(`/api/admin/proposals/${id}/send`, { method: "POST" });
            setToast("Quotation sent");
            load();
          }}
        >
          Send by email
        </Button>
        <Button
          variant="light"
          onClick={async () => {
            const json = await adminFetch<{ item: { _id: string } }>(`/api/admin/proposals/${id}/duplicate`, { method: "POST" });
            window.location.href = `/admin/proposals/${json.item._id}`;
          }}
        >
          Duplicate
        </Button>
        <Button
          variant="light"
          onClick={async () => {
            try {
              const json = await adminFetch<{ item: { _id: string } }>("/api/admin/invoices", {
                method: "POST",
                body: JSON.stringify({ proposalId: id }),
              });
              window.location.href = `/admin/invoices/${json.item._id}`;
            } catch (error) {
              setToast(error instanceof Error ? error.message : "Could not create invoice");
            }
          }}
        >
          Create invoice
        </Button>
        <a className="text-[13px] underline" href={`/p/${item.publicToken}`} target="_blank" rel="noreferrer">
          Public link
        </a>
      </div>
      {role === "admin" ? (
        <div className="border-t border-[#f1f1f2] pt-3">
          <Button className="bg-[#dc2626] hover:bg-[#b91c1c]" onClick={() => setConfirmDelete(true)}>
            <Trash2 size={15} /> Delete quotation
          </Button>
        </div>
      ) : null}
      <ConfirmDelete
        open={confirmDelete}
        title={`Delete quotation ${item.number}?`}
        body={`Delete quotation ${item.number}? This cannot be undone.`}
        busy={deleting}
        onClose={() => setConfirmDelete(false)}
        onConfirm={async () => {
          setDeleting(true);
          try {
            await adminFetch(`/api/admin/proposals/${id}`, { method: "DELETE" });
            setToast("Quotation deleted");
            setConfirmDelete(false);
            window.setTimeout(() => router.replace("/admin/proposals"), 600);
          } catch (error) {
            setToast(error instanceof Error ? error.message : "Could not delete");
            setDeleting(false);
            setConfirmDelete(false);
          }
        }}
      />
      <Toast message={toast} />
    </Card>
  );
}
