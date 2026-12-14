import { Document, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { formatInr, formatIst } from "@/lib/format";

const styles = StyleSheet.create({
  page: { padding: 36, fontSize: 11, color: "#0a0a0a", fontFamily: "Helvetica" },
  brand: { fontSize: 16, marginBottom: 4, color: "#ff5a3c" },
  h1: { fontSize: 18, marginBottom: 12 },
  muted: { color: "#6b6b6b", marginBottom: 8 },
  row: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: "#eee", paddingVertical: 6 },
  cell: { flex: 1 },
  right: { width: 80, textAlign: "right" },
  total: { marginTop: 12, fontSize: 13 },
});

type Line = { description: string; qty: number; rate: number };

function Doc({
  kind,
  number,
  title,
  party,
  items,
  discount,
  total,
  notes,
  dateLabel,
}: {
  kind: string;
  number: string;
  title: string;
  party: string;
  items: Line[];
  discount: number;
  total: number;
  notes?: string;
  dateLabel?: string;
}) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.brand}>Rise With Tech</Text>
        <Text style={styles.muted}>New Delhi, India · sale@risewithtech.com</Text>
        <Text style={styles.h1}>
          {kind} {number}
        </Text>
        <Text>{title}</Text>
        <Text style={styles.muted}>
          {party}
          {dateLabel ? ` · ${dateLabel}` : ""}
        </Text>
        <View style={styles.row}>
          <Text style={styles.cell}>Description</Text>
          <Text style={styles.right}>Qty</Text>
          <Text style={styles.right}>Rate</Text>
          <Text style={styles.right}>Amount</Text>
        </View>
        {items.map((item, i) => (
          <View key={i} style={styles.row}>
            <Text style={styles.cell}>{item.description}</Text>
            <Text style={styles.right}>{item.qty}</Text>
            <Text style={styles.right}>{formatInr(item.rate)}</Text>
            <Text style={styles.right}>{formatInr(item.qty * item.rate)}</Text>
          </View>
        ))}
        {discount ? <Text style={styles.total}>Discount: {formatInr(discount)}</Text> : null}
        <Text style={styles.total}>Total: {formatInr(total)}</Text>
        {notes ? <Text style={{ marginTop: 16 }}>{notes}</Text> : null}
      </Page>
    </Document>
  );
}

export async function proposalPdf(input: {
  number: string;
  title: string;
  party: string;
  items: Line[];
  discount: number;
  total: number;
  notes?: string;
  validUntil?: Date;
}) {
  return renderToBuffer(
    <Doc
      kind="Proposal"
      number={input.number}
      title={input.title}
      party={input.party}
      items={input.items}
      discount={input.discount}
      total={input.total}
      notes={input.notes}
      dateLabel={input.validUntil ? `Valid until ${formatIst(input.validUntil, false)}` : undefined}
    />,
  );
}

export async function invoicePdf(input: {
  number: string;
  title: string;
  party: string;
  items: Line[];
  discount: number;
  total: number;
  notes?: string;
  dueDate?: Date;
}) {
  return renderToBuffer(
    <Doc
      kind="Invoice"
      number={input.number}
      title={input.title}
      party={input.party}
      items={input.items}
      discount={input.discount}
      total={input.total}
      notes={input.notes}
      dateLabel={input.dueDate ? `Due ${formatIst(input.dueDate, false)}` : undefined}
    />,
  );
}
