import { pricingCategories } from "@/data/plans";
import { serviceSlugById } from "@/data/seo-services";
import type { IcoName } from "./Ico";

export const href = (id: string) =>
  serviceSlugById[id] ? `/services/${serviceSlugById[id]}` : "/services";

export const SERVICES: {
  id: string;
  title: string;
  line: string;
  icon: IcoName;
  tag: string;
}[] = [
  { id: "websites", title: "Websites", line: "Fast, mobile-first sites with a CMS your team runs itself.", icon: "web", tag: "Web · CMS" },
  { id: "software", title: "Custom software", line: "Platforms and internal tools shaped around how you work.", icon: "code", tag: "Web apps · APIs" },
  { id: "ai", title: "AI & automation", line: "Chatbots and workflows that take repetitive work off your team.", icon: "ai", tag: "Chat · Workflows" },
  { id: "mobile", title: "Mobile apps", line: "iOS and Android apps, from first MVP to scale.", icon: "app", tag: "iOS · Android" },
  { id: "erp", title: "ERP systems", line: "Operations, approvals, inventory and finance in one system.", icon: "erp", tag: "Modules · Reports" },
  { id: "cms", title: "Admin panels", line: "Dashboards and roles so non-technical teams stay in control.", icon: "layers", tag: "Roles · Dashboards" },
  { id: "fintech", title: "FinTech", line: "Payment flows, wallets and financial dashboards built for trust.", icon: "wallet", tag: "Payments · KYC" },
  { id: "branding", title: "Branding", line: "Identity systems that make a young business look established.", icon: "brand", tag: "Identity · UI kits" },
  { id: "marketing", title: "Growth marketing", line: "SEO, content and campaigns tied to leads, not likes.", icon: "megaphone", tag: "SEO · Ads" },
  { id: "support", title: "Hosting & care", line: "Monitoring, backups and updates after launch.", icon: "shield", tag: "Uptime · Updates" },
];

export const SECTORS: { name: string; icon: IcoName }[] = [
  { name: "FinTech", icon: "wallet" },
  { name: "EdTech", icon: "cap" },
  { name: "HealthTech", icon: "heart" },
  { name: "E-commerce", icon: "cart" },
  { name: "Retail", icon: "store" },
  { name: "SaaS", icon: "layers" },
  { name: "Logistics", icon: "truck" },
  { name: "Real estate", icon: "building" },
  { name: "Travel", icon: "plane" },
  { name: "HR tech", icon: "users" },
  { name: "Hospitality", icon: "hotel" },
  { name: "Manufacturing", icon: "erp" },
];

export const PLANS = pricingCategories[0].plans.slice(0, 3);

export const FAQS = [
  {
    q: "What services does Rise With Tech offer?",
    a: "Websites, custom software, ERP, CMS/admin panels, AI automation, FinTech platforms, mobile apps, branding, digital marketing, and hosting/maintenance — delivered by one Delhi-based team across India.",
  },
  {
    q: "How much do websites and apps cost in India?",
    a: "Starter websites begin at ₹25,000. Growth websites with CMS start at ₹75,000. App MVPs start at ₹2,50,000. Full package details are on our Plans pages.",
  },
  {
    q: "Can you integrate AI into our existing systems?",
    a: "Yes. We assess workflows and build chatbots and automations that connect to your website, CRM, or admin tools without disrupting day-to-day operations.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. Care plans start at ₹25,000/month for maintenance, updates, backups, and technical support so products stay fast and secure.",
  },
  {
    q: "How long does a typical project take?",
    a: "A marketing website often takes 4–6 weeks. Custom software or AI solutions commonly run 8–16 weeks. We share milestones before work begins.",
  },
  {
    q: "Do you only serve Delhi NCR?",
    a: "No. We are based in Delhi and deliver to businesses across India through remote collaboration and clear communication in IST.",
  },
];

export const iconFor = (id: string): IcoName => SERVICES.find((s) => s.id === id)?.icon ?? "web";
