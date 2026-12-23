"use client";

import { Trash2 } from "lucide-react";
import { Button, Sheet } from "@/components/admin/ui";

export function ConfirmDelete({
  open,
  title,
  body,
  busy,
  confirmLabel = "Delete permanently",
  onClose,
  onConfirm,
}: {
  open: boolean;
  title: string;
  body: string;
  busy?: boolean;
  confirmLabel?: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="light" onClick={onClose}>
            Cancel
          </Button>
          <Button className="bg-[#dc2626] hover:bg-[#b91c1c]" disabled={busy} onClick={onConfirm}>
            <Trash2 size={15} /> {busy ? "Deleting…" : confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-[14px] leading-relaxed text-[#3f3f46]">{body}</p>
    </Sheet>
  );
}
