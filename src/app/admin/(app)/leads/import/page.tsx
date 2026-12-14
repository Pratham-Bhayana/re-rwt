"use client";

import { useState } from "react";
import { adminFetch } from "@/components/admin/api";
import { Button, Card, Select } from "@/components/admin/ui";

const FIELDS = ["name", "phone", "email", "company", "services", "budget", "timeline", "details"] as const;

function parseCsv(text: string) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  const headers = lines[0]?.split(",").map((h) => h.trim().replace(/^"|"$/g, "")) || [];
  const rows = lines.slice(1).map((line) => {
    const cols = line.split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
    const row: Record<string, string> = {};
    headers.forEach((h, i) => {
      row[h] = cols[i] || "";
    });
    return row;
  });
  return { headers, rows };
}

export default function ImportLeadsPage() {
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");

  return (
    <Card className="max-w-2xl">
      <h1 className="text-[22px] font-semibold tracking-[-0.04em]">Import leads</h1>
      <input
        className="mt-4 block text-[13px]"
        type="file"
        accept=".csv,text/csv"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const parsed = parseCsv(await file.text());
          setHeaders(parsed.headers);
          setRows(parsed.rows);
          const next: Record<string, string> = {};
          FIELDS.forEach((field) => {
            next[field] = parsed.headers.find((h) => h.toLowerCase() === field) || parsed.headers[0] || "";
          });
          setMapping(next);
        }}
      />
      {headers.length ? (
        <div className="mt-4 space-y-2">
          {FIELDS.map((field) => (
            <label key={field} className="flex items-center justify-between gap-3 text-[13px]">
              {field}
              <Select value={mapping[field] || ""} onChange={(e) => setMapping({ ...mapping, [field]: e.target.value })}>
                {headers.map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </Select>
            </label>
          ))}
          <Button
            onClick={async () => {
              const json = await adminFetch<{ created: number; duplicates: number }>("/api/admin/leads/import", {
                method: "POST",
                body: JSON.stringify({ rows, mapping }),
              });
              setMsg(`Imported ${json.created}. Skipped ${json.duplicates} duplicates.`);
            }}
          >
            Import {rows.length} rows
          </Button>
        </div>
      ) : null}
      {msg ? <p className="mt-3 text-[13px]">{msg}</p> : null}
    </Card>
  );
}
