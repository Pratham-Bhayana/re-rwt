import fs from "fs";
import path from "path";
import type { ReactNode } from "react";
import { Document, Font, Image, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { BUSINESS, amountInWords } from "@/lib/business";
import { formatIst } from "@/lib/format";
import { siteUrl } from "@/lib/tokens";

/* ------------------------------------------------------------------ */
/* Rise With Tech branded documents: quotation, invoice, receipt.      */
/* Black logo, Plus Jakarta Sans, ink #0A0A0A + coral #FF6149.         */
/* ------------------------------------------------------------------ */

const INK = "#0A0A0A";
const ACCENT = "#FF6149";
const MUTED = "#6B6B6B";
const LINE = "#E5E5E5";
const SOFT = "#F7F7F7";

/** Uses files from /public when they exist on disk (local / Node), otherwise the live site URL (serverless). */
function asset(rel: string) {
  const local = path.join(process.cwd(), "public", rel);
  try {
    if (fs.existsSync(local)) return local;
  } catch {
    // fall through
  }
  return `${siteUrl()}/${rel}`;
}

let fontsReady = false;
function registerFonts() {
  if (fontsReady) return;
  Font.register({
    family: "Jakarta",
    fonts: [
      { src: asset("brand/fonts/PlusJakartaSans-Regular.ttf"), fontWeight: 400 },
      { src: asset("brand/fonts/PlusJakartaSans-Bold.ttf"), fontWeight: 700 },
      { src: asset("brand/fonts/PlusJakartaSans-ExtraBold.ttf"), fontWeight: 800 },
    ],
  });
  Font.registerHyphenationCallback((word) => [word]);
  fontsReady = true;
}

const inr = (n: number) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;

const s = StyleSheet.create({
  page: { paddingTop: 96, paddingBottom: 64, paddingHorizontal: 40, fontFamily: "Jakarta", fontSize: 9.5, color: INK },
  header: { position: "absolute", top: 30, left: 40, right: 40, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", borderBottomWidth: 1.5, borderBottomColor: INK, paddingBottom: 8 },
  logo: { width: 96, height: 25.7 },
  headerText: { fontSize: 7.5, color: MUTED },
  headerStrong: { fontSize: 7.5, fontWeight: 700, color: INK },
  footer: { position: "absolute", bottom: 26, left: 40, right: 40, borderTopWidth: 0.75, borderTopColor: LINE, paddingTop: 6 },
  pageNo: { position: "absolute", bottom: 37, left: 40, right: 40, textAlign: "right", fontSize: 7, color: MUTED },
  footerStrong: { fontSize: 7, fontWeight: 700 },
  footerMuted: { fontSize: 7, color: MUTED },
  watermark: { position: "absolute", top: 325, left: 210, width: 175, height: 193, opacity: 1 },
  eyebrow: { fontSize: 7.5, fontWeight: 700, color: ACCENT, letterSpacing: 1.4, textTransform: "uppercase", marginBottom: 2 },
  title: { fontSize: 22, fontWeight: 800, letterSpacing: -0.5, marginBottom: 12, lineHeight: 1.15 },
  metaRow: { flexDirection: "row", borderTopWidth: 0.75, borderBottomWidth: 0.75, borderColor: LINE, paddingVertical: 7, marginBottom: 14 },
  metaCell: { flex: 1 },
  label: { fontSize: 6.8, fontWeight: 700, color: MUTED, letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 },
  metaValue: { fontSize: 9.5, fontWeight: 700 },
  parties: { flexDirection: "row", gap: 12, marginBottom: 14 },
  party: { flex: 1, backgroundColor: SOFT, borderRadius: 6, padding: 11 },
  partyName: { fontSize: 10.5, fontWeight: 700, marginBottom: 2, lineHeight: 1.45 },
  partyLine: { fontSize: 8.5, color: "#3A3A3A", lineHeight: 1.45 },
  body: { fontSize: 9.5, color: "#2A2A2A", marginBottom: 8, lineHeight: 1.45 },
  section: { flexDirection: "row", alignItems: "baseline", borderBottomWidth: 0.75, borderBottomColor: LINE, paddingBottom: 4, marginTop: 14, marginBottom: 8 },
  sectionNum: { fontSize: 8, fontWeight: 800, color: ACCENT, marginRight: 8 },
  sectionTitle: { fontSize: 12, fontWeight: 800 },
  thRow: { flexDirection: "row", backgroundColor: INK, paddingVertical: 6, paddingHorizontal: 8 },
  th: { fontSize: 6.8, fontWeight: 700, color: "#FFFFFF", letterSpacing: 1, textTransform: "uppercase" },
  tr: { flexDirection: "row", paddingVertical: 7, paddingHorizontal: 8, borderBottomWidth: 0.75, borderBottomColor: LINE },
  cNo: { width: 24 },
  cDesc: { flex: 1, paddingRight: 8 },
  cQty: { width: 40, textAlign: "center" },
  cRate: { width: 72, textAlign: "right" },
  cAmt: { width: 78, textAlign: "right" },
  itemName: { fontSize: 9.5, fontWeight: 700, lineHeight: 1.45 },
  itemDetails: { fontSize: 8, color: MUTED, marginTop: 1, lineHeight: 1.45 },
  totals: { alignSelf: "flex-end", width: 250, marginTop: 10 },
  tRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 5, paddingHorizontal: 8, borderBottomWidth: 0.75, borderBottomColor: LINE },
  tStrong: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 7, paddingHorizontal: 8, backgroundColor: INK },
  tAccent: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 7, paddingHorizontal: 8, backgroundColor: ACCENT },
  tLabel: { fontSize: 8.8, color: MUTED },
  tValue: { fontSize: 9, fontWeight: 700 },
  tBigLabel: { fontSize: 9.5, fontWeight: 700, color: "#FFFFFF" },
  tBigValue: { fontSize: 11, fontWeight: 800, color: "#FFFFFF" },
  words: { fontSize: 7.8, color: MUTED, textAlign: "right", marginTop: 5 },
  kvRow: { flexDirection: "row", borderBottomWidth: 0.75, borderBottomColor: LINE, paddingVertical: 5 },
  kvKey: { width: 130 },
  kvVal: { flex: 1, fontSize: 9, fontWeight: 700, lineHeight: 1.45 },
  scopeTitle: { flexDirection: "row", marginTop: 6, marginBottom: 2 },
  scopeNum: { fontSize: 8, fontWeight: 800, color: ACCENT, width: 18, marginTop: 1.5 },
  scopeName: { fontSize: 9.5, fontWeight: 700, lineHeight: 1.45 },
  bullet: { flexDirection: "row", paddingLeft: 18, marginBottom: 1.5 },
  dot: { width: 10, color: ACCENT, fontSize: 9 },
  bulletText: { flex: 1, fontSize: 8.8, color: "#2A2A2A", lineHeight: 1.45 },
  term: { flexDirection: "row", marginBottom: 3 },
  termNum: { width: 18, fontSize: 8.5, fontWeight: 700, color: ACCENT },
  sigs: { flexDirection: "row", gap: 30, marginTop: 16 },
  sig: { flex: 1 },
  sigLine: { borderBottomWidth: 1, borderBottomColor: INK, height: 34, marginBottom: 4 },
  small: { fontSize: 7.8, color: MUTED, lineHeight: 1.45 },
  amountBox: { backgroundColor: INK, borderRadius: 6, paddingVertical: 13, paddingHorizontal: 18, marginBottom: 6 },
  amountLabel: { fontSize: 6.8, fontWeight: 700, color: "#BBBBBB", letterSpacing: 1, textTransform: "uppercase", lineHeight: 1.3 },
  amount: { fontSize: 28, fontWeight: 800, color: "#FFFFFF", marginTop: 4, lineHeight: 1.15 },
  amountWords: { fontSize: 8.5, color: "#DDDDDD", marginTop: 4, lineHeight: 1.3 },
});

export type Party = { title: string; name: string; lines: string[] };
export type DocLine = { description: string; details?: string; qty: number; rate: number; amountText?: string };

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <Page size="A4" style={s.page}>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <Image fixed style={s.watermark} src={asset("brand/rwt-watermark.png")} />
      <View fixed style={s.header}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image style={s.logo} src={asset("brand/rwt-logo-dark.png")} />
        <Text>
          <Text style={s.headerStrong}>{BUSINESS.website}</Text>
          <Text style={s.headerText}>{`   ·   ${BUSINESS.phone}   ·   ${BUSINESS.email}`}</Text>
        </Text>
      </View>
      {children}
      <View fixed style={s.footer}>
        <Text style={s.footerStrong}>{BUSINESS.legalName}</Text>
        <Text style={s.footerMuted}>{`${BUSINESS.address}   ·   CIN ${BUSINESS.cin}${BUSINESS.gstin ? `   ·   GSTIN ${BUSINESS.gstin}` : ""}`}</Text>
      </View>
      <Text fixed style={s.pageNo} render={({ pageNumber, totalPages }) => `${label} · Page ${pageNumber} of ${totalPages}`} />
    </Page>
  );
}

function TitleBlock({ eyebrow, title, meta }: { eyebrow: string; title: string; meta: [string, string][] }) {
  return (
    <View>
      <Text style={s.eyebrow}>{eyebrow}</Text>
      <Text style={s.title}>{title}</Text>
      <View style={s.metaRow}>
        {meta.map(([k, v]) => (
          <View key={k} style={s.metaCell}>
            <Text style={s.label}>{k}</Text>
            <Text style={s.metaValue}>{v || "—"}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function Parties({ client }: { client: Party }) {
  const from: Party = {
    title: "From",
    name: BUSINESS.legalName,
    lines: [BUSINESS.address, `${BUSINESS.phone}  ·  ${BUSINESS.email}`, `CIN ${BUSINESS.cin}`, ...(BUSINESS.gstin ? [`GSTIN ${BUSINESS.gstin}`] : [])],
  };
  return (
    <View style={s.parties}>
      {[client, from].map((p) => (
        <View key={p.title} style={s.party}>
          <Text style={s.label}>{p.title}</Text>
          <Text style={s.partyName}>{p.name}</Text>
          {p.lines.filter(Boolean).map((l, i) => (
            <Text key={i} style={s.partyLine}>
              {l}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

function Section({ n, title }: { n: number; title: string }) {
  return (
    <View style={s.section} minPresenceAhead={60} wrap={false}>
      <Text style={s.sectionNum}>{String(n).padStart(2, "0")}</Text>
      <Text style={s.sectionTitle}>{title}</Text>
    </View>
  );
}

function Items({ items }: { items: DocLine[] }) {
  return (
    <View>
      <View style={s.thRow} fixed>
        <Text style={[s.th, s.cNo]}>#</Text>
        <Text style={[s.th, s.cDesc]}>Service</Text>
        <Text style={[s.th, s.cQty]}>Qty</Text>
        <Text style={[s.th, s.cRate]}>Rate</Text>
        <Text style={[s.th, s.cAmt]}>Amount</Text>
      </View>
      {items.map((it, i) => {
        const amount = (it.qty || 0) * (it.rate || 0);
        return (
          <View key={i} style={s.tr} wrap={false}>
            <Text style={[s.cNo, { fontWeight: 700, color: MUTED, fontSize: 8.5 }]}>{String(i + 1).padStart(2, "0")}</Text>
            <View style={s.cDesc}>
              <Text style={s.itemName}>{it.description}</Text>
              {it.details ? <Text style={s.itemDetails}>{it.details}</Text> : null}
            </View>
            <Text style={s.cQty}>{it.qty}</Text>
            <Text style={s.cRate}>{it.rate ? inr(it.rate) : it.amountText || "Included"}</Text>
            <Text style={[s.cAmt, { fontWeight: 700 }]}>{amount ? inr(amount) : it.amountText || "Included"}</Text>
          </View>
        );
      })}
    </View>
  );
}

function Totals({ rows }: { rows: { label: string; value: string; tone?: "ink" | "accent" }[] }) {
  return (
    <View style={s.totals} wrap={false}>
      {rows.map((r) =>
        r.tone ? (
          <View key={r.label} style={r.tone === "ink" ? s.tStrong : s.tAccent}>
            <Text style={s.tBigLabel}>{r.label}</Text>
            <Text style={s.tBigValue}>{r.value}</Text>
          </View>
        ) : (
          <View key={r.label} style={s.tRow}>
            <Text style={s.tLabel}>{r.label}</Text>
            <Text style={s.tValue}>{r.value}</Text>
          </View>
        ),
      )}
    </View>
  );
}

function KV({ rows }: { rows: [string, string][] }) {
  return (
    <View>
      {rows
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <View key={k} style={s.kvRow} wrap={false}>
            <Text style={[s.label, s.kvKey, { marginBottom: 0, marginTop: 1.5 }]}>{k}</Text>
            <Text style={s.kvVal}>{v}</Text>
          </View>
        ))}
    </View>
  );
}

function Numbered({ items }: { items: string[] }) {
  return (
    <View>
      {items.map((t, i) => (
        <View key={i} style={s.term} wrap={false}>
          <Text style={s.termNum}>{i + 1}.</Text>
          <Text style={s.bulletText}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

function Signatures({ clientBox }: { clientBox: boolean }) {
  return (
    <View style={s.sigs} wrap={false}>
      <View style={s.sig}>
        <Text style={s.label}>{`For ${BUSINESS.shortName}`}</Text>
        <View style={s.sigLine} />
        <Text style={s.small}>Authorised Signatory</Text>
        <Text style={s.small}>{BUSINESS.legalName}</Text>
      </View>
      <View style={s.sig}>
        {clientBox ? (
          <>
            <Text style={s.label}>Accepted by client</Text>
            <View style={s.sigLine} />
            <Text style={s.small}>Name, signature & date</Text>
          </>
        ) : null}
      </View>
    </View>
  );
}

/* ----------------------------- Quotation ----------------------------- */

export type QuotationData = {
  number: string;
  date: Date;
  validUntil?: Date | null;
  title: string;
  client: Party;
  greetingName: string;
  intro?: string;
  items: DocLine[];
  discount: number;
  total: number;
  advancePercent: number;
  delivery?: string;
  renewal?: string;
  scope: { title: string; points: string[] }[];
  terms: string[];
  notes?: string;
};

export async function quotationPdf(d: QuotationData) {
  registerFonts();
  const subtotal = d.items.reduce((a, it) => a + (it.qty || 0) * (it.rate || 0), 0);
  const advance = Math.round((d.total * d.advancePercent) / 100);
  return renderToBuffer(
    <Document title={`Quotation ${d.number}`} author={BUSINESS.legalName}>
      <Frame label="Quotation">
        <TitleBlock
          eyebrow="Quotation"
          title={d.title || "Website proposal"}
          meta={[
            ["Quotation no.", d.number],
            ["Date", formatIst(d.date, false)],
            ["Valid until", d.validUntil ? formatIst(d.validUntil, false) : "15 days"],
          ]}
        />
        <Parties client={d.client} />
        <Text style={[s.body, { fontWeight: 700 }]}>{`Dear ${d.greetingName},`}</Text>
        <Text style={s.body}>
          {d.intro ||
            `Thank you for considering ${BUSINESS.legalName} for your website and digital services. We are pleased to submit our quotation for your requirements, as discussed.`}
        </Text>
        <Section n={1} title="Proposed services & pricing" />
        <Items items={d.items} />
        <Totals
          rows={[
            { label: "Subtotal", value: inr(subtotal) },
            ...(d.discount ? [{ label: "Discount", value: `– ${inr(d.discount)}` }] : []),
            { label: "Total (one-time)", value: inr(d.total), tone: "ink" as const },
            { label: `Advance to start (${d.advancePercent}%)`, value: inr(advance) },
            { label: `Balance before delivery (${100 - d.advancePercent}%)`, value: inr(d.total - advance) },
          ]}
        />
        <Text style={s.words}>{amountInWords(d.total)}</Text>
        <Section n={2} title="Key details" />
        <KV
          rows={[
            ["Delivery", d.delivery || ""],
            ["Annual renewal", d.renewal || ""],
            ["Payment terms", `${d.advancePercent}% advance to start, ${100 - d.advancePercent}% on completion before delivery`],
            ["Taxes", BUSINESS.gstNote],
          ]}
        />
        <Section n={3} title="Services we will provide" />
        {d.scope.map((sc, i) => (
          <View key={i} wrap={false}>
            <View style={s.scopeTitle}>
              <Text style={s.scopeNum}>{String(i + 1).padStart(2, "0")}</Text>
              <Text style={s.scopeName}>{sc.title}</Text>
            </View>
            {sc.points.map((p, j) => (
              <View key={j} style={s.bullet}>
                <Text style={s.dot}>•</Text>
                <Text style={s.bulletText}>{p}</Text>
              </View>
            ))}
          </View>
        ))}
        <Section n={4} title="Terms & conditions" />
        <Numbered items={d.terms} />
        {d.notes ? <Text style={[s.body, { color: MUTED, marginTop: 6 }]}>{d.notes}</Text> : null}
        <Section n={5} title="Acceptance" />
        <Text style={s.body}>To confirm, sign below and share a copy with us along with the advance payment.</Text>
        <Signatures clientBox />
      </Frame>
    </Document>,
  );
}

/* ------------------------------ Invoice ------------------------------ */

export type InvoiceData = {
  number: string;
  date: Date;
  dueDate?: Date | null;
  quotationRef?: string;
  client: Party;
  items: DocLine[];
  discount: number;
  total: number;
  paid: number;
  notes: string[];
};

export async function invoicePdf(d: InvoiceData) {
  registerFonts();
  const subtotal = d.items.reduce((a, it) => a + (it.qty || 0) * (it.rate || 0), 0);
  const due = Math.max(0, d.total - d.paid);
  const bank = BUSINESS.bank;
  return renderToBuffer(
    <Document title={`Invoice ${d.number}`} author={BUSINESS.legalName}>
      <Frame label="Invoice">
        <TitleBlock
          eyebrow="Invoice"
          title="Invoice"
          meta={[
            ["Invoice no.", d.number],
            ["Date", formatIst(d.date, false)],
            ["Due date", d.dueDate ? formatIst(d.dueDate, false) : "On receipt"],
            ...(d.quotationRef ? ([["Quotation ref.", d.quotationRef]] as [string, string][]) : []),
          ]}
        />
        <Parties client={{ ...d.client, title: "Billed to" }} />
        <Section n={1} title="Details" />
        <Items items={d.items} />
        <Totals
          rows={[
            { label: "Subtotal", value: inr(subtotal) },
            ...(d.discount ? [{ label: "Discount", value: `– ${inr(d.discount)}` }] : []),
            { label: "Total", value: inr(d.total), tone: "ink" as const },
            ...(d.paid ? [{ label: "Paid till date", value: `– ${inr(d.paid)}` }] : []),
            { label: due ? "Balance due" : "Paid in full", value: inr(due), tone: "accent" as const },
          ]}
        />
        <Text style={s.words}>{`Amount due: ${amountInWords(due)}`}</Text>
        <Section n={2} title="Payment details" />
        <KV
          rows={[
            ["Account name", bank.accountName || BUSINESS.legalName],
            ["Account number", bank.accountNumber || "Shared on request"],
            ["IFSC", bank.ifsc],
            ["Bank", bank.bankName],
            ["UPI", bank.upi],
          ]}
        />
        <Section n={3} title="Notes" />
        <Numbered items={d.notes} />
        <Signatures clientBox={false} />
      </Frame>
    </Document>,
  );
}

/* ------------------------------ Receipt ------------------------------ */

export type ReceiptData = {
  number: string;
  date: Date;
  against: string;
  client: Party;
  amount: number;
  method: string;
  reference?: string;
  purpose?: string;
  projectTotal: number;
  paidBefore: number;
  note?: string;
};

export async function receiptPdf(d: ReceiptData) {
  registerFonts();
  const balance = Math.max(0, d.projectTotal - d.paidBefore - d.amount);
  return renderToBuffer(
    <Document title={`Receipt ${d.number}`} author={BUSINESS.legalName}>
      <Frame label="Receipt">
        <TitleBlock
          eyebrow="Payment receipt"
          title="Payment Receipt"
          meta={[
            ["Receipt no.", d.number],
            ["Date", formatIst(d.date, false)],
            ["Against", d.against],
          ]}
        />
        <Parties client={{ ...d.client, title: "Received from" }} />
        <View style={s.amountBox} wrap={false}>
          <Text style={s.amountLabel}>Amount received</Text>
          <Text style={s.amount}>{inr(d.amount)}</Text>
          <Text style={s.amountWords}>{amountInWords(d.amount)}</Text>
        </View>
        <Section n={1} title="Payment details" />
        <KV
          rows={[
            ["Payment mode", d.method || "—"],
            ["Transaction ref.", d.reference || ""],
            ["Towards", d.purpose || ""],
            ["Invoice total", inr(d.projectTotal)],
            ["Paid earlier", d.paidBefore ? inr(d.paidBefore) : ""],
            ["Balance remaining", inr(balance)],
          ]}
        />
        <Text style={[s.body, { marginTop: 10 }]}>
          {d.note || `Thank you for your payment. This receipt confirms that ${BUSINESS.legalName} has received the amount stated above.`}
        </Text>
        <Signatures clientBox={false} />
      </Frame>
    </Document>,
  );
}
