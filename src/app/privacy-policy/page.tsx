import type { Metadata } from "next";
import SeoPageShell from "@/components/seo/SeoPageShell";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Rise With Tech",
  description:
    "How Rise With Tech Web Services OPC Pvt Ltd collects, uses and protects the information you share with us through our website, forms and ads.",
  path: "/privacy-policy",
});

const sections: { title: string; body: string[] }[] = [
  {
    title: "Who we are",
    body: [
      "This website and our services are operated by Rise With Tech Web Services OPC Pvt Ltd (\"Rise With Tech\", \"we\", \"us\"), New Delhi, India. For any privacy question, write to sale@risewithtech.com or call +91 70428 38377.",
    ],
  },
  {
    title: "Information we collect",
    body: [
      "When you fill a form on our website, message us on WhatsApp, or submit a lead form on Facebook or Instagram, we collect the details you choose to share: your name, phone number, email address, business or clinic name, city, speciality, website status, project timeline, budget range and any message you write.",
      "When you browse our website, we and our analytics providers may collect basic technical data such as pages visited, device, browser and approximate location, using cookies or similar tools.",
    ],
  },
  {
    title: "How we use your information",
    body: [
      "To contact you about your enquiry, prepare a demo or quote, and deliver the services you request.",
      "To send you updates or offers about our services. You can opt out at any time using the unsubscribe link in our emails or by telling us on WhatsApp.",
      "To improve our website, ads and services, and to keep our records and meet legal obligations.",
    ],
  },
  {
    title: "Sharing your information",
    body: [
      "We do not sell your personal information. We share it only with service providers that help us run our business, such as website hosting, email delivery, customer management and messaging tools, and only as needed to provide our services. We may also disclose information if required by law.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep your information for as long as needed for the purposes above, or as required by law. You can ask us to delete it at any time.",
    ],
  },
  {
    title: "Your choices and rights",
    body: [
      "You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent to being contacted, by writing to sale@risewithtech.com. We will respond within a reasonable time.",
    ],
  },
  {
    title: "Security",
    body: [
      "We use reasonable technical and organisational measures to protect your information. No method of transmission or storage is completely secure, but we work to keep your data safe.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be on this page, with its effective date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SeoPageShell>
      <section style={{ maxWidth: 820, margin: "0 auto", padding: "140px 24px 80px" }}>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.05, letterSpacing: "-0.04em", fontWeight: 600 }}>
          Privacy Policy
        </h1>
        <p style={{ marginTop: 16, color: "#52525b", fontSize: 15 }}>Effective date: 22 December 2026</p>
        {sections.map((s) => (
          <div key={s.title} style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>{s.title}</h2>
            {s.body.map((p, i) => (
              <p key={i} style={{ marginTop: 12, color: "#3f3f46", fontSize: 16, lineHeight: 1.7 }}>
                {p}
              </p>
            ))}
          </div>
        ))}
      </section>
    </SeoPageShell>
  );
}
