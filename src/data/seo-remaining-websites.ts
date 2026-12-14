/** SEO landings for remaining website verticals under /services/websites/[slug] */

export type RemainingVertical = {
  slug: string;
  name: string;
  crumb: string;
  seo: {
    title: string;
    description: string;
    path: string;
    h1: string;
    lead: string;
  };
  badge: string;
  theme: {
    bg: string;
    ink: string;
    accent: string;
    muted: string;
    dark: string;
    chip: string;
    ring: string;
  };
  images: { hero: string; alt: string };
  stats: { value: string; label: string }[];
  copy: {
    nichesBadge: string;
    nichesH2: string;
    nichesLead: string;
    featuresBadge: string;
    featuresH2: string;
    featuresLead: string;
    processBadge: string;
    processH2: string;
    socialH2: string;
    faqH2: string;
    ctaH2: string;
    ctaLead: string;
    ctaButton: string;
  };
  niches: { name: string; keywords: string[]; pitch: string }[];
  features: { title: string; text: string }[];
  process: { title: string; text: string }[];
  testimonials: { name: string; role: string; quote: string }[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
};

const process = [
  {
    title: "Intent & keyword audit",
    text: "We map the searches your buyers type — industry terms, city modifiers and enquiry intent — then lock page scope.",
  },
  {
    title: "IA, wireframes & conversion paths",
    text: "Home, service or catalogue pages, proof and contact paths planned for mobile-first Indian visitors.",
  },
  {
    title: "Build, CMS & lead capture",
    text: "Fast frontend, editable CMS where needed, WhatsApp/call/form CTAs and analytics on every enquiry path.",
  },
  {
    title: "QA, launch & handoff",
    text: "Device QA, Core Web Vitals, Search Console-ready sitemap, schema and a CMS path your team can run.",
  },
];

function theme(
  accent: string,
  dark: string,
  bg: string,
  muted: string,
): RemainingVertical["theme"] {
  return {
    bg,
    ink: "#0a0a0c",
    accent,
    muted,
    dark,
    chip: `${accent}14`,
    ring: `${accent}22`,
  };
}

export const remainingWebsitePages: RemainingVertical[] = [
  {
    slug: "corporate",
    name: "Corporate",
    crumb: "Corporate",
    seo: {
      title: "Corporate Website Development in India | Company Website | RWT",
      description:
        "Corporate website development for Indian companies. Credible company sites with services, leadership, careers, case studies and lead capture. Delhi-based, pan-India.",
      path: "/services/websites/corporate",
      h1: "Corporate website development that looks established on first visit.",
      lead: "We design and build corporate websites for Indian companies that sell to buyers, partners and talent. Services, leadership, case studies, careers and enquiry paths — structured so decision-makers trust you before the first call.",
    },
    badge: "Company · B2B · Leadership · Careers · Case studies",
    theme: theme("#1e3a5f", "#0f172a", "#f8fafc", "#475569"),
    images: { hero: "/website-types/verticals/corporate.png", alt: "Corporate office interior for company website" },
    stats: [
      { value: "₹75k+", label: "Growth corporate sites from" },
      { value: "4–8 wks", label: "Typical company-site window" },
      { value: "B2B", label: "Lead capture built in" },
    ],
    copy: {
      nichesBadge: "Corporate sites we build",
      nichesH2: "Company websites for manufacturers, professional firms, groups and B2B brands",
      nichesLead: "Corporate buyers check credibility in seconds. We structure proof, services and contact around how Indian decision-makers actually evaluate a vendor.",
      featuresBadge: "Built for trust and enquiries",
      featuresH2: "Services, proof and contact engineered for B2B buyers",
      featuresLead: "Clear offer pages, leadership, case studies and forms that reach sales — not a brochure that dies after the homepage.",
      processBadge: "How we launch corporate sites",
      processH2: "From company audit to live corporate website",
      socialH2: "What company owners say after launch",
      faqH2: "Corporate website development FAQs",
      ctaH2: "Get a corporate website buyers trust",
      ctaLead: "Company site, B2B group or professional firm — Delhi team, fixed quote, mobile-first build pan-India.",
      ctaButton: "Get your corporate website quote",
    },
    niches: [
      { name: "B2B company websites", keywords: ["Corporate website", "B2B website", "Company profile"], pitch: "Service architecture, proof and enquiry funnels for firms selling to other businesses." },
      { name: "Professional services", keywords: ["CA firm website", "Law firm website", "Consulting site"], pitch: "Practice-area pages, team credentials and consultation CTAs for CA, legal and consulting firms." },
      { name: "Group & holding companies", keywords: ["Group website", "Subsidiaries", "Investor pages"], pitch: "Group structure, subsidiary navigation and investor-facing credibility without clutter." },
      { name: "Industrial corporates", keywords: ["Industrial company site", "Plants", "Certifications"], pitch: "Plant, certification and product-range pages for manufacturers presenting as a corporate brand." },
      { name: "IT & services companies", keywords: ["IT company website", "Capabilities", "Case studies"], pitch: "Capability pages and case studies that help IT firms win RFPs and inbound leads." },
      { name: "Careers-led corporates", keywords: ["Careers page", "Employer brand", "Open roles"], pitch: "Careers hubs that help established companies attract talent, not only customers." },
    ],
    features: [
      { title: "Service pages that match how buyers search", text: "Each offer gets a dedicated page with outcomes, process, proof and a clear next step — mapped to corporate website and B2B service queries." },
      { title: "Leadership, case studies and certifications", text: "Trust blocks Indian buyers expect: team, clients, ISO or industry proof, and case summaries that sales can send as links." },
      { title: "Enquiry paths for desktop and mobile", text: "Forms, WhatsApp and call CTAs routed to the right team, with thank-you tracking so leads are not lost." },
      { title: "Corporate SEO and schema", text: "Clean URLs, Organization schema, internal links and speed budgets so the company site can rank beyond the brand name." },
    ],
    process,
    testimonials: [
      { name: "Director", role: "B2B services · Delhi NCR", quote: "The corporate website finally explains what we do in buyer language. Enquiries from the site are more specific than our old profile PDF." },
      { name: "Partner", role: "Professional firm", quote: "Practice pages and team credentials look established. Prospects open the site before meetings now." },
      { name: "Marketing head", role: "Multi-company group", quote: "Navigation across subsidiaries is clear. Fixed quote for corporate website development, delivered on the agreed calendar." },
      { name: "Founder", role: "Industrial brand", quote: "Certifications and plant proof sit where buyers look. The site feels like a company, not a template." },
    ],
    faqs: [
      { q: "How much does corporate website development cost in India?", a: "Growth corporate websites typically start from ₹75,000 depending on page count, case studies and CMS needs. Multi-subsidiary groups are scoped from your structure. We share a fixed quote before work begins." },
      { q: "Can you redesign an outdated company website?", a: "Yes. We audit what still ranks, keep useful URLs, rebuild the design and conversion paths, and launch with redirects so existing search equity is preserved." },
      { q: "Do you include a CMS so our team can edit pages?", a: "Yes, when you need it. Growth corporate sites usually include a CMS for services, case studies, careers and news." },
      { q: "Is SEO included in corporate website development?", a: "Yes. Titles, URL structure, schema, internal links and performance work are part of the build, aimed at queries like corporate website development and company website India." },
      { q: "Do you work with companies outside Delhi?", a: "Yes. We are Delhi-based and deliver pan-India. In-person reviews are available in Delhi NCR." },
    ],
    related: [
      { label: "Website design & development", href: "/services/website-design-development" },
      { label: "Manufacturing websites", href: "/services/websites/manufacturing" },
      { label: "Web development company in Delhi", href: "/web-development-company-in-delhi" },
    ],
  },
  {
    slug: "real-estate",
    name: "Real estate",
    crumb: "Real estate",
    seo: {
      title: "Real Estate Website Development in India | Property Listings | RWT",
      description:
        "Real estate website development for developers, brokers and property platforms in India. Project pages, listings, amenity galleries and site-visit enquiry funnels. Delhi team.",
      path: "/services/websites/real-estate",
      h1: "Real estate website development that turns listings into site visits.",
      lead: "We design and build property websites for developers, brokers and project marketers — project pages, unit filters, location proof, galleries and WhatsApp enquiry flows — so buyers enquire before they call the next listing portal.",
    },
    badge: "Developers · Brokers · Projects · Listings · Site visits",
    theme: theme("#0f766e", "#134e4a", "#f4faf9", "#3f5c5a"),
    images: { hero: "/website-types/verticals/real-estate.png", alt: "Property and city view for real estate website" },
    stats: [
      { value: "₹85k+", label: "Growth property sites from" },
      { value: "4–9 wks", label: "Typical listing-site window" },
      { value: "WA", label: "Site-visit CTAs included" },
    ],
    copy: {
      nichesBadge: "Property sites we build",
      nichesH2: "Real estate websites for developers, brokers, rentals and project launches",
      nichesLead: "Buyers search by city, BHK, budget and possession. We structure listings and project pages around those filters, not a pretty brochure homepage.",
      featuresBadge: "Built to generate site visits",
      featuresH2: "Listings, project pages and enquiry paths for Indian property buyers",
      featuresLead: "BHK filters, floor plans, location maps, price cues and WhatsApp — wired for mobile shoppers comparing three projects at once.",
      processBadge: "How we launch property sites",
      processH2: "From inventory audit to live real estate website",
      socialH2: "What developers and brokers say after launch",
      faqH2: "Real estate website development FAQs",
      ctaH2: "Get a real estate website that books site visits",
      ctaLead: "Developer, broker or rental platform — Delhi team, fixed quote, mobile-first build pan-India.",
      ctaButton: "Get your real estate website quote",
    },
    niches: [
      { name: "Developer project websites", keywords: ["Real estate website", "Project launch", "Floor plans"], pitch: "Hero, amenities, floor plans, location and brochure CTAs for new residential and commercial launches." },
      { name: "Broker & channel partner sites", keywords: ["Property broker website", "Listings", "Lead capture"], pitch: "Listing catalogues and enquiry forms for brokers competing with portals on local search." },
      { name: "Rental & PG platforms", keywords: ["Rental website", "PG listings", "Filters"], pitch: "Availability, rent, furnishing and locality filters with fast enquiry on mobile." },
      { name: "Commercial property", keywords: ["Office space website", "Retail leasing", "Warehouses"], pitch: "Area, fit-out and lease-term pages for office, retail and warehouse inventory." },
      { name: "NRI / luxury projects", keywords: ["Luxury real estate", "NRI buyers", "Virtual tour"], pitch: "High-trust galleries, payment-plan cues and callback flows for premium and NRI audiences." },
      { name: "Multi-project developer hubs", keywords: ["Builder website", "Ongoing projects", "Possession"], pitch: "Project index, status filters and city pages for builders with more than one launch." },
    ],
    features: [
      { title: "Project and listing pages built to convert", text: "Gallery, configuration, price range, location, amenities and Book site visit / WhatsApp on every project — the fields buyers compare." },
      { title: "Filters Indian property buyers actually use", text: "City, locality, BHK, budget, possession and property type — so mobile visitors narrow inventory instead of bouncing." },
      { title: "Trust: RERA cues, maps and progress", text: "RERA numbers where you provide them, location maps, construction updates and FAQs that reduce back-and-forth on WhatsApp." },
      { title: "Real estate SEO from day one", text: "Project URLs, locality keywords, schema and speed so you can rank for project + city searches, not only portal listings." },
    ],
    process,
    testimonials: [
      { name: "Sales head", role: "Residential developer · NCR", quote: "Project pages finally have floor plans and WhatsApp in one place. Site-visit requests from the website are cleaner." },
      { name: "Broker", role: "Property consultant", quote: "Listings and locality pages feel built for buyers, not a generic template. Local search is now part of our pipeline." },
      { name: "Marketing lead", role: "Launch campaign", quote: "The project site held up for paid traffic. Enquiry forms and call CTAs worked on mid-range phones." },
      { name: "Director", role: "Commercial leasing", quote: "Area and fit-out pages shortened the first call. Fixed quote for real estate website development." },
    ],
    faqs: [
      { q: "How much does real estate website development cost in India?", a: "Growth property sites typically start from ₹85,000 depending on listing volume, project pages and CMS. Multi-project developer hubs are scoped from inventory. We share a fixed quote before work begins." },
      { q: "Can you build a website for a real estate developer?", a: "Yes. Developer sites get project hubs, amenity galleries, floor plans, location proof and site-visit CTAs structured for launch campaigns and organic search." },
      { q: "Do you build broker listing websites?", a: "Yes. Broker sites need listing filters, locality pages and fast WhatsApp enquiry so you are not fully dependent on property portals." },
      { q: "Can buyers enquire on WhatsApp from a listing?", a: "Yes. Click-to-chat with project or listing context is standard, plus forms and call buttons for buyers who prefer those channels." },
      { q: "Is SEO included?", a: "Yes. Project and locality URL structure, metadata, schema and performance work are part of the build — aimed at queries like real estate website development and property website India." },
    ],
    related: [
      { label: "Website design & development", href: "/services/website-design-development" },
      { label: "Corporate websites", href: "/services/websites/corporate" },
      { label: "Web development company in Delhi", href: "/web-development-company-in-delhi" },
    ],
  },
  {
    slug: "restaurant",
    name: "Restaurant",
    crumb: "Restaurant",
    seo: {
      title: "Restaurant & Hotel Website Development in India | RWT",
      description:
        "Restaurant, cafe and hotel website development in India. Menus, reservations, locations, galleries and Google-ready local SEO. Delhi-based, pan-India.",
      path: "/services/websites/restaurant",
      h1: "Restaurant and hotel website development guests actually use.",
      lead: "We design and build hospitality websites — menus, reservations, locations, galleries and WhatsApp booking — so diners and travellers find you on Google, trust the room, and book without hunting Instagram.",
    },
    badge: "Restaurants · Cafes · Hotels · Menus · Reservations",
    theme: theme("#9a3412", "#431407", "#fff7ed", "#7c2d12"),
    images: { hero: "/website-types/verticals/restaurant.png", alt: "Restaurant dining room for hospitality website" },
    stats: [
      { value: "₹55k+", label: "Growth hospitality sites from" },
      { value: "3–6 wks", label: "Typical restaurant launch" },
      { value: "Local", label: "Google-ready structure" },
    ],
    copy: {
      nichesBadge: "Hospitality sites we build",
      nichesH2: "Restaurant, cafe, cloud kitchen and hotel websites",
      nichesLead: "Guests search cuisine, location, menu and open-now. We structure hospitality sites around those searches and the booking action.",
      featuresBadge: "Built for covers and bookings",
      featuresH2: "Menus, reservations and local SEO for Indian hospitality",
      featuresLead: "Readable menus on mobile, map and hours, reservation CTAs, and pages Google can match to ‘restaurant near me’ intent.",
      processBadge: "How we launch hospitality sites",
      processH2: "From menu audit to live restaurant or hotel website",
      socialH2: "What hospitality owners say after launch",
      faqH2: "Restaurant website development FAQs",
      ctaH2: "Get a hospitality website that fills tables and rooms",
      ctaLead: "Restaurant, cafe, cloud kitchen or hotel — Delhi team, fixed quote, mobile-first build pan-India.",
      ctaButton: "Get your hospitality website quote",
    },
    niches: [
      { name: "Fine dining & casual restaurants", keywords: ["Restaurant website", "Menu", "Reservations"], pitch: "Menu, gallery, hours, location and reserve / WhatsApp CTAs for dine-in brands." },
      { name: "Cafes & bakeries", keywords: ["Cafe website", "Menu PDF alternative", "Locations"], pitch: "Visual menus, outlet list and order-ahead or visit CTAs for cafe chains and independents." },
      { name: "Cloud kitchens", keywords: ["Cloud kitchen website", "Delivery", "Brand site"], pitch: "Brand sites that support delivery apps with story, menu and direct order enquiry." },
      { name: "Hotels & boutique stays", keywords: ["Hotel website", "Rooms", "Booking enquiry"], pitch: "Room types, amenities, location and booking enquiry for hotels that want direct demand." },
      { name: "Banquets & event venues", keywords: ["Banquet website", "Events", "Capacity"], pitch: "Capacity, packages, gallery and date-enquiry funnels for weddings and corporate events." },
      { name: "Multi-outlet F&B brands", keywords: ["Restaurant chain website", "Outlets", "City pages"], pitch: "Outlet locator, city pages and consistent menus for growing F&B groups." },
    ],
    features: [
      { title: "Menus guests can read on a phone", text: "Structured menu pages instead of a buried PDF — dishes, prices and dietary cues that also help local SEO." },
      { title: "Reservations and WhatsApp without friction", text: "Reserve, call and WhatsApp CTAs placed for mobile. Forms capture date, party size and outlet." },
      { title: "Location, hours and maps", text: "NAP consistency, Google Maps embed and hours so local search and walk-ins match reality." },
      { title: "Hospitality SEO and schema", text: "Local keywords, Restaurant or Hotel schema where appropriate, and fast image-heavy pages." },
    ],
    process,
    testimonials: [
      { name: "Owner", role: "Restaurant · Delhi", quote: "Guests open the menu from Google instead of asking on Instagram. Reservation WhatsApps now name the outlet." },
      { name: "GM", role: "Boutique hotel", quote: "Room pages and direct enquiry finally compete with OTAs for people who already searched our name." },
      { name: "Founder", role: "Cafe group", quote: "Outlet pages and hours are easy for our team to update. The hospitality website looks like the rooms we run." },
      { name: "Manager", role: "Banquet venue", quote: "Capacity and gallery cut the first-call questions. Fixed quote, on time." },
    ],
    faqs: [
      { q: "How much does restaurant website development cost in India?", a: "Growth restaurant and cafe sites typically start from ₹55,000. Hotels, banquets and multi-outlet brands are scoped from rooms, outlets and booking needs. We share a fixed quote before work begins." },
      { q: "Can guests see the full menu on the website?", a: "Yes. We build HTML menus that work on mobile and can be updated from a CMS, instead of forcing guests to download a PDF." },
      { q: "Do you build hotel websites with room pages?", a: "Yes. Room types, amenities, gallery, location and booking enquiry — structured for direct demand alongside OTA listings." },
      { q: "Will the site help with Google local search?", a: "We structure location, hours, menus and schema so the site supports your Google Business Profile. Rankings also depend on reviews, NAP consistency and competition." },
      { q: "Is SEO included?", a: "Yes. Titles, local URL structure, schema and performance work are part of restaurant and hotel website development." },
    ],
    related: [
      { label: "Website design & development", href: "/services/website-design-development" },
      { label: "Travel websites", href: "/services/websites/travel" },
      { label: "SEO company in Delhi", href: "/seo-company-in-delhi" },
    ],
  },
  {
    slug: "fintech",
    name: "FinTech",
    crumb: "FinTech",
    seo: {
      title: "FinTech Website Development in India | Trust-First Product Sites | RWT",
      description:
        "FinTech website development for payments, lending, wealth and financial brands in India. Trust-heavy product pages, compliance-aware UX and demo CTAs. Delhi team.",
      path: "/services/websites/fintech",
      h1: "FinTech website development built for trust, not just a pitch.",
      lead: "We design and build marketing websites for payments, lending, wealth, insurance and finance brands — product clarity, security cues, compliance-aware copy structure and demo CTAs — so Indian buyers and partners take you seriously.",
    },
    badge: "Payments · Lending · Wealth · Insurance · Trust UX",
    theme: theme("#1d4ed8", "#0b1220", "#f8fafc", "#334155"),
    images: { hero: "/website-types/verticals/fintech.png", alt: "FinTech product visual for financial brand website" },
    stats: [
      { value: "₹95k+", label: "Growth FinTech sites from" },
      { value: "5–9 wks", label: "Typical product-site window" },
      { value: "Trust", label: "Security cues by default" },
    ],
    copy: {
      nichesBadge: "FinTech sites we build",
      nichesH2: "Websites for payments, lending, wealth, insurance and finance SaaS",
      nichesLead: "Finance buyers look for product proof, security and who you serve. We structure FinTech sites around those checks.",
      featuresBadge: "Built for regulated-feeling trust",
      featuresH2: "Product pages, security cues and conversion for finance brands",
      featuresLead: "Clear use cases, partner logos, security FAQs and demo or waitlist CTAs — without looking like a generic SaaS template.",
      processBadge: "How we launch FinTech sites",
      processH2: "From product narrative to live FinTech website",
      socialH2: "What finance founders say after launch",
      faqH2: "FinTech website development FAQs",
      ctaH2: "Get a FinTech website that earns the next conversation",
      ctaLead: "Payments, lending, wealth or finance SaaS — Delhi team, fixed quote, mobile-first build pan-India.",
      ctaButton: "Get your FinTech website quote",
    },
    niches: [
      { name: "Payments & wallets", keywords: ["FinTech website", "Payments product", "Merchant"], pitch: "Use-case pages for merchants and consumers, with onboarding CTAs and trust blocks." },
      { name: "Lending & credit", keywords: ["Lending website", "NBFC site", "Eligibility"], pitch: "Product, eligibility and FAQ pages that reduce low-intent applications." },
      { name: "Wealth & investing", keywords: ["Wealth website", "Advisory", "Trust"], pitch: "Education-led pages and consult CTAs for wealth and advisory brands." },
      { name: "Insurance distribution", keywords: ["Insurance website", "Plans", "Quote CTA"], pitch: "Plan comparison cues and quote funnels for insurers and brokers." },
      { name: "Finance SaaS", keywords: ["Finance software website", "Demo", "Pricing"], pitch: "Feature, pricing and demo journeys for B2B finance tools." },
      { name: "NBFC & financial services", keywords: ["NBFC website", "Compliance", "Products"], pitch: "Product directories and disclosure-friendly layouts for regulated financial firms." },
    ],
    features: [
      { title: "Product narrative finance buyers can scan", text: "Who it is for, how it works, security and pricing signals — structured for busy CFOs, merchants and retail users." },
      { title: "Trust and compliance-aware layout", text: "Space for licences, grievance contacts, security FAQs and partner proof. We implement the structure; legal copy stays with your compliance team." },
      { title: "Demo, waitlist and partner CTAs", text: "Separate paths for customers, merchants and partners so inbound is qualified before sales calls." },
      { title: "FinTech SEO that is not spam", text: "Product and use-case URLs, schema and speed — aimed at FinTech website development and product-intent queries." },
    ],
    process,
    testimonials: [
      { name: "Founder", role: "Payments startup", quote: "The site finally explains the product to merchants without a 20-minute call. Demo requests are better qualified." },
      { name: "Marketing lead", role: "Lending brand", quote: "Eligibility FAQs cut junk applications. FinTech website development included the trust structure we needed." },
      { name: "Product head", role: "Finance SaaS", quote: "Pricing and security pages look enterprise-ready. Fixed quote, no surprise scope." },
      { name: "Director", role: "NBFC", quote: "Disclosures and product pages sit in a layout our compliance team could review quickly." },
    ],
    faqs: [
      { q: "How much does FinTech website development cost in India?", a: "Growth FinTech marketing sites typically start from ₹95,000 depending on use-case pages, locales and integrations. We share a fixed quote before work begins." },
      { q: "Do you write compliance or legal copy?", a: "We structure pages for disclosures, licences and grievance details. Final regulated copy must be approved by your legal and compliance team." },
      { q: "Can you also build the FinTech product platform?", a: "Yes. Product engineering is a separate service — FinTech platforms — and can run after or alongside the marketing site." },
      { q: "Is SEO included?", a: "Yes. Use-case URLs, metadata, schema and performance work are part of the build." },
      { q: "Do you work with early-stage FinTech teams?", a: "Yes. Startup marketing sites and FinTech product sites can share a launch plan if that is the brief." },
    ],
    related: [
      { label: "FinTech platform development", href: "/services/fintech-platforms" },
      { label: "SaaS websites", href: "/services/websites/saas" },
      { label: "Startup websites", href: "/services/websites/startup" },
    ],
  },
  {
    slug: "portfolio",
    name: "Portfolio",
    crumb: "Portfolio",
    seo: {
      title: "Portfolio Website Development in India | Agency & Creative Sites | RWT",
      description:
        "Portfolio website development for agencies, studios, photographers and freelancers in India. Case studies, services and enquiry CTAs. Delhi-based, pan-India.",
      path: "/services/websites/portfolio",
      h1: "Portfolio website development that wins the next brief.",
      lead: "We design and build portfolio sites for agencies, studios, photographers and independent professionals — case studies, services, proof and enquiry paths — so the work looks as sharp as the pitch.",
    },
    badge: "Agencies · Studios · Photographers · Freelancers",
    theme: theme("#111827", "#030712", "#fafafa", "#52525b"),
    images: { hero: "/website-types/verticals/portfolio.png", alt: "Creative studio desk for portfolio website" },
    stats: [
      { value: "₹45k+", label: "Growth portfolio sites from" },
      { value: "2–5 wks", label: "Typical studio launch" },
      { value: "Cases", label: "Work-first architecture" },
    ],
    copy: {
      nichesBadge: "Portfolios we build",
      nichesH2: "Portfolio websites for agencies, studios, photographers and consultants",
      nichesLead: "Clients hire proof. We put case studies and a clear offer in front of the enquiry form.",
      featuresBadge: "Built to convert briefs",
      featuresH2: "Case studies, services and enquiry paths for creative businesses",
      featuresLead: "Work-first navigation, fast galleries and contact that does not hide behind a PDF.",
      processBadge: "How we launch portfolio sites",
      processH2: "From work audit to live portfolio website",
      socialH2: "What studios say after launch",
      faqH2: "Portfolio website development FAQs",
      ctaH2: "Get a portfolio website that sells the work",
      ctaLead: "Agency, studio, photographer or freelancer — Delhi team, fixed quote, mobile-first build.",
      ctaButton: "Get your portfolio website quote",
    },
    niches: [
      { name: "Creative agencies", keywords: ["Agency website", "Case studies", "Services"], pitch: "Work index, service pages and brief-style enquiry for design and marketing agencies." },
      { name: "Architecture & interiors", keywords: ["Architect portfolio", "Projects", "Gallery"], pitch: "Project galleries with location, typology and enquiry for studios." },
      { name: "Photographers & filmmakers", keywords: ["Photography website", "Portfolio", "Bookings"], pitch: "Fast image sites with series, about and booking CTAs." },
      { name: "Independent consultants", keywords: ["Personal portfolio", "Consultant website", "Speaking"], pitch: "Offer, proof and calendar/enquiry for senior independents." },
      { name: "Product designers", keywords: ["UX portfolio", "Case study site", "Process"], pitch: "Process-led case studies that show thinking, not only screens." },
      { name: "Production houses", keywords: ["Production company website", "Showreel", "Credits"], pitch: "Showreel, credits and producer enquiry for film and content studios." },
    ],
    features: [
      { title: "Case-study templates your team can fill", text: "Problem, approach, outcome and gallery — a repeatable structure so new work ships without a redesign." },
      { title: "Fast galleries on Indian mobile networks", text: "Image optimisation and lazy loading so portfolio sites do not die on 4G." },
      { title: "Clear offer plus enquiry", text: "Services and starting prices where you want them, then WhatsApp or form — not a hidden contact page." },
      { title: "Portfolio SEO", text: "Project URLs, titles and schema so named case studies can rank and be shared cleanly." },
    ],
    process,
    testimonials: [
      { name: "Founder", role: "Design studio", quote: "Case studies finally look like the work we send in decks. Inbound briefs mention specific projects." },
      { name: "Photographer", role: "Independent", quote: "Galleries load on phones. Booking WhatsApp is on every series page." },
      { name: "Principal", role: "Interior studio", quote: "Project typology pages help clients self-qualify before the first meeting." },
      { name: "Partner", role: "Creative agency", quote: "Fixed quote, CMS for new cases, no dependency on us for every upload." },
    ],
    faqs: [
      { q: "How much does portfolio website development cost in India?", a: "Growth portfolio sites typically start from ₹45,000 depending on case-study volume and CMS. We share a fixed quote before work begins." },
      { q: "Can you design the site around our existing case studies?", a: "Yes. We structure templates and migrate the work you want public, with image optimisation included." },
      { q: "Will photography sites be fast enough?", a: "Yes. Galleries are built with modern image delivery so mobile visitors are not waiting on full-resolution files." },
      { q: "Is SEO included?", a: "Yes. Project URLs, metadata and performance work are part of portfolio website development." },
      { q: "Do you also do branding?", a: "Yes. Logo and brand identity can run before or alongside the portfolio site." },
    ],
    related: [
      { label: "Branding & visual identity", href: "/services/branding-visual-identity" },
      { label: "Landing page development", href: "/services/websites/landing-page" },
      { label: "Website design & development", href: "/services/website-design-development" },
    ],
  },
  {
    slug: "ngo",
    name: "NGO",
    crumb: "NGO",
    seo: {
      title: "NGO & Non-Profit Website Development in India | RWT",
      description:
        "NGO and non-profit website development in India. Programs, impact stories, donation and volunteer CTAs, transparency pages. Delhi-based, pan-India.",
      path: "/services/websites/ngo",
      h1: "NGO website development that donors and volunteers trust.",
      lead: "We design and build non-profit websites — programs, impact, team, transparency and donate or volunteer CTAs — so supporters in India and abroad understand the cause and take the next step.",
    },
    badge: "NGOs · Foundations · Programs · Donations · Impact",
    theme: theme("#3f6212", "#1a2e05", "#f7fee7", "#3f6212"),
    images: { hero: "/website-types/verticals/ngo.png", alt: "Community program photo for NGO website" },
    stats: [
      { value: "₹50k+", label: "Growth NGO sites from" },
      { value: "3–6 wks", label: "Typical non-profit launch" },
      { value: "Trust", label: "Impact + transparency" },
    ],
    copy: {
      nichesBadge: "Non-profit sites we build",
      nichesH2: "NGO, foundation, CSR and community organisation websites",
      nichesLead: "Donors look for programs, proof and how money is used. We structure non-profit sites around those questions.",
      featuresBadge: "Built for trust and action",
      featuresH2: "Programs, impact and donate or volunteer paths",
      featuresLead: "Cause-led storytelling with clear CTAs, reports and contact — mobile-first for supporters on phones.",
      processBadge: "How we launch NGO sites",
      processH2: "From cause audit to live non-profit website",
      socialH2: "What organisations say after launch",
      faqH2: "NGO website development FAQs",
      ctaH2: "Get an NGO website supporters act on",
      ctaLead: "NGO, foundation or CSR programme — Delhi team, fixed quote, mobile-first build pan-India.",
      ctaButton: "Get your NGO website quote",
    },
    niches: [
      { name: "Education NGOs", keywords: ["NGO website", "Education programme", "Donate"], pitch: "Programme pages, school impact and donation CTAs for education non-profits." },
      { name: "Health & relief organisations", keywords: ["Charity website", "Relief", "Volunteer"], pitch: "Cause pages, emergency appeal layouts and volunteer enquiry." },
      { name: "Foundations & CSR arms", keywords: ["Foundation website", "CSR", "Reports"], pitch: "Grant focus, partner proof and annual reports for foundations." },
      { name: "Women & child welfare", keywords: ["Non-profit website", "Impact stories", "Transparency"], pitch: "Programme, story and safeguarding-aware layouts." },
      { name: "Environment & climate groups", keywords: ["Environment NGO", "Campaigns", "Membership"], pitch: "Campaign pages, petitions or volunteer sign-ups and impact metrics." },
      { name: "Community & faith organisations", keywords: ["Community website", "Events", "Donate"], pitch: "Events, giving and local contact for community organisations." },
    ],
    features: [
      { title: "Programme pages donors can understand", text: "Who you serve, what you do, where, and how to help — written for first-time visitors, not internal jargon." },
      { title: "Impact, reports and transparency", text: "Space for numbers, stories, annual reports and registration details supporters look for." },
      { title: "Donate, volunteer and partner CTAs", text: "Clear paths for giving, volunteering and CSR partnerships, including WhatsApp where your team uses it." },
      { title: "Non-profit SEO", text: "Cause and city keywords, schema and speed so programmes can be found beyond social posts." },
    ],
    process,
    testimonials: [
      { name: "Director", role: "Education NGO", quote: "Donors finally see programmes and reports without a PDF hunt. Volunteer forms are usable on phones." },
      { name: "Comms lead", role: "Foundation", quote: "The site looks like the organisation we are. CMS means our team can publish stories." },
      { name: "Founder", role: "Community group", quote: "Event and donate paths are obvious. Fixed quote for NGO website development." },
      { name: "Programme head", role: "Relief organisation", quote: "Appeal pages can go live quickly when we need them." },
    ],
    faqs: [
      { q: "How much does NGO website development cost in India?", a: "Growth non-profit sites typically start from ₹50,000 depending on programmes, languages and donation integrations. We share a fixed quote before work begins." },
      { q: "Can you add a donation gateway?", a: "Yes, where your organisation is eligible and a gateway is available. Exact stack is confirmed in discovery." },
      { q: "Do you include annual reports and transparency pages?", a: "Yes. We plan pages for reports, registration details and impact numbers you want public." },
      { q: "Is SEO included?", a: "Yes. Programme URLs, metadata and performance work are part of NGO website development." },
      { q: "Can the site be bilingual?", a: "Yes. Hindi and English or other language pairs can be scoped into the build." },
    ],
    related: [
      { label: "Website design & development", href: "/services/website-design-development" },
      { label: "Education websites", href: "/services/websites/education" },
      { label: "Healthcare websites", href: "/services/websites/healthcare" },
    ],
  },
  {
    slug: "landing-page",
    name: "Landing page",
    crumb: "Landing page",
    seo: {
      title: "Landing Page Development in India | Campaign & Ads Pages | RWT",
      description:
        "Landing page development in India for ads, launches and lead gen. Focused messaging, fast mobile pages and conversion tracking. Delhi-based, pan-India.",
      path: "/services/websites/landing-page",
      h1: "Landing page development built to convert paid and organic clicks.",
      lead: "We design and build campaign landing pages for ads, product launches and lead generation — one offer, one action, fast mobile load and tracking — so clicks from Google, Meta and WhatsApp turn into enquiries.",
    },
    badge: "Ads · Launches · Lead gen · Conversion · Tracking",
    theme: theme("#ff5a3c", "#1c1917", "#fffaf8", "#57534e"),
    images: { hero: "/website-types/verticals/landing-page.png", alt: "Campaign landing page on devices" },
    stats: [
      { value: "₹25k+", label: "Campaign pages from" },
      { value: "1–3 wks", label: "Typical landing launch" },
      { value: "1 CTA", label: "One job per page" },
    ],
    copy: {
      nichesBadge: "Landing pages we build",
      nichesH2: "Campaign, ads, launch and lead-gen landing pages",
      nichesLead: "A homepage tries to do everything. A landing page has one job. We write and design for that job.",
      featuresBadge: "Built for conversion",
      featuresH2: "Message match, speed and tracking for Indian campaigns",
      featuresLead: "Offer clarity above the fold, proof, FAQ and a form or WhatsApp CTA that works on mid-range phones.",
      processBadge: "How we launch landing pages",
      processH2: "From offer audit to live campaign page",
      socialH2: "What growth teams say after launch",
      faqH2: "Landing page development FAQs",
      ctaH2: "Get a landing page that earns the ad spend",
      ctaLead: "Ads, launches or lead magnets — Delhi team, fixed quote, mobile-first build.",
      ctaButton: "Get your landing page quote",
    },
    niches: [
      { name: "Google & Meta ads pages", keywords: ["Landing page", "Ads landing", "Lead gen"], pitch: "Message-matched pages for search and social campaigns with tracking in place." },
      { name: "Product launch pages", keywords: ["Launch page", "Waitlist", "SaaS landing"], pitch: "Waitlist or demo pages for new products and features." },
      { name: "Service lead-gen pages", keywords: ["Lead generation page", "Quote form", "WhatsApp"], pitch: "Single-offer pages for clinics, education, travel and local services." },
      { name: "Event & webinar pages", keywords: ["Webinar landing", "Registration", "Reminders"], pitch: "Registration pages with agenda, speakers and confirmation flow." },
      { name: "App install pages", keywords: ["App landing page", "Store badges", "Screens"], pitch: "Screenshot-led pages that send users to stores or waitlists." },
      { name: "Offer & pricing pages", keywords: ["Offer page", "Pricing landing", "CTA"], pitch: "Focused pricing or limited-offer pages for sales campaigns." },
    ],
    features: [
      { title: "One offer, one primary CTA", text: "Headline, proof and form aligned to the ad or keyword. No competing menus that leak the click." },
      { title: "Mobile speed for paid traffic", text: "Lightweight layouts and image budgets so Core Web Vitals do not waste campaign spend." },
      { title: "Forms, WhatsApp and tracking", text: "Enquiry capture plus analytics events so you can see which campaign produced the lead." },
      { title: "SEO when the page should also rank", text: "Titles, headings and internal links when the landing page is meant to earn organic traffic as well as ads." },
    ],
    process,
    testimonials: [
      { name: "Growth lead", role: "EdTech campaign", quote: "The landing page matched the ad. Cost per lead dropped because the form and offer were obvious on mobile." },
      { name: "Founder", role: "Clinic ads", quote: "WhatsApp from the page names the treatment. Front desk follow-up is faster." },
      { name: "Marketer", role: "SaaS launch", quote: "Waitlist page shipped in the campaign window. Tracking was in place on day one." },
      { name: "Owner", role: "Local services", quote: "One page, one offer. Fixed quote for landing page development." },
    ],
    faqs: [
      { q: "How much does landing page development cost in India?", a: "Campaign landing pages typically start from ₹25,000 depending on design, copy support and tracking. We share a fixed quote before work begins." },
      { q: "Do you write the landing page copy?", a: "Yes. We can draft conversion copy from your offer and audience, or work from copy you already have." },
      { q: "Can you build multiple landing pages for ads?", a: "Yes. Campaign sets with shared components and unique message match are a common brief." },
      { q: "Is tracking included?", a: "We add analytics and conversion events. Ad-platform pixels are confirmed against the accounts you use." },
      { q: "Should a landing page be indexed?", a: "Offer-specific ad pages can stay focused; pages meant for organic search get indexable titles and internal links. We decide per page." },
    ],
    related: [
      { label: "Digital marketing & SEO", href: "/services/digital-marketing" },
      { label: "Website design & development", href: "/services/website-design-development" },
      { label: "SEO company in Delhi", href: "/seo-company-in-delhi" },
    ],
  },
  {
    slug: "service-business",
    name: "Service business",
    crumb: "Service business",
    seo: {
      title: "Service Business Website Development in India | Local Lead Sites | RWT",
      description:
        "Service business website development for consultants, agencies, clinics-adjacent services and local trades in India. Offer pages, proof and enquiry CTAs. Delhi team.",
      path: "/services/websites/service-business",
      h1: "Service business website development that brings enquiries, not just a brochure.",
      lead: "We design and build websites for consultants, agencies, home services and professional practices — clear offers, service areas, proof and WhatsApp/call CTAs — so local and pan-India buyers enquire from search.",
    },
    badge: "Consultants · Agencies · Local services · Enquiries",
    theme: theme("#0369a1", "#0c4a6e", "#f0f9ff", "#334155"),
    images: { hero: "/website-types/verticals/service-business.png", alt: "Service business consultation for local website" },
    stats: [
      { value: "₹45k+", label: "Growth service sites from" },
      { value: "3–6 wks", label: "Typical service launch" },
      { value: "Leads", label: "Call + WhatsApp paths" },
    ],
    copy: {
      nichesBadge: "Service sites we build",
      nichesH2: "Websites for consultants, agencies, trades and local services",
      nichesLead: "Buyers search service + city. We build offer pages and contact paths that match that intent.",
      featuresBadge: "Built for local and pan-India leads",
      featuresH2: "Offer pages, service areas and enquiry CTAs",
      featuresLead: "What you do, who it is for, proof, price signals and how to reach you — on a phone, in under a minute.",
      processBadge: "How we launch service sites",
      processH2: "From offer audit to live service business website",
      socialH2: "What service owners say after launch",
      faqH2: "Service business website development FAQs",
      ctaH2: "Get a service website that fills the pipeline",
      ctaLead: "Consultant, agency or local service — Delhi team, fixed quote, mobile-first build.",
      ctaButton: "Get your service website quote",
    },
    niches: [
      { name: "Consultants & coaches", keywords: ["Consultant website", "Services", "Book a call"], pitch: "Offer, process, proof and calendar/enquiry for independent professionals." },
      { name: "Marketing & creative agencies", keywords: ["Agency website", "Retainers", "Case studies"], pitch: "Service and case pages that support retainers and project briefs." },
      { name: "Home & facility services", keywords: ["Local service website", "Service area", "Call CTA"], pitch: "Service + locality pages with click-to-call for trades and facility firms." },
      { name: "Accounting & legal practices", keywords: ["CA website", "Law firm", "Practice areas"], pitch: "Practice-area pages and consultation CTAs." },
      { name: "Training & coaching businesses", keywords: ["Coaching website", "Programmes", "Enquiry"], pitch: "Programme pages and batch enquiry for skill businesses." },
      { name: "B2B service companies", keywords: ["Service company website", "Industries", "RFQ"], pitch: "Industry pages and quote requests for B2B service providers." },
    ],
    features: [
      { title: "Service pages mapped to search", text: "Each core offer gets a page with outcomes, process, FAQs and a CTA — aimed at service + city queries." },
      { title: "Service-area and proof blocks", text: "Cities you serve, reviews, case snippets and credentials buyers check before calling." },
      { title: "Call, WhatsApp and form", text: "Sticky mobile CTAs and short forms. Leads should take seconds, not a scavenger hunt." },
      { title: "Local SEO structure", text: "Titles, NAP, schema and internal links that support Google Business Profile and organic search." },
    ],
    process,
    testimonials: [
      { name: "Owner", role: "Home services · NCR", quote: "Service + area pages started bringing calls. WhatsApp is on every page." },
      { name: "Consultant", role: "Independent", quote: "The offer is clear in ten seconds. Enquiry quality improved." },
      { name: "Partner", role: "CA firm", quote: "Practice pages look professional. Fixed quote for the service website." },
      { name: "Founder", role: "Agency", quote: "Case studies and retainers sit where prospects look before a pitch." },
    ],
    faqs: [
      { q: "How much does a service business website cost in India?", a: "Growth service sites typically start from ₹45,000 depending on service pages and CMS. We share a fixed quote before work begins." },
      { q: "Can you target city searches?", a: "Yes. We structure service and locality pages around how customers search, without thin duplicate city spam." },
      { q: "Do you include WhatsApp and click-to-call?", a: "Yes. Those CTAs are standard on service business websites in India." },
      { q: "Is SEO included?", a: "Yes. Service URL structure, metadata, schema and performance work are part of the build." },
      { q: "Do you work outside Delhi?", a: "Yes. Delhi-based, pan-India delivery." },
    ],
    related: [
      { label: "Website design & development", href: "/services/website-design-development" },
      { label: "SEO company in Delhi", href: "/seo-company-in-delhi" },
      { label: "Corporate websites", href: "/services/websites/corporate" },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    crumb: "Manufacturing",
    seo: {
      title: "Manufacturing Website Development in India | Industrial B2B Sites | RWT",
      description:
        "Manufacturing website development for Indian factories and industrial brands. Product catalogues, specs, certifications and RFQ enquiry. Delhi-based, pan-India.",
      path: "/services/websites/manufacturing",
      h1: "Manufacturing website development buyers and distributors can spec from.",
      lead: "We design and build industrial websites — product catalogues, specifications, certifications, plant proof and RFQ forms — so procurement teams and distributors in India and export markets can evaluate you without a PDF chase.",
    },
    badge: "Factories · Catalogues · Specs · Certifications · RFQ",
    theme: theme("#334155", "#0f172a", "#f8fafc", "#475569"),
    images: { hero: "/website-types/verticals/manufacturing.png", alt: "Industrial manufacturing floor for factory website" },
    stats: [
      { value: "₹80k+", label: "Growth industrial sites from" },
      { value: "5–9 wks", label: "Typical catalogue launch" },
      { value: "RFQ", label: "Distributor enquiry paths" },
    ],
    copy: {
      nichesBadge: "Industrial sites we build",
      nichesH2: "Manufacturing websites for factories, OEMs and industrial brands",
      nichesLead: "Procurement searches product + spec + certification. We structure catalogues around those fields.",
      featuresBadge: "Built for RFQs",
      featuresH2: "Catalogues, specs and enquiry engineered for industrial buyers",
      featuresLead: "Downloadable specs where needed, HTML product pages for SEO, and RFQ forms that capture quantity and application.",
      processBadge: "How we launch industrial sites",
      processH2: "From catalogue audit to live manufacturing website",
      socialH2: "What manufacturers say after launch",
      faqH2: "Manufacturing website development FAQs",
      ctaH2: "Get a manufacturing website that generates RFQs",
      ctaLead: "Factory, OEM or industrial brand — Delhi team, fixed quote, mobile-first build pan-India.",
      ctaButton: "Get your manufacturing website quote",
    },
    niches: [
      { name: "Component & OEM suppliers", keywords: ["Manufacturing website", "OEM", "Specs"], pitch: "Product families, tolerances and RFQ for component manufacturers." },
      { name: "Process & chemical plants", keywords: ["Industrial website", "SDS", "Certifications"], pitch: "Product grades, certifications and distributor enquiry." },
      { name: "Engineering & fabrication", keywords: ["Fabrication website", "Capabilities", "Projects"], pitch: "Capability, machinery and project proof for job shops." },
      { name: "Packaging & FMCG suppliers", keywords: ["Packaging manufacturer", "Catalogue", "MOQ"], pitch: "SKU catalogues, MOQ cues and sales enquiry." },
      { name: "Export-oriented factories", keywords: ["Export manufacturer", "HS codes", "Markets"], pitch: "English-first catalogues and enquiry for overseas buyers." },
      { name: "Multi-plant industrial groups", keywords: ["Industrial group website", "Plants", "Divisions"], pitch: "Division and plant navigation for diversified manufacturers." },
    ],
    features: [
      { title: "Product pages procurement can spec", text: "Applications, materials, sizes, certifications and downloadable datasheets — plus HTML content Google can index." },
      { title: "Catalogue architecture and filters", text: "Families, industries served and spec filters so buyers do not bounce to a competitor PDF." },
      { title: "RFQ and distributor enquiry", text: "Forms that capture product, quantity, destination and company — routed to sales." },
      { title: "Industrial SEO", text: "Product URLs, specification keywords and speed so catalogues can rank for long-tail B2B searches." },
    ],
    process,
    testimonials: [
      { name: "Director", role: "OEM supplier", quote: "Buyers send RFQs with the product already named. The catalogue is no longer a 40-page PDF." },
      { name: "Export manager", role: "Process industry", quote: "Certifications and grades are findable. Overseas enquiries look more serious." },
      { name: "Plant head", role: "Fabrication", quote: "Capabilities and machinery pages support the sales visit. Fixed quote, on time." },
      { name: "Sales lead", role: "Packaging", quote: "MOQ and SKU pages cut repetitive WhatsApp questions." },
    ],
    faqs: [
      { q: "How much does manufacturing website development cost in India?", a: "Growth industrial sites typically start from ₹80,000 depending on catalogue size and CMS. We share a fixed quote before work begins." },
      { q: "Can you migrate an existing product catalogue?", a: "Yes. We structure families and SKUs, then import the fields you want public." },
      { q: "Do you include RFQ forms?", a: "Yes. RFQ and distributor enquiry are standard on manufacturing websites." },
      { q: "Is SEO included?", a: "Yes. Product URL structure, metadata, schema where useful and performance work are part of the build." },
      { q: "Can the site support export buyers?", a: "Yes. English catalogues, enquiry routing and specification pages are built for overseas evaluation." },
    ],
    related: [
      { label: "Corporate websites", href: "/services/websites/corporate" },
      { label: "Custom software development", href: "/services/custom-software-development" },
      { label: "Website design & development", href: "/services/website-design-development" },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    crumb: "Logistics",
    seo: {
      title: "Logistics Website Development in India | Freight & Shipping Sites | RWT",
      description:
        "Logistics website development for freight, courier, warehousing and 3PL brands in India. Service lanes, quote requests and tracking entry points. Delhi team.",
      path: "/services/websites/logistics",
      h1: "Logistics website development that turns searches into quote requests.",
      lead: "We design and build logistics and freight websites — service lanes, industries served, tracking entry and quote forms — so shippers in India can evaluate coverage and request a rate without a cold call.",
    },
    badge: "Freight · Courier · 3PL · Warehousing · Quotes",
    theme: theme("#3730a3", "#1e1b4b", "#eef2ff", "#4338ca"),
    images: { hero: "/website-types/verticals/logistics.png", alt: "Warehouse and freight for logistics website" },
    stats: [
      { value: "₹70k+", label: "Growth logistics sites from" },
      { value: "4–8 wks", label: "Typical freight-site window" },
      { value: "Quotes", label: "Rate-request funnels" },
    ],
    copy: {
      nichesBadge: "Logistics sites we build",
      nichesH2: "Websites for freight, courier, warehousing and 3PL companies",
      nichesLead: "Shippers search lane, mode and reliability. We structure logistics sites around coverage and the quote.",
      featuresBadge: "Built for rate requests",
      featuresH2: "Lanes, industries and quote paths for Indian logistics brands",
      featuresLead: "FTL/LTL, air, warehousing and last-mile pages with tracking links and RFQ forms.",
      processBadge: "How we launch logistics sites",
      processH2: "From network audit to live logistics website",
      socialH2: "What logistics operators say after launch",
      faqH2: "Logistics website development FAQs",
      ctaH2: "Get a logistics website that generates quote requests",
      ctaLead: "Freight, courier, warehouse or 3PL — Delhi team, fixed quote, mobile-first build pan-India.",
      ctaButton: "Get your logistics website quote",
    },
    niches: [
      { name: "FTL & LTL transporters", keywords: ["Logistics website", "FTL", "LTL", "Quote"], pitch: "Lane and mode pages with rate-request forms for road freight." },
      { name: "Courier & express", keywords: ["Courier website", "Tracking", "Service areas"], pitch: "Service coverage, tracking entry and business-account enquiry." },
      { name: "3PL & warehousing", keywords: ["3PL website", "Warehousing", "Fulfilment"], pitch: "Facility, SLA and fulfilment pages for brands evaluating a 3PL." },
      { name: "Freight forwarders", keywords: ["Freight forwarding website", "Air", "Ocean"], pitch: "Mode, port and documentation cues for forwarders." },
      { name: "Last-mile & hyperlocal", keywords: ["Last mile logistics", "Delivery", "Cities"], pitch: "City coverage and onboarding CTAs for last-mile operators." },
      { name: "Cold chain & specialised", keywords: ["Cold chain website", "Pharma logistics", "Reefer"], pitch: "Temperature, compliance and industry pages for specialised logistics." },
    ],
    features: [
      { title: "Service and lane pages that match search", text: "Mode, city pairs and industries served — so shippers land on a relevant page, not a generic homepage." },
      { title: "Quote and account-opening funnels", text: "Forms that capture origin, destination, cargo and timeline. WhatsApp for operators who sell that way." },
      { title: "Tracking and operations entry points", text: "Clear links into the tracking or customer portal you already run, without rebuilding the TMS." },
      { title: "Logistics SEO", text: "Lane and service URLs, schema and speed so freight queries can land on your site." },
    ],
    process,
    testimonials: [
      { name: "Owner", role: "Road freight · NCR", quote: "Quote forms include lane and cargo. Sales spends less time decoding WhatsApp messages." },
      { name: "BD head", role: "3PL", quote: "Warehouse and SLA pages help brands shortlist us before the visit." },
      { name: "Manager", role: "Courier network", quote: "Tracking and coverage are obvious on mobile. Fixed quote for logistics website development." },
      { name: "Director", role: "Forwarder", quote: "Mode pages support both inbound search and the sales deck link." },
    ],
    faqs: [
      { q: "How much does logistics website development cost in India?", a: "Growth logistics sites typically start from ₹70,000 depending on service pages and integrations. We share a fixed quote before work begins." },
      { q: "Can you add shipment tracking?", a: "We add clear tracking entry points and can integrate with the tracking system you already use. A full TMS is a separate software project." },
      { q: "Do you build quote request forms?", a: "Yes. Lane, cargo and contact fields are standard so sales can price faster." },
      { q: "Is SEO included?", a: "Yes. Service and lane URL structure, metadata and performance work are part of logistics website development." },
      { q: "Do you work with operators outside Delhi?", a: "Yes. Delhi-based, pan-India delivery." },
    ],
    related: [
      { label: "Corporate websites", href: "/services/websites/corporate" },
      { label: "Custom software development", href: "/services/custom-software-development" },
      { label: "Website design & development", href: "/services/website-design-development" },
    ],
  },
];

export const remainingWebsiteSlugs = remainingWebsitePages.map((p) => p.slug);

export function getRemainingWebsite(slug: string) {
  return remainingWebsitePages.find((p) => p.slug === slug);
}

export const allWebsiteVerticalLinks = [
  { label: "SaaS websites", href: "/services/websites/saas" },
  { label: "Education websites", href: "/services/websites/education" },
  { label: "Startup websites", href: "/services/websites/startup" },
  { label: "Travel websites", href: "/services/websites/travel" },
  { label: "Ecommerce websites", href: "/services/websites/ecommerce" },
  { label: "Healthcare websites", href: "/services/websites/healthcare" },
  ...remainingWebsitePages.map((p) => ({
    label: `${p.name} websites`,
    href: p.seo.path,
  })),
];
