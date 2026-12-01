/** Hub entries for website verticals on /services/website-design-development.
 *  Separate SEO pages can later use `slug` under /services/websites/[slug]. */
export type WebsiteType = {
  slug: string;
  name: string;
  /** SEO-facing H2 / card title */
  title: string;
  /** Short pitch with intent keywords */
  pitch: string;
  /** CTA line */
  cta: string;
  /** Keyword chips shown on the card */
  keywords: string[];
  /** Optional image path — leave empty until assets are ready */
  image?: string;
};

export const websiteTypes: WebsiteType[] = [
  {
    slug: "saas",
    name: "SaaS",
    title: "SaaS Website Development",
    pitch: "Product-led sites with clear pricing, feature grids, docs entry points and demo CTAs built for software buyers.",
    cta: "Get your SaaS website",
    keywords: ["SaaS website", "Product landing", "Demo CTAs", "Feature pages"],
  },
  {
    slug: "education",
    name: "Education",
    title: "Education Website Development",
    pitch: "Course catalogues, admissions funnels, faculty profiles and enquiry forms for schools, institutes and edtech brands.",
    cta: "Get your education website",
    keywords: ["Education website", "EdTech", "Admissions", "Course pages"],
  },
  {
    slug: "travel",
    name: "Travel",
    title: "Travel Website Development",
    pitch: "Package showcases, destination pages and enquiry-first journeys for travel agencies, tour operators and visa consultants.",
    cta: "Get your travel website",
    keywords: ["Travel website", "Tour packages", "Visa", "Bookings enquiry"],
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    title: "E-commerce Website Development",
    pitch: "Storefronts with product discovery, carts and checkout flows tuned for Indian shoppers on mobile.",
    cta: "Get your e-commerce website",
    keywords: ["Ecommerce website", "Online store", "Product pages", "Mobile shop"],
  },
  {
    slug: "corporate",
    name: "Corporate",
    title: "Corporate Website Development",
    pitch: "Credible company sites with services, leadership, careers and lead capture for B2B and enterprise brands.",
    cta: "Get your corporate website",
    keywords: ["Corporate website", "Company site", "B2B", "Lead capture"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    title: "Healthcare Website Development",
    pitch: "Clinic and hospital sites with doctor profiles, appointments, specialties and trust-first mobile UX.",
    cta: "Get your healthcare website",
    keywords: ["Healthcare website", "Clinic", "Hospital", "Appointments"],
  },
  {
    slug: "real-estate",
    name: "Real estate",
    title: "Real Estate Website Development",
    pitch: "Project listings, amenity galleries and enquiry funnels for developers, brokers and property platforms.",
    cta: "Get your real estate website",
    keywords: ["Real estate website", "Property listings", "Projects", "Site visits"],
  },
  {
    slug: "restaurant",
    name: "Restaurant",
    title: "Restaurant & Hospitality Website Development",
    pitch: "Menu-led sites with location, reservations and brand storytelling for restaurants, cafes and hotels.",
    cta: "Get your restaurant website",
    keywords: ["Restaurant website", "Hotel website", "Menus", "Reservations"],
  },
  {
    slug: "fintech",
    name: "FinTech",
    title: "FinTech Website Development",
    pitch: "Trust-heavy product and compliance-aware pages for payments, lending and financial services brands.",
    cta: "Get your FinTech website",
    keywords: ["FinTech website", "Payments", "Finance brand", "Trust UX"],
  },
  {
    slug: "portfolio",
    name: "Portfolio",
    title: "Portfolio Website Development",
    pitch: "Case-study driven sites for agencies, freelancers and studios that need to look sharp and convert enquiries.",
    cta: "Get your portfolio website",
    keywords: ["Portfolio website", "Agency site", "Case studies", "Creative"],
  },
  {
    slug: "startup",
    name: "Startup",
    title: "Startup Website Development",
    pitch: "Launch-ready marketing sites with waitlists, pitch clarity and investor-ready brand presence.",
    cta: "Get your startup website",
    keywords: ["Startup website", "MVP site", "Waitlist", "Launch page"],
  },
  {
    slug: "ngo",
    name: "NGO",
    title: "NGO & Non-Profit Website Development",
    pitch: "Cause-led sites with programs, impact stories and donation or volunteer CTAs for NGOs and foundations.",
    cta: "Get your NGO website",
    keywords: ["NGO website", "Non-profit", "Donations", "Impact"],
  },
  {
    slug: "landing-page",
    name: "Landing page",
    title: "Landing Page Development",
    pitch: "High-converting single pages for campaigns, ads and product launches with focused messaging and forms.",
    cta: "Get your landing page",
    keywords: ["Landing page", "Campaign page", "Ads landing", "Conversion"],
  },
  {
    slug: "service-business",
    name: "Service business",
    title: "Service Business Website Development",
    pitch: "Local and pan-India service sites for consultants, agencies and trades that need clear offers and enquiries.",
    cta: "Get your service website",
    keywords: ["Service website", "Local business", "Consultants", "Enquiries"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    title: "Manufacturing Website Development",
    pitch: "Industrial and B2B manufacturer sites with product catalogues, specs and distributor enquiry flows.",
    cta: "Get your manufacturing website",
    keywords: ["Manufacturing website", "Industrial", "Catalogue", "B2B RFQ"],
  },
  {
    slug: "logistics",
    name: "Logistics",
    title: "Logistics Website Development",
    pitch: "Freight and logistics brand sites with service lanes, tracking entry points and quote requests.",
    cta: "Get your logistics website",
    keywords: ["Logistics website", "Freight", "Shipping", "Quotes"],
  },
];
