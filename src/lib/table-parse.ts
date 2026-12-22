/**
 * Small CSV / TSV parser that works in the browser and on the server.
 * Handles quoted cells, escaped quotes, CRLF, a BOM, and tab-separated
 * Meta "Download leads" exports.
 */

export type TableRow = Record<string, string>;

export function decodeFileBuffer(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  // Meta Leads Center exports are UTF-16 LE with a BOM.
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder("utf-16le").decode(bytes.subarray(2));
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder("utf-16be").decode(bytes.subarray(2));
  return new TextDecoder("utf-8").decode(bytes);
}

function detectDelimiter(firstLine: string) {
  const tabs = (firstLine.match(/\t/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  const semis = (firstLine.match(/;/g) || []).length;
  if (tabs >= commas && tabs >= semis && tabs > 0) return "\t";
  if (semis > commas) return ";";
  return ",";
}

export function parseTable(input: string): { headers: string[]; rows: TableRow[] } {
  const text = input.replace(/^\uFEFF/, "");
  const firstLine = text.split(/\r?\n/, 1)[0] || "";
  const delim = detectDelimiter(firstLine);
  const records: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }
    if (ch === '"' && cell === "") {
      quoted = true;
    } else if (ch === delim) {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i += 1;
      row.push(cell);
      cell = "";
      if (row.some((c) => c.trim() !== "")) records.push(row);
      row = [];
    } else {
      cell += ch;
    }
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== "")) records.push(row);

  const headers = (records.shift() || []).map((h) => h.trim());
  const rows = records.map((cols) => {
    const out: TableRow = {};
    headers.forEach((h, idx) => {
      if (h) out[h] = (cols[idx] ?? "").trim();
    });
    return out;
  });
  return { headers, rows };
}

/** True when the headers look like a Meta lead-ads sheet or export. */
export function looksLikeMetaLeads(headers: string[]) {
  const keys = headers.map((h) => h.toLowerCase().replace(/\s+/g, "_"));
  const hits = ["campaign_name", "form_name", "form_id", "adset_name", "ad_name", "created_time", "is_organic", "platform"].filter((k) =>
    keys.includes(k),
  ).length;
  return hits >= 2;
}
