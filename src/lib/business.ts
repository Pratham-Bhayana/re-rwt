/** Rise With Tech company details used on quotations, invoices and receipts. */
export const BUSINESS = {
  legalName: "Rise With Tech – Web Services (OPC) Private Limited",
  shortName: "Rise With Tech",
  cin: "U62012DL2025OPC454472",
  gstin: process.env.RWT_GSTIN || "",
  address: "A1/102 Birla Farms, Chattarpur Extension, New Delhi – 110074",
  phone: "+91 70428 38377",
  email: "sale@risewithtech.com",
  website: "risewithtech.com",
  gstNote: "GST not applicable as of now. All prices are exclusive of taxes.",
  bank: {
    accountName: process.env.RWT_BANK_ACCOUNT_NAME || "",
    accountNumber: process.env.RWT_BANK_ACCOUNT_NUMBER || "",
    ifsc: process.env.RWT_BANK_IFSC || "",
    bankName: process.env.RWT_BANK_NAME || "",
    upi: process.env.RWT_UPI_ID || "",
  },
} as const;

export const DEFAULT_ADVANCE_PERCENT = 60;

export const DEFAULT_SCOPE: { title: string; points: string[] }[] = [
  {
    title: "Custom Website Design & Development",
    points: [
      "Modern, responsive and user-friendly website tailored to your business.",
      "Includes UI/UX design, coding, testing and deployment.",
    ],
  },
  {
    title: "Domain Registration & Hosting Setup",
    points: [
      "Assistance in securing and registering the required domain name.",
      "Hosting setup and basic configuration to ensure smooth operation.",
    ],
  },
  {
    title: "Website Maintenance (if purchased)",
    points: [
      "Regular updates, security monitoring and backups.",
      "Bug fixes and minor content adjustments.",
      "Maintenance services are provided only to clients who purchase a maintenance package.",
    ],
  },
  {
    title: "Content Creation & Integration (if purchased)",
    points: ["Professional write-up as per the quantity quoted.", "SEO-friendly content for web pages to improve visibility."],
  },
  {
    title: "Basic SEO Enhancements",
    points: ["Keyword placement in content.", "On-page optimisation for better search engine ranking."],
  },
  {
    title: "Support & Consultation",
    points: ["Ongoing support during the development phase.", "Consultation for website improvements and digital strategy."],
  },
];

export function defaultTerms(advance = DEFAULT_ADVANCE_PERCENT) {
  return [
    "Any change to the agreed deliverables requested by the client may carry additional cost.",
    `${advance}% advance payment is required to initiate the project.`,
    "The remaining balance is payable on completion, before the website is delivered.",
    "Any requirement not mentioned in this quotation will be charged separately.",
    "Annual renewal charges apply as per the details provided in this quotation.",
    "All prices are exclusive of taxes (GST not applicable as of now).",
    "The delivery date depends on timely provision of content, approvals and payments from the client. Delays from the client side may extend the project timeline.",
    "This quotation covers only the services listed. Any extra features, third-party integrations or requests outside the agreed scope will incur additional charges.",
    `Final deliverables will be handed over to the client after full payment. Until then, all designs, code and content remain the property of ${BUSINESS.legalName}.`,
  ].join("\n");
}

export const DEFAULT_INVOICE_NOTES = [
  "Please quote the invoice number when making the payment.",
  "Final deliverables are handed over after full payment is received.",
  "GST not applicable as of now.",
].join("\n");

const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
const two = (n: number) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ` ${ONES[n % 10]}` : ""));
const three = (n: number) => (n >= 100 ? `${ONES[Math.floor(n / 100)]} Hundred${n % 100 ? ` ${two(n % 100)}` : ""}` : two(n));

/** 23499 → "Rupees Twenty Three Thousand Four Hundred Ninety Nine Only" (Indian system). */
export function amountInWords(value: number) {
  let num = Math.round(Math.abs(Number(value) || 0));
  if (num === 0) return "Rupees Zero Only";
  const parts: string[] = [];
  const crore = Math.floor(num / 1e7);
  num %= 1e7;
  const lakh = Math.floor(num / 1e5);
  num %= 1e5;
  const thousand = Math.floor(num / 1e3);
  num %= 1e3;
  if (crore) parts.push(`${three(crore)} Crore`);
  if (lakh) parts.push(`${two(lakh)} Lakh`);
  if (thousand) parts.push(`${two(thousand)} Thousand`);
  if (num) parts.push(three(num));
  return `Rupees ${parts.join(" ")} Only`;
}
