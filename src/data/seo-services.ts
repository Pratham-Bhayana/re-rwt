import { services } from "./services";

export type RelatedWork = {
  name: string;
  summary: string;
};

export type ServiceBodySection = {
  heading: string;
  paragraphs: string[];
};

export type ServiceSeo = {
  slug: string;
  serviceId: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  bodySections: ServiceBodySection[];
  audience: string;
  outcomes: string[];
  timeline: string;
  techNotes: string;
  process: { title: string; text: string }[];
  relatedWork: RelatedWork[];
  faqs: { question: string; answer: string }[];
  plansAnchor: string;
  relatedSlugs: string[];
};

export const serviceSlugById: Record<string, string> = {
  websites: "website-design-development",
  software: "custom-software-development",
  erp: "erp-business-management-systems",
  cms: "cms-admin-panels",
  ai: "ai-solutions-automation",
  fintech: "fintech-platforms",
  mobile: "mobile-app-development",
  branding: "branding-visual-identity",
  marketing: "digital-marketing",
  support: "hosting-maintenance-support",
};

export const serviceSeoPages: ServiceSeo[] = [
  {
    slug: "website-design-development",
    serviceId: "websites",
    title: "Website Design & Development Company in Delhi & India | RWT",
    description:
      "Website design and development company in Delhi and India. Custom, mobile-first business websites with CMS, SEO structure and lead capture. Pan-India delivery.",
    h1: "Website Design & Development Company in Delhi & India",
    intro: [
      "Rise With Tech designs and develops business websites for companies across India — from startups launching their first site to established brands rebuilding a full digital presence. We are based in Delhi and deliver nationwide through structured remote collaboration.",
      "For most Indian businesses the website is now the first sales conversation. Buyers check it on a phone, compare it with two or three competitors, and decide in seconds whether you look credible. Our job is to make that first impression fast, clear and trustworthy.",
      "Every website we build is mobile-first, SEO-friendly in structure, and wired for lead capture: enquiry forms, WhatsApp click-to-chat, call buttons and analytics. Where your team needs to edit content, we add a CMS so changes do not depend on a developer.",
      "We handle corporate websites, multi-page business sites, service-led lead generation sites, portfolios, landing pages and full redesigns of outdated sites.",
    ],
    bodySections: [
      {
        heading: "What a good business website needs in India",
        paragraphs: [
          "A large share of Indian web traffic arrives on mid-range Android phones over variable mobile networks. A site that looks fine on a designer's laptop can feel slow and cramped in the real world. We design for that reality first: lightweight pages, readable type, thumb-friendly buttons and forms that take under a minute to fill.",
          "Beyond speed, a business site must answer the questions buyers actually ask — what you do, who you serve, what it costs to start, and how to reach you. We structure each page around one clear job, then place proof, pricing signals and calls to action where hesitation usually happens.",
        ],
      },
      {
        heading: "Design that supports conversion, not decoration",
        paragraphs: [
          "Our design process starts from your goals: more enquiries, better-qualified leads, stronger credibility, or all three. We map the visitor journey from first landing to enquiry and design each step deliberately, rather than reusing a generic template.",
          "Visual direction follows your brand. If you already have a logo and colours, we extend them into a consistent UI system. If you do not, we can pair the build with our branding work so the site and identity feel like one product.",
        ],
      },
      {
        heading: "SEO-ready structure from day one",
        paragraphs: [
          "Search visibility is much cheaper to build in than to bolt on later. We plan page hierarchy, heading structure, clean URLs, metadata, internal links and image handling during design, so search engines can understand what each page is about.",
          "We also set up analytics and conversion tracking at launch, so you can see which pages and sources actually produce enquiries. Ongoing content and link-building campaigns sit under our separate digital marketing service, which keeps responsibilities clear.",
        ],
      },
      {
        heading: "CMS control and lead management",
        paragraphs: [
          "Growth-stage sites usually need a team member to publish blogs, update offers, add case studies or edit service pages. We build a CMS around the content types you really use, with simple editing screens and sensible permissions.",
          "Enquiries should never disappear into a shared inbox. We route form submissions to email, a lead dashboard or your CRM, so follow-up is fast and nothing is lost. For heavier admin needs, our CMS and admin panel service goes much deeper.",
        ],
      },
      {
        heading: "Redesigns and migrations without losing rankings",
        paragraphs: [
          "Rebuilding an existing site carries real risk: broken URLs, lost content and traffic drops. We audit what is already ranking, keep important URLs or redirect them properly, and migrate content carefully before switching over.",
          "The result is a modern, faster website that keeps the search equity you have already earned, and gives your brand a sharper face in the market.",
        ],
      },
    ],
    audience:
      "Indian SMEs, startups, professional firms, clinics, institutions and growing brands that need a credible online presence with measurable enquiries — not a template that looks like everyone else. If your current site is slow, outdated on mobile, or generating no leads, this service is built for you.",
    outcomes: [
      "A fast, mobile-first website that loads well on typical Indian mobile networks",
      "Clear page structure with enquiry forms, WhatsApp and call actions on every key page",
      "Technical SEO foundations: metadata, headings, clean URLs and sitemap",
      "Analytics and conversion tracking so you can measure leads from day one",
      "Optional CMS so your team can update content without developer tickets",
    ],
    timeline:
      "A Starter website (from ₹25,000, up to 5 pages) is typically live in 2–3 weeks once content is ready. Growth websites with CMS (from ₹75,000, up to 12 pages) usually take 4–6 weeks. Full Business Website Suites (from ₹2,50,000) run 8–12 weeks depending on integrations and admin scope. Timelines depend heavily on how quickly content and feedback arrive.",
    techNotes:
      "We build with a modern React and Next.js approach for fast loading, server-rendered pages and strong SEO control, paired with a headless or custom CMS where editing is needed. Hosting is configured for Indian audiences, with image optimisation, caching, SSL and automated backups. Integrations such as CRMs, payment gateways, WhatsApp and analytics are handled through clean APIs.",
    process: [
      { title: "Discover", text: "We clarify goals, audience, competitors and conversion paths for your market, and agree page scope and priorities." },
      { title: "Design", text: "Wireframes and brand-aligned UI are prepared mobile-first, then reviewed with you before any build begins." },
      { title: "Build", text: "Performance-focused development with CMS or admin where needed, forms, integrations and content population." },
      { title: "Test & launch", text: "Cross-device testing, SEO basics, analytics, redirects and a controlled go-live." },
      { title: "Handover", text: "Training, documentation and a support window so your team is confident after launch." },
    ],
    relatedWork: [
      {
        name: "Visa Inspector",
        summary:
          "A multi-page service website with structured enquiry flows and admin-ready content for an immigration-focused business, built to convert research-stage visitors into consultations.",
      },
      {
        name: "AiClinzy",
        summary:
          "A healthcare-oriented digital experience with a clear, trust-led interface — an example of designing sensitive-category sites where clarity matters most.",
      },
    ],
    faqs: [
      {
        question: "How much does a business website cost in India with Rise With Tech?",
        answer:
          "Starter websites begin at ₹25,000 for up to 5 pages. Growth websites with CMS start at ₹75,000 for up to 12 pages. Full business website suites with advanced admin and integrations start at ₹2,50,000. Final pricing depends on pages, features and integrations; see Plans for inclusions.",
      },
      {
        question: "Do you build SEO-friendly websites?",
        answer:
          "Yes. We structure pages for crawlability, speed and on-page SEO from the start: headings, metadata, clean URLs, internal linking, image optimisation and a sitemap. Ongoing content and ranking campaigns are handled separately under digital marketing.",
      },
      {
        question: "Can you redesign our existing website?",
        answer:
          "Yes. We audit the current site, preserve URLs and content that already perform, and modernise design, speed and mobile experience. Redirects are planned so you do not lose existing search visibility.",
      },
      {
        question: "Will I be able to edit the website myself?",
        answer:
          "If you choose a plan with CMS, yes. Your team can edit pages, publish blogs and manage media through a simple panel, and we provide training at handover. Starter sites are usually maintained by us on request.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "Starter sites typically take 2–3 weeks, Growth sites 4–6 weeks, and larger business suites 8–12 weeks. The biggest variable is how quickly content, images and approvals are shared with us.",
      },
      {
        question: "Do you serve clients outside Delhi?",
        answer:
          "Yes. We are Delhi-based and work with businesses across India through remote delivery, shared milestones and regular video or phone reviews. Meetings in person are available in Delhi NCR.",
      },
      {
        question: "Do you provide hosting and support after launch?",
        answer:
          "Yes. We can guide hosting setup and provide ongoing maintenance, security updates and improvements through our care plans, which start at ₹25,000 per month.",
      },
    ],
    plansAnchor: "websites",
    relatedSlugs: ["cms-admin-panels", "digital-marketing", "branding-visual-identity"],
  },
  {
    slug: "custom-software-development",
    serviceId: "software",
    title: "Custom Software Development Company in Delhi & India | RWT",
    description:
      "Custom software development company in Delhi and India. Web apps, SaaS, portals, workflows and dashboards built for how your business actually operates.",
    h1: "Custom Software Development Company in Delhi & India",
    intro: [
      "Rise With Tech is a custom software development company in India that builds products and internal systems around real business workflows — not off-the-shelf compromises. We are Delhi-based and deliver across the country.",
      "Most businesses reach us after hitting the limits of spreadsheets, shared drives and generic tools. Work gets duplicated, data lives in five places, and nobody has a reliable view of what is happening. Custom software fixes this by fitting the tool to the process.",
      "We deliver web applications, SaaS products, client and vendor portals, booking systems, dashboards and CRM-style platforms with scalable backends and clean APIs.",
      "One team owns discovery, architecture, UX, engineering and deployment, so what you approve in design is what ships, and the system stays maintainable as you grow.",
    ],
    bodySections: [
      {
        heading: "When custom software beats packaged tools",
        paragraphs: [
          "Packaged tools are the right answer when your process is standard. Custom software makes sense when your workflow is the competitive advantage, when multiple tools must be stitched together awkwardly, or when you plan to sell the software itself as a product.",
          "We are candid in discovery. If an existing tool can solve 90% of your problem at lower cost, we will say so. If it cannot, we will show you what a tailored system would look like and what it would cost.",
        ],
      },
      {
        heading: "What we build",
        paragraphs: [
          "Typical projects include CRM-style systems with lead pipelines and reporting, client portals with document and status tracking, vendor and partner dashboards, booking and scheduling platforms, and multi-role operations tools.",
          "We also build SaaS products from the ground up: multi-tenant-ready architecture, subscription-ready flows, admin consoles and APIs that can support growth and third-party integrations.",
        ],
      },
      {
        heading: "Architecture, security and scale",
        paragraphs: [
          "Good software is boring in the best way: predictable, secure and easy to extend. We design data models carefully, apply role-based access, log important actions, and validate inputs at every boundary.",
          "Performance and scale are planned early. We choose databases, caching and hosting that fit your current load with room to grow, so you do not need an expensive rebuild when usage doubles.",
        ],
      },
      {
        heading: "Integrations with the tools you already use",
        paragraphs: [
          "Software rarely lives alone. We connect your platform to payment gateways, accounting tools, WhatsApp and email providers, ERPs, SMS and internal databases through secure APIs.",
          "Where legacy systems are involved, we build integration layers that import, sync or gradually replace old data, so adoption does not require a risky overnight cutover.",
        ],
      },
      {
        heading: "Iterative delivery with visible progress",
        paragraphs: [
          "We build in short cycles and share working increments, so you see real screens and flows early rather than waiting for a big reveal. This reduces rework and lets your team shape the product as understanding grows.",
          "After launch we support phased releases, monitoring and enhancements, so the product keeps improving based on actual usage.",
        ],
      },
      {
        heading: "Choosing the right starting package",
        paragraphs: [
          "Software Starter, from ₹3,50,000, suits a single focused tool such as an internal portal, a client dashboard or a booking system with up to three modules. It is the right choice when the problem is clear and you want a fast, low-risk first release.",
          "Software Growth, from ₹12,00,000, covers multi-module platforms with CRM or workflow-style logic, custom reporting and API integrations. Software Enterprise, from ₹45,00,000, is for SaaS products and large operational systems with complex permissions and multiple dashboards.",
          "Not sure which tier fits? Share your process or idea and we will recommend a scope, a phased plan and an honest estimate, including what can safely wait for a later release.",
        ],
      },
    ],
    audience:
      "Founders, operations leaders and enterprises that need software tailored to their process — CRM-like systems, portals, multi-role applications, SaaS products and workflow automation. It suits teams that have outgrown spreadsheets or are tired of forcing a generic tool to fit.",
    outcomes: [
      "One system of record replacing scattered spreadsheets and disconnected tools",
      "Role-based access so each team sees and does only what it should",
      "Dashboards and reports that give leadership real-time visibility",
      "Integrations with payments, messaging, CRM and accounting tools",
      "A scalable codebase and documentation that your team can own long term",
    ],
    timeline:
      "Software Starter projects (from ₹3,50,000, up to 3 modules) usually take 8–12 weeks. Growth multi-module builds (from ₹12,00,000) typically run 4–6 months in phases. Enterprise platforms (from ₹45,00,000) are planned as phased programmes, with a first release often within 4–5 months and further modules following.",
    techNotes:
      "We typically use TypeScript, React and Next.js on the frontend with Node.js backends, PostgreSQL or MongoDB depending on data shape, and REST or GraphQL APIs. Authentication, role-based permissions, audit logging, background jobs and automated deployments are standard. Cloud hosting is chosen for your latency, cost and compliance needs.",
    process: [
      { title: "Scope", text: "We map modules, roles, data model, integrations and success metrics, and agree on a phased plan." },
      { title: "Prototype", text: "Wireframes and interactive prototypes let your team validate flows before heavy engineering begins." },
      { title: "Engineer", text: "Secure backend, APIs, dashboards and role-based access are built in short, demonstrable cycles." },
      { title: "Test & deploy", text: "Functional, security and load testing, data migration where needed, and a controlled launch." },
      { title: "Scale", text: "Monitoring, training and iterative releases based on real usage." },
    ],
    relatedWork: [
      {
        name: "Custom CRM platform",
        summary:
          "A multi-module CRM-style system with lead pipelines, role-based access and reporting for internal sales operations, replacing spreadsheets with a single source of truth.",
      },
      {
        name: "AiClinzy",
        summary:
          "A product-style healthcare experience combining a polished interface with structured backend content and operational control.",
      },
    ],
    faqs: [
      {
        question: "What does custom software development cost in India?",
        answer:
          "Our Software Starter package begins at ₹3,50,000 for up to 3 modules. Growth multi-module builds start at ₹12,00,000. Enterprise platforms and SaaS systems start at ₹45,00,000. Exact cost depends on modules, integrations and timeline.",
      },
      {
        question: "Do you build SaaS products?",
        answer:
          "Yes. We design multi-tenant-ready architectures, subscription-ready flows, admin panels and scalable APIs for SaaS launches, and can start with an MVP before expanding.",
      },
      {
        question: "Can you integrate with our existing tools?",
        answer:
          "Yes. We connect CRMs, payment gateways, ERPs, accounting tools, WhatsApp APIs and internal databases through secure API integrations, and can migrate existing data.",
      },
      {
        question: "Who owns the source code?",
        answer:
          "Ownership and licensing terms are defined in the agreement. In typical engagements the client owns the delivered product code, and we provide documentation so you are never locked in.",
      },
      {
        question: "How do you handle changes in scope?",
        answer:
          "We work in phases with clear milestones. New requests are estimated before they are added, so you can choose to include them now or schedule them in a later release.",
      },
      {
        question: "Do you provide support after launch?",
        answer:
          "Yes. We offer monitoring, bug fixes and enhancements through care and dedicated support plans, so your platform stays reliable and keeps evolving.",
      },
      {
        question: "How long does custom software take to build?",
        answer:
          "Software Starter projects typically take 8–12 weeks, Growth builds 4–6 months in phases, and Enterprise platforms are planned as phased programmes, often with a first release in 4–5 months. Timelines depend on module count, integrations and how quickly feedback is shared.",
      },
    ],
    plansAnchor: "software",
    relatedSlugs: ["cms-admin-panels", "erp-business-management-systems", "ai-solutions-automation"],
  },
  {
    slug: "erp-business-management-systems",
    serviceId: "erp",
    title: "Custom ERP & Business Management Software in India | RWT",
    description:
      "Custom ERP and business management software in India — HR, inventory, finance, approvals and multi-branch operations in one system.",
    h1: "Custom ERP & Business Management Software in India",
    intro: [
      "We build custom ERP-style systems for Indian businesses that have outgrown spreadsheets and disconnected tools. Our work is shaped around your branches, approvals and reporting needs rather than a fixed vendor template.",
      "Growth usually exposes the same problems: attendance in one sheet, stock in another, approvals over WhatsApp, and reports compiled by hand at month end. Decisions slow down because nobody trusts the numbers.",
      "A custom ERP brings these functions into one connected system. Modules can include HR and attendance, payroll workflows, inventory, procurement, finance support, document control and department dashboards, all with role-based permissions.",
      "We are Delhi-based and implement across India, including multi-city and multi-branch organisations.",
    ],
    bodySections: [
      {
        heading: "Custom ERP versus packaged software",
        paragraphs: [
          "Packaged ERPs and accounting tools such as Tally or Zoho are strong when your processes match the standard model. When your approvals, branch rules or reporting are unusual, teams end up with workarounds, exports and parallel spreadsheets.",
          "Custom ERP development removes those workarounds. You define how the business works, and the software follows, with the freedom to extend it as the organisation changes. Many clients keep Tally for books while our system runs operations.",
        ],
      },
      {
        heading: "Modules we commonly build",
        paragraphs: [
          "HR modules cover employee records, attendance, leave, onboarding and payroll workflow support. Operations modules handle inventory, purchase requests, vendor records, task tracking and document management.",
          "Finance-adjacent modules support expense approvals, billing, receivables follow-up and management reporting. Dashboards then combine data across modules so leadership sees what matters without chasing teams.",
        ],
      },
      {
        heading: "Multi-branch and multi-role control",
        paragraphs: [
          "Organisations with several locations need consistency without losing local flexibility. We design branch-level permissions, central oversight and approval chains that mirror how your company actually delegates authority.",
          "Every action can be logged, so you can see who changed what and when. This improves accountability and makes audits and internal reviews far easier.",
        ],
      },
      {
        heading: "Start small, expand deliberately",
        paragraphs: [
          "Large ERP rollouts fail when they attempt everything at once. We recommend starting with three or four high-impact modules, getting adoption right, and then adding further modules in planned phases.",
          "Our ERP Foundation package starts at ₹8,00,000 for up to four modules. As you add departments, you can grow into the Growth suite from ₹30,00,000 or the Enterprise stack from ₹1,50,00,000.",
        ],
      },
      {
        heading: "Adoption, training and data migration",
        paragraphs: [
          "An ERP only works if people use it. We run role-specific training, create simple guides and provide support during early weeks, when most adoption problems appear.",
          "We also help migrate existing employee, stock and vendor data from spreadsheets and legacy tools, with validation steps so your new system starts from clean records.",
        ],
      },
      {
        heading: "What custom ERP development costs in India",
        paragraphs: [
          "ERP Foundation starts at ₹8,00,000 and covers up to four modules, usually HR, attendance, documents and reporting. ERP Growth Suite starts at ₹30,00,000 for eight to ten modules across HR, payroll, operations, finance, inventory and approvals.",
          "ERP Enterprise Stack starts at ₹1,50,00,000 for multi-location organisations needing end-to-end architecture, CRM, procurement, analytics and super-admin control. These are starting points, and the final figure depends on module count, branches, integrations and timeline.",
          "We confirm scope after a process-mapping workshop, so you receive a phased roadmap with clear costs per phase instead of a single opaque number.",
        ],
      },
    ],
    audience:
      "Growing SMEs, multi-location businesses, institutions, manufacturers and service organisations that need structured operations software — not another generic licence they cannot adapt. It fits leadership teams who want reliable numbers and managers who want fewer manual follow-ups.",
    outcomes: [
      "One connected system for HR, operations and department reporting",
      "Approval workflows that replace chat-based and email-based sign-offs",
      "Branch-wise and role-wise visibility with a full audit trail",
      "Cleaner data and faster management reports, without manual compilation",
      "A modular foundation that expands as new departments come on board",
    ],
    timeline:
      "ERP Foundation projects (from ₹8,00,000) typically take 3–5 months for the first four modules. Growth suites (from ₹30,00,000) are delivered in phases over 6–10 months. Enterprise stacks (from ₹1,50,00,000) are planned as multi-phase programmes of 12 months or more, with live releases along the way.",
    techNotes:
      "We build ERP systems as modular web applications with a relational database, strong permission models, workflow engines for approvals, and reporting layers for dashboards and exports. APIs allow connection with accounting software, biometric attendance devices, payment tools and messaging providers. Deployment is cloud-based with backups, monitoring and staged environments.",
    process: [
      { title: "Process map", text: "We document departments, approvals, reports and pain points through workshops with your team." },
      { title: "Module plan", text: "Modules are prioritised by impact and dependency, with a phased roadmap and budget." },
      { title: "Build & integrate", text: "Dashboards, permissions, workflows and integrations are developed in demonstrable sprints." },
      { title: "Migrate & train", text: "Existing data is cleaned and imported, and each role receives practical training." },
      { title: "Rollout", text: "Phased go-live with close support, then iterative improvements based on usage." },
    ],
    relatedWork: [
      {
        name: "Custom CRM platform",
        summary:
          "A multi-module CRM-style system with pipelines, role-based access and reporting — the same architecture patterns that underpin our ERP modules.",
      },
      {
        name: "Operations ERP foundation",
        summary:
          "HR and attendance-focused operational modules with admin controls for a multi-team organisation, designed to expand into further departments.",
      },
    ],
    faqs: [
      {
        question: "How is custom ERP different from Tally or Zoho?",
        answer:
          "Packaged tools fit standard accounting or CRM patterns. Custom ERP is built for your exact workflows, roles and multi-branch rules when off-the-shelf software forces workarounds. Many clients keep Tally for accounts and use custom ERP for operations.",
      },
      {
        question: "What does custom ERP cost in India with RWT?",
        answer:
          "ERP Foundation starts at ₹8,00,000 for up to four modules. Growth suites start at ₹30,00,000. Enterprise stacks start at ₹1,50,00,000, based on module count, locations and integrations.",
      },
      {
        question: "Can you start with only a few modules?",
        answer:
          "Yes, and we recommend it. Most clients begin with three or four critical modules, such as HR, attendance, documents and reporting, and expand as adoption grows.",
      },
      {
        question: "Can the ERP work across multiple branches?",
        answer:
          "Yes. We design branch-level permissions, central dashboards and approval chains so each location works independently while leadership keeps full visibility.",
      },
      {
        question: "Can you migrate our existing data?",
        answer:
          "Yes. We import data from spreadsheets and older systems, run validation checks, and agree a cut-over plan so records are accurate on day one.",
      },
      {
        question: "Is the ERP accessible on mobile?",
        answer:
          "Yes. Web interfaces are responsive for phones and tablets, and a dedicated mobile app can be added for field teams if needed.",
      },
      {
        question: "How long does an ERP implementation take?",
        answer:
          "A Foundation build with four modules typically takes 3–5 months. Growth suites are delivered in phases over 6–10 months, and enterprise programmes run 12 months or more, with live releases along the way so teams benefit early.",
      },
    ],
    plansAnchor: "erp",
    relatedSlugs: ["custom-software-development", "cms-admin-panels", "ai-solutions-automation"],
  },
  {
    slug: "cms-admin-panels",
    serviceId: "cms",
    title: "Custom CMS & Admin Panel Development in India | RWT",
    description:
      "Custom CMS, admin panel and dashboard development in India. Content control, user management, role-based access and operational backends.",
    h1: "Custom CMS & Admin Panel Development in India",
    intro: [
      "A strong frontend needs a strong backend. We build custom CMS panels, admin dashboards and super-admin systems so teams in India can manage content, users, leads and operations without waiting on developers.",
      "Many products launch with a beautiful interface and a painful back office: edits require a developer, leads sit in email, and nobody can see what users are doing. The result is slower teams and growing technical dependency.",
      "We design panels for clarity and daily use, with sensible navigation, searchable tables, clear permissions and audit-friendly records.",
      "Based in Delhi, we deliver CMS and admin systems for businesses across India, either alongside a new website or app, or as an upgrade to an existing product.",
    ],
    bodySections: [
      {
        heading: "CMS panels for content control",
        paragraphs: [
          "A custom CMS lets your team edit pages, manage blogs, update images and publish offers on their own. We model content around your real needs — services, case studies, locations, testimonials, FAQs — rather than forcing everything into generic posts.",
          "CMS Essentials starts at ₹60,000 and typically includes page controls, media management, enquiry handling and a basic admin dashboard.",
        ],
      },
      {
        heading: "Admin panels for daily operations",
        paragraphs: [
          "Operational admin panels manage users, leads, bookings, orders, documents and approvals. We build filters, exports, bulk actions and status workflows that match how your team actually works through the day.",
          "The Admin Operations Suite starts at ₹2,00,000 and adds role-based access, data modules, lead and user management, and basic analytics.",
        ],
      },
      {
        heading: "Super-admin and multi-role systems",
        paragraphs: [
          "Platforms with several teams, partners or branches need layered control. A super-admin system lets leadership define roles, assign permissions, monitor activity and see consolidated reports across the whole product.",
          "Super Admin systems start at ₹7,50,000 and are designed around your approval boundaries, so every user sees the right data and nothing more.",
        ],
      },
      {
        heading: "Security, permissions and audit trails",
        paragraphs: [
          "Back-end tools hold your most sensitive data. We apply strong authentication, role-based permissions, input validation and activity logs by default, so access is controlled and changes are traceable.",
          "Where required, we add two-step verification, IP restrictions and data export controls, depending on the sensitivity of the information.",
        ],
      },
      {
        heading: "Adding admin tooling to an existing site or product",
        paragraphs: [
          "You do not always need a rebuild. After a stack audit, we can retrofit a CMS or admin layer onto an existing website or app, connecting to its database and content.",
          "In some cases a partial rebuild of the backend is cleaner and cheaper in the long run; we will recommend the better path and explain why.",
        ],
      },
      {
        heading: "How CMS, admin and super-admin systems differ",
        paragraphs: [
          "A CMS is about content: pages, blogs, images and offers. An admin panel is about operations: leads, users, approvals and records. A super-admin system is about governance: roles, permissions, team dashboards and organisation-wide reporting.",
          "Many Indian businesses start with CMS Essentials from ₹60,000, add an Admin Operations Suite from ₹2,00,000 as operations grow, and move to a Super Admin Control System from ₹7,50,000 when layered teams and branches appear.",
          "Because we design these as one coherent backend, upgrading does not mean starting again. Earlier decisions about data and roles carry forward into the larger system.",
          "Good panels are also judged by what they prevent: duplicate records, accidental deletions, unauthorised edits and unanswered enquiries. We add confirmations, validations, status tracking and activity history so that day-to-day mistakes are caught early and are easy to reverse.",
        ],
      },
    ],
    audience:
      "Businesses that need internal control — content teams, operations managers, support teams and products with many users. It suits companies whose website, app or portal is live but whose back office is still manual, fragile or dependent on one developer.",
    outcomes: [
      "Non-technical staff can update content, media and offers independently",
      "Leads, users and requests are managed in one searchable place",
      "Role-based access limits what each team member can see and change",
      "Activity logs and approvals improve accountability",
      "Reduced developer dependency and faster day-to-day operations",
    ],
    timeline:
      "CMS Essentials (from ₹60,000) is typically delivered in 2–4 weeks. Admin Operations Suites (from ₹2,00,000) usually take 6–10 weeks. Super Admin systems (from ₹7,50,000) take 3–5 months depending on roles, modules and reporting. Retrofit projects need a short audit first to confirm scope.",
    techNotes:
      "Panels are built as secure web applications with React or Next.js interfaces and Node.js APIs, using PostgreSQL or MongoDB. We implement role-based access control, activity logging, file and media handling, search and filtering, and export features. Headless CMS patterns allow the same content to power websites and mobile apps.",
    process: [
      { title: "Roles", text: "We define who can view, create, edit, approve and publish, and map the permissions that follow." },
      { title: "Modules", text: "Content types, media, users, leads, reports and workflows are scoped and prioritised." },
      { title: "Design", text: "Panel layouts are prototyped around the daily tasks of your team." },
      { title: "Build", text: "Secure panels with audit-friendly structure, integrations and tested workflows." },
      { title: "Train", text: "Practical handover so non-technical staff operate confidently." },
    ],
    relatedWork: [
      {
        name: "AiClinzy",
        summary:
          "Healthcare-oriented digital product surfaces with CMS and admin control for content and operational updates, so non-technical staff can keep information current.",
      },
      {
        name: "Visa Inspector",
        summary:
          "Admin-ready enquiry and content workflows supporting a service-heavy website, with structured lead handling and editable service pages.",
      },
      {
        name: "Custom CRM platform",
        summary:
          "Role-based admin and reporting layers for internal sales operations, showing how admin tooling scales into a complete system.",
      },
    ],
    faqs: [
      {
        question: "How much does a custom CMS or admin panel cost?",
        answer:
          "CMS Essentials start at ₹60,000. Admin Operations Suite starts at ₹2,00,000. Super Admin systems start at ₹7,50,000. Cost depends on modules, roles and integrations.",
      },
      {
        question: "Can you add an admin panel to our existing website?",
        answer:
          "Yes. After a technical audit we can retrofit CMS and admin tooling onto an existing site, or rebuild the backend cleanly if the current structure would limit you.",
      },
      {
        question: "What is the difference between a CMS and an admin panel?",
        answer:
          "A CMS focuses on content such as pages, blogs and media. An admin panel manages operations such as users, leads, orders and approvals. Many projects combine both in one interface.",
      },
      {
        question: "Can we set custom roles and permissions?",
        answer:
          "Yes. Permissions are designed around your teams and approval rules, from simple editor and admin roles to layered hierarchies.",
      },
      {
        question: "Will the panel work for our mobile app too?",
        answer:
          "Yes. A single backend can serve a website and mobile apps, so content and data are managed once and shown everywhere.",
      },
      {
        question: "Will our team be trained to use it?",
        answer:
          "Yes. Handover includes role-specific training and simple guides, plus a support window for questions during the first weeks.",
      },
      {
        question: "How long does it take to build a CMS or admin panel?",
        answer:
          "CMS Essentials are typically delivered in 2–4 weeks, Admin Operations Suites in 6–10 weeks, and Super Admin systems in 3–5 months depending on roles, modules and reporting. A short audit comes first for retrofit projects.",
      },
      {
        question: "Can the admin panel connect to other tools?",
        answer:
          "Yes. We integrate panels with CRMs, WhatsApp and email providers, payment gateways, analytics and automation or AI tools through APIs, so data flows without manual copying.",
      },
    ],
    plansAnchor: "cms",
    relatedSlugs: ["website-design-development", "custom-software-development", "ai-solutions-automation"],
  },
  {
    slug: "ai-solutions-automation",
    serviceId: "ai",
    title: "AI Chatbot & Automation Company in India | RWT",
    description:
      "AI chatbot and business automation company in India. Website assistants, lead qualification bots, and workflow automation that save real time.",
    h1: "AI Chatbot & Business Automation Company in India",
    intro: [
      "We implement practical AI for Indian businesses — chatbots that answer questions and qualify leads, assistants trained on your own knowledge base, and automations that remove repetitive work.",
      "The goal is useful AI: fewer missed enquiries, faster support responses and cleaner internal workflows. We avoid hype demos and focus on use cases where time or revenue is measurably at stake.",
      "Most teams lose hours every week to the same tasks: answering identical questions, copying data between tools, chasing follow-ups and sorting incoming leads. These are ideal candidates for well-designed automation.",
      "Rise With Tech is based in Delhi and builds AI solutions for businesses across India, integrating with the websites, CRMs and messaging channels they already use.",
    ],
    bodySections: [
      {
        heading: "AI chatbots that answer and qualify",
        paragraphs: [
          "A website assistant can respond to common questions at any hour, guide visitors to the right service, and capture contact details before they leave. We train bots on your FAQs, service pages, brochures and policies, so answers are accurate and on-brand.",
          "Lead qualification flows ask the right questions — budget, timeline, location, requirement — and pass structured enquiries to your team, so salespeople spend time on the best opportunities.",
        ],
      },
      {
        heading: "Knowledge-grounded assistants",
        paragraphs: [
          "Generic AI can invent answers. We use retrieval-based approaches that ground responses in your approved content, with fallbacks that hand over to a human when confidence is low.",
          "Internal assistants can also help staff search policies, SOPs and documents, reducing the time spent asking colleagues the same questions.",
        ],
      },
      {
        heading: "Workflow and process automation",
        paragraphs: [
          "Beyond chat, we automate document sorting, data entry, report generation, notifications, follow-up reminders and approval routing. Each automation connects to your CRM, CMS, admin panel or spreadsheets through APIs.",
          "We start with one or two high-return workflows, prove the time saved, and then extend further. This keeps risk low and results visible.",
        ],
      },
      {
        heading: "Channels, integration and handover to humans",
        paragraphs: [
          "AI should work where your customers are: your website, WhatsApp or other messaging channels, subject to provider requirements. We integrate with CRMs and dashboards so every conversation becomes a trackable record.",
          "Good automation always includes a clear human escalation path. Customers can reach a person easily, and your team sees the full conversation context.",
        ],
      },
      {
        heading: "Responsible, secure AI",
        paragraphs: [
          "We design access controls and data boundaries before connecting sensitive sources, and keep private information out of places it does not belong. Clear logging lets you review how the assistant behaves.",
          "After launch we review transcripts, refine prompts and knowledge sources, and track real metrics such as resolved queries and qualified leads.",
        ],
      },
      {
        heading: "Where to start with AI in your business",
        paragraphs: [
          "The best first project is usually narrow and measurable: a website assistant that answers your top 30 questions, or an automation that routes and scores incoming leads. These deliver visible results within weeks and build internal confidence.",
          "AI Starter, from ₹1,50,000, packages exactly this: a chatbot, knowledge-base integration, lead capture logic and one workflow automation. AI Business Automation, from ₹7,50,000, extends AI into CRM, CMS and admin integrations, lead qualification and wider process automation.",
          "AI Enterprise Systems, from ₹35,00,000, are for organisations building copilots, multi-department automation and knowledge retrieval at scale. We help you choose the tier that matches your readiness, rather than the largest one.",
          "Whichever tier you choose, we agree success metrics up front — for example the share of questions resolved without staff, the time saved per week, or the number of qualified leads captured — so the value of the project is visible and not a matter of opinion.",
        ],
      },
    ],
    audience:
      "Support, sales and operations teams ready to automate FAQs, lead handling and repetitive admin tasks. It suits clinics, education providers, service firms, e-commerce brands and enterprises that receive many similar questions or process high volumes of routine requests.",
    outcomes: [
      "Round-the-clock first response to website visitors and enquiries",
      "Structured, pre-qualified leads delivered to your team or CRM",
      "Less staff time spent on repetitive questions and data entry",
      "Answers grounded in your approved content, with human handover",
      "Measurable reporting on conversations, resolutions and lead quality",
    ],
    timeline:
      "AI Starter projects (from ₹1,50,000) typically go live in 3–5 weeks, depending on how ready your knowledge content is. Business automation suites (from ₹7,50,000) take 2–4 months with CRM and workflow integrations. Enterprise AI systems (from ₹35,00,000) are phased over several months, starting with a pilot department.",
    techNotes:
      "We use large language models with retrieval over your documents, structured prompts, guardrails and fallback logic. Integrations are built through APIs and webhooks into websites, CRMs, admin panels and messaging providers. Conversations and automation events are logged for review, and access is controlled by role.",
    process: [
      { title: "Use cases", text: "We pick high-return automations first, based on volume, repetition and business value." },
      { title: "Knowledge prep", text: "FAQs, documents and policies are collected, cleaned and structured for the assistant." },
      { title: "Build & integrate", text: "Chatbots and workflows are connected to your website, CRM, WhatsApp or admin tools." },
      { title: "Pilot", text: "A controlled launch with human oversight to test accuracy and handover quality." },
      { title: "Improve", text: "Transcripts and metrics guide prompt, content and workflow refinements." },
    ],
    relatedWork: [
      {
        name: "AiClinzy",
        summary:
          "An AI-enabled healthcare digital experience with assistant-style interaction patterns for patient-facing flows, showing how conversational design can simplify complex information.",
      },
      {
        name: "Custom CRM platform",
        summary:
          "A CRM-style platform whose pipelines and lead records are the natural destination for chatbot-qualified enquiries and automated follow-ups.",
      },
    ],
    faqs: [
      {
        question: "How much does an AI chatbot cost in India?",
        answer:
          "AI Starter packages begin at ₹1,50,000. Business automation suites start at ₹7,50,000. Enterprise AI systems start at ₹35,00,000. Cost depends on integrations, knowledge sources and automation scope.",
      },
      {
        question: "Can AI connect to our CRM or website?",
        answer:
          "Yes. We integrate chat and automation with websites, admin panels, CRMs and common messaging channels, so conversations and leads flow into your existing systems.",
      },
      {
        question: "Will the chatbot only use our own information?",
        answer:
          "Yes. We ground answers in your FAQs, website content and documents, and configure fallbacks so the bot hands over to your team instead of guessing.",
      },
      {
        question: "Can AI work on WhatsApp?",
        answer:
          "WhatsApp integrations can be scoped based on provider requirements and approvals. We advise on the practical path during discovery.",
      },
      {
        question: "Is our data safe with AI tools?",
        answer:
          "We design access controls and data boundaries before connecting any sensitive source, and choose providers and settings that match your privacy needs.",
      },
      {
        question: "Will AI replace our support team?",
        answer:
          "No. It handles repetitive questions so your people can focus on complex and high-value conversations, with smooth handover between the two.",
      },
      {
        question: "How long does it take to launch an AI chatbot?",
        answer:
          "AI Starter projects typically go live in 3–5 weeks if your FAQs and documents are ready. Business automation suites take 2–4 months because they involve CRM and workflow integrations, and enterprise systems are phased from a pilot department.",
      },
      {
        question: "How do you keep AI answers accurate?",
        answer:
          "We ground responses in approved content, set fallbacks for low-confidence questions, log conversations for review, and refine knowledge sources every month, so accuracy improves with real usage.",
      },
    ],
    plansAnchor: "ai",
    relatedSlugs: ["custom-software-development", "digital-marketing", "cms-admin-panels"],
  },
  {
    slug: "fintech-platforms",
    serviceId: "fintech",
    title: "FinTech Software Development Company in India | RWT",
    description:
      "FinTech software and financial platform development in India — dashboards, wallets, payments, KYC-ready flows and secure admin systems.",
    h1: "FinTech Software Development Company in India",
    intro: [
      "We build FinTech-focused digital products for Indian startups and financial operators: user dashboards, wallet-style account views, payment workflows, subscription billing and KYC-ready onboarding journeys.",
      "Financial software carries a higher trust burden than most products. Users must feel confident about every balance, status and confirmation, and operators need precise control over transactions, approvals and reporting.",
      "Security, clarity and scalable architecture come first, so the product stays dependable as volume grows. We design interfaces that explain money movement plainly and reduce user errors.",
      "Rise With Tech is based in Delhi and works with FinTech teams across India, from early MVPs to platforms preparing for scale.",
    ],
    bodySections: [
      {
        heading: "Products we build for finance",
        paragraphs: [
          "Common builds include customer dashboards with account and transaction views, wallet and ledger systems, lending or investment workflows, subscription and billing platforms, and partner or agent portals.",
          "Behind every customer interface sits an operations panel: transaction monitoring, user management, approvals, reconciliation views and reporting for finance teams.",
        ],
      },
      {
        heading: "Onboarding, KYC-ready journeys and trust",
        paragraphs: [
          "Onboarding is where many FinTech products lose users. We design step-by-step journeys that collect required details clearly, support document upload and verification flows, and keep users informed about progress.",
          "Our MVP provides a secure onboarding foundation. Growth and enterprise scopes extend this into fuller KYC-ready journeys. Regulatory and licensing advice remains with your compliance partners; we implement the technical controls you specify.",
        ],
      },
      {
        heading: "Payments and integrations",
        paragraphs: [
          "We integrate major Indian payment gateways, UPI-oriented flows, notification providers and accounting systems. Webhooks, retries and idempotent handling reduce failed or duplicated transactions.",
          "Enterprise scopes often connect with existing banking or finance cores through APIs, so new digital products can sit alongside established systems.",
        ],
      },
      {
        heading: "Security and operational discipline",
        paragraphs: [
          "We apply encryption, strict access control, session security, audit logs and careful secrets management as standard. Sensitive operations can require additional approvals or verification.",
          "Release discipline matters as much as code. We use staged environments, automated checks and monitoring to reduce the risk of changes reaching production unnoticed.",
        ],
      },
      {
        heading: "From MVP to enterprise: choosing the right scope",
        paragraphs: [
          "FinTech MVP, from ₹6,00,000, covers onboarding, a dashboard, account and transaction views, an admin panel and payment gateway integration. It is meant to validate your core workflow with real users quickly and safely.",
          "FinTech Growth Platform, from ₹20,00,000, adds advanced dashboards, account systems, transaction controls, reporting, subscription workflows, super-admin tooling and KYC-ready journey support. It suits products that have proven demand and need production-grade operations.",
          "FinTech Enterprise Platform, from ₹80,00,000, is for established products needing multi-user architecture, operational panels, payment ecosystem integration and high-scale deployment planning.",
        ],
      },
      {
        heading: "Reporting, reconciliation and operations",
        paragraphs: [
          "Finance teams live in reports. We build views for transaction status, failed or pending payments, settlement summaries and user activity, with filters and exports that make daily reconciliation faster and less error-prone.",
          "Operational visibility also helps customer support. When an agent can see a user's account history and transaction states in one place, queries are resolved faster and with fewer escalations.",
          "Over time, these same data foundations support analytics, fraud-review workflows and AI-assisted support, extending the product without rework.",
          "We also plan for the unglamorous cases that define trust in finance: duplicate requests, delayed gateway callbacks, partial failures and manual corrections. Clear states, retries and audit trails make these situations manageable for both users and operators.",
        ],
      },
    ],
    audience:
      "FinTech founders, NBFCs exploring digital products, payment and lending startups, and finance teams building transaction-heavy workflows. It suits teams that need an experienced engineering partner with a security-first mindset and a clear MVP-to-scale path.",
    outcomes: [
      "A trustworthy customer experience for accounts, balances and transactions",
      "KYC-ready onboarding foundations that can expand with your needs",
      "Payment gateway integrations with reliable status handling",
      "Admin and operations panels for monitoring, approvals and reporting",
      "A scalable architecture ready for growth in users and transaction volume",
    ],
    timeline:
      "A FinTech MVP (from ₹6,00,000) typically takes 3–4 months. Growth platforms (from ₹20,00,000) usually run 6–9 months in phases. Enterprise platforms (from ₹80,00,000) are planned as multi-phase programmes, with integration and security reviews at each stage.",
    techNotes:
      "We build with TypeScript, React or Next.js frontends, Node.js services, relational databases suited to ledger-style data, and queue-based processing for payments and notifications. Encryption in transit and at rest, role-based access, audit logging, rate limiting and monitoring are part of the baseline. Mobile apps can share the same secure APIs.",
    process: [
      { title: "Compliance-aware UX", text: "We map onboarding, verification and sensitive data flows with your compliance inputs." },
      { title: "Core product", text: "Accounts, transactions, dashboards and admin controls are designed and built." },
      { title: "Integrations", text: "Payment gateways, notifications and operational tooling are connected and tested." },
      { title: "Security review", text: "Access control, data protection, logging and failure scenarios are reviewed before launch." },
      { title: "Launch & monitor", text: "Staged release with monitoring, alerts and a structured improvement plan." },
    ],
    relatedWork: [
      {
        name: "Financial dashboard MVP",
        summary:
          "A secure account and transaction-oriented dashboard foundation with admin oversight, designed to evolve into a full product.",
      },
      {
        name: "Custom CRM platform",
        summary:
          "Role-based pipelines and reporting architecture that informs how we structure lead, customer and agent workflows in finance products.",
      },
    ],
    faqs: [
      {
        question: "What does FinTech platform development cost?",
        answer:
          "FinTech MVP starts at ₹6,00,000. Growth platforms start at ₹20,00,000. Enterprise platforms start at ₹80,00,000. Scope depends on features, integrations and security requirements.",
      },
      {
        question: "Do you integrate payment gateways?",
        answer:
          "Yes. We integrate major Indian payment gateways and design admin tooling around transaction visibility, status tracking and reconciliation.",
      },
      {
        question: "Do you handle RBI licensing or compliance?",
        answer:
          "We build software. Licensing and compliance advice remain with your legal and compliance partners, and we implement the technical controls they specify.",
      },
      {
        question: "Is KYC part of the MVP?",
        answer:
          "The MVP includes a secure onboarding foundation. Fuller KYC-ready journeys with verification flows are part of Growth and Enterprise scopes.",
      },
      {
        question: "Can you build both web and mobile apps?",
        answer:
          "Yes. A shared secure backend can power a web dashboard and Android or iOS apps, which we can deliver in phases.",
      },
      {
        question: "Can you work with our existing systems?",
        answer:
          "Yes. We integrate with existing finance and banking systems through APIs, subject to the access and documentation your partners provide.",
      },
      {
        question: "How long does it take to build a FinTech platform?",
        answer:
          "A FinTech MVP typically takes 3–4 months, Growth platforms 6–9 months in phases, and Enterprise platforms are planned as multi-phase programmes with security and integration reviews at each stage.",
      },
    ],
    plansAnchor: "fintech",
    relatedSlugs: ["custom-software-development", "mobile-app-development", "ai-solutions-automation"],
  },
  {
    slug: "mobile-app-development",
    serviceId: "mobile",
    title: "Mobile App Development Company in India | RWT",
    description:
      "Mobile app development company in India for Android, iOS and Flutter cross-platform apps. MVP to enterprise — clear pricing and delivery.",
    h1: "Mobile App Development Company in India",
    intro: [
      "Rise With Tech is a mobile app development company in India building Android, iOS and Flutter cross-platform apps for startups and established businesses. We are Delhi-based and deliver nationwide.",
      "Mobile is where many Indian customers prefer to browse, order, pay and communicate. A well-designed app can improve retention and make your service part of a customer's daily routine.",
      "From focused MVPs to apps with admin panels, notifications and complex user journeys, we design for usability and long-term maintainability, not just a quick first release.",
      "Need a clear budget? Our App MVP starts at ₹2,50,000. See Plans for growth and enterprise tiers, including app development cost in India guidance by scope.",
    ],
    bodySections: [
      {
        heading: "Choosing between native and cross-platform",
        paragraphs: [
          "Flutter is a strong default when one codebase can serve Android and iOS well, reducing cost and keeping both platforms in sync. For apps with heavy device-specific features, native development may be the better choice.",
          "We recommend the approach after understanding your users, devices, performance needs and roadmap, rather than defaulting to one technology.",
        ],
      },
      {
        heading: "MVP-first development for startups",
        paragraphs: [
          "Our App MVP, from ₹2,50,000, focuses on a single platform, core screens, authentication, basic backend integration and push notifications. It lets you test the idea with real users before investing in a wider build.",
          "We help prioritise features ruthlessly. Everything not needed to prove value is scheduled for later, which protects both budget and timeline.",
        ],
      },
      {
        heading: "Apps with admin control and backend",
        paragraphs: [
          "Most commercial apps need a back office: managing users, content, orders, notifications and reports. Our App Growth package, from ₹7,50,000, includes custom UI for 15–25 screens, admin integration, user dashboards, APIs and analytics.",
          "Enterprise apps, from ₹25,00,000, add Android and iOS delivery, complex journeys, role-based admin and scalable backends.",
        ],
      },
      {
        heading: "UX that fits Indian users",
        paragraphs: [
          "We design for varied devices, patchy connectivity and diverse user comfort levels. This means light screens, clear language, offline-aware behaviour where useful, and simple, forgiving flows.",
          "Support for local payment methods, OTP-based login and regional language needs can be built in where your audience requires it.",
        ],
      },
      {
        heading: "Store launch and after-release support",
        paragraphs: [
          "We guide Play Store and App Store submissions, including listings, screenshots, privacy requirements and review feedback. Crash monitoring and analytics are set up from the beginning.",
          "After launch we support OS updates, bug fixes and new features, so your app stays compatible and competitive.",
        ],
      },
      {
        heading: "What drives app development cost in India",
        paragraphs: [
          "The main cost drivers are the number of screens, the complexity of user journeys, the backend and admin requirements, third-party integrations and the number of platforms. A simple one-platform MVP costs far less than a multi-role app with payments, dashboards and reporting.",
          "App MVP starts at ₹2,50,000, App Growth at ₹7,50,000 and App Enterprise at ₹25,00,000. Within each tier, we give a fixed scope in the proposal so you can compare like with like.",
          "To keep cost under control, we recommend launching with the smallest feature set that proves value, collecting usage data, and funding the next release from what you learn.",
          "Running costs are worth planning too: cloud hosting, push notification and SMS services, map or payment fees, store developer accounts and ongoing maintenance. We list these in the proposal so your first-year budget is realistic, not just the build fee.",
        ],
      },
    ],
    audience:
      "Startups validating an MVP, businesses extending services to mobile, and enterprises needing Android and iOS with backend control. It suits teams who want a clear scope, honest advice on platform choice, and a partner who will still be around after store approval.",
    outcomes: [
      "A store-ready app with clean, usable screens and reliable core flows",
      "Authentication, push notifications and analytics built in",
      "Admin panel and APIs to manage content, users and data",
      "A codebase structured for new features and OS updates",
      "Clear budget and scope aligned to MVP, growth or enterprise needs",
    ],
    timeline:
      "App MVPs (from ₹2,50,000) usually take 8–12 weeks. App Growth builds (from ₹7,50,000) run 4–6 months. Enterprise apps (from ₹25,00,000) are phased over 6–12 months. Store review typically adds a few days to a couple of weeks.",
    techNotes:
      "We use Flutter for cross-platform apps and native Android or iOS where needed, paired with Node.js APIs, secure authentication, push notification services and analytics. Backends are cloud-hosted with monitoring and automated deployment. State management, offline handling and modular architecture keep the app maintainable.",
    process: [
      { title: "Product brief", text: "We define users, screens, platforms and must-have features, then prioritise for release." },
      { title: "UI/UX", text: "Interactive prototypes test flows that feel native and conversion-aware." },
      { title: "Build", text: "Flutter or native development with API integrations and an admin backend." },
      { title: "Test", text: "Device testing, performance checks and beta feedback before release." },
      { title: "Store & support", text: "Store submission support, monitoring, and upgrades after launch." },
    ],
    relatedWork: [
      {
        name: "Business operations app",
        summary:
          "A cross-platform business app foundation with authenticated user flows and admin-linked data, built to support day-to-day operations from a phone.",
      },
      {
        name: "AiClinzy",
        summary:
          "A healthcare-oriented product experience whose interface patterns inform how we design simple, trust-led mobile journeys.",
      },
    ],
    faqs: [
      {
        question: "What is app development cost in India with RWT?",
        answer:
          "App MVP starts at ₹2,50,000. App Growth (cross-platform) starts at ₹7,50,000. App Enterprise starts at ₹25,00,000. Cost depends on screens, integrations and backend complexity.",
      },
      {
        question: "Do you build Flutter apps?",
        answer:
          "Yes. Flutter is a strong default for cross-platform delivery when one codebase serves Android and iOS well, saving cost and time.",
      },
      {
        question: "Should I build for Android first or both platforms?",
        answer:
          "It depends on your audience. Many Indian products start on Android for reach, while premium or business audiences may need iOS early. We advise based on your users.",
      },
      {
        question: "Do you also build the backend and admin panel?",
        answer:
          "Yes. We build APIs and admin tools so you can manage users, content and data, without depending on third-party tools for everything.",
      },
      {
        question: "Can you help publish the app on the stores?",
        answer:
          "Yes. We support listing preparation, submission and review feedback on both Google Play and the Apple App Store.",
      },
      {
        question: "Do you only work in Delhi NCR?",
        answer:
          "No. We are Delhi-based and deliver app projects across India through remote collaboration and regular demos.",
      },
      {
        question: "How long does it take to build a mobile app?",
        answer:
          "An MVP typically takes 8–12 weeks, a growth-stage cross-platform app 4–6 months, and an enterprise app 6–12 months in phases. Store review adds a few days to a couple of weeks after submission.",
      },
      {
        question: "Will you support the app after launch?",
        answer:
          "Yes. We provide bug fixes, compatibility updates for new Android and iOS versions, monitoring and new feature development through care plans, so the app stays stable and keeps improving.",
      },
    ],
    plansAnchor: "mobile",
    relatedSlugs: ["custom-software-development", "fintech-platforms", "branding-visual-identity"],
  },
  {
    slug: "branding-visual-identity",
    serviceId: "branding",
    title: "Logo & Brand Identity Design Company in India | RWT",
    description:
      "Logo and brand identity design company in India. Logos, brand guidelines, visual systems and marketing assets that look established.",
    h1: "Logo & Brand Identity Design Company in India",
    intro: [
      "We help Indian businesses look as serious as they are. Our branding work covers logo suites, colour and typography systems, brand guidelines and digital design kits that stay consistent across web, social and sales material.",
      "Many good businesses lose trust because their visuals are inconsistent: a different logo version on every platform, mismatched colours and decks that look unrelated to the website. Buyers notice, even if they cannot say why.",
      "Our approach connects brand to real use. Identity is designed alongside website and product UI, so it works on a phone screen, a proposal deck and a social post.",
      "Rise With Tech is based in Delhi and creates brand identities for businesses across India.",
    ],
    bodySections: [
      {
        heading: "Positioning before pixels",
        paragraphs: [
          "Strong identity begins with clarity: who you serve, how you want to be perceived and how you differ from competitors. We run a focused discovery to capture this before any design work starts.",
          "This keeps the work grounded in strategy, so the logo and visual system express a deliberate position rather than just a pleasing shape.",
        ],
      },
      {
        heading: "Logo and identity design",
        paragraphs: [
          "We explore directions, refine a primary mark, and prepare variations for light and dark backgrounds, small sizes and social avatars. Colour palettes and typography are chosen for legibility and character.",
          "Brand Starter, from ₹35,000, delivers a practical first identity with logo, colour, type direction, social templates and a basic usage guide.",
        ],
      },
      {
        heading: "Brand systems and guidelines",
        paragraphs: [
          "As teams grow, consistency requires rules. Brand Growth, from ₹90,000, adds a fuller logo suite, a visual system, a social design kit, business profile or pitch deck design, and brand guidelines.",
          "Guidelines cover colour, type, spacing, imagery and digital usage, so anyone creating material for you can stay on-brand.",
        ],
      },
      {
        heading: "Digital design language",
        paragraphs: [
          "Brand System Pro, from ₹2,50,000, extends identity into website visual direction, extended guidelines, a social system and a UI design language starter library.",
          "This is ideal when a rebrand coincides with a new website or product, as the visual rules carry straight into development.",
        ],
      },
      {
        heading: "Why consistent branding pays back",
        paragraphs: [
          "Consistency makes a business look established. When your logo, colours, tone and layouts stay the same across your website, social media, proposals and packaging, customers begin to recognise and trust you more quickly.",
          "It also saves money. Clear guidelines mean freelancers, printers and agencies produce usable work first time, with fewer revision rounds and less back-and-forth.",
          "For Indian businesses competing in crowded categories, a sharper visual identity often shortens the sales conversation, because the first impression already communicates quality.",
        ],
      },
      {
        heading: "Branding alongside website and product design",
        paragraphs: [
          "Brand work delivers the most value when it connects directly to digital design. We prepare colours, type scales and component styles so that website and app teams can use them without reinterpretation.",
          "If you need both, we can sequence the work so the identity is approved first and the website follows, or run them in parallel with shared checkpoints. Website plans start at ₹25,000, and app MVPs at ₹2,50,000.",
          "This avoids the common situation where a new logo is applied on top of an old, mismatched website.",
          "We also keep the identity flexible. A good system includes primary and secondary colours, accessible contrast, icon styles and spacing rules, so that new pages, campaigns and product screens can be created later without a designer reinventing the look each time.",
        ],
      },
    ],
    audience:
      "New businesses, rebrands and teams that need a coherent visual system before or alongside a website rebuild. It also suits companies preparing for fundraising, partnerships or expansion who want sales material to look as credible as the business is.",
    outcomes: [
      "A distinctive, practical logo suite for web, print and social use",
      "Defined colour and typography systems for consistent design",
      "Templates and kits for social media and presentations",
      "Brand guidelines your team and vendors can follow",
      "Visual direction that carries into website and product design",
    ],
    timeline:
      "Brand Starter (from ₹35,000) typically takes 2–3 weeks. Brand Growth (from ₹90,000) usually takes 4–6 weeks. Brand System Pro (from ₹2,50,000) takes 6–10 weeks, depending on the number of touchpoints and rounds of feedback.",
    techNotes:
      "We design in vector-first workflows for scalable logos and deliver files in formats for web, print and social. Design systems are documented with colour values, type scales, spacing and component examples, so developers and marketers can apply them accurately. Where a website follows, tokens and styles are handed over for direct use.",
    process: [
      { title: "Positioning", text: "We study audience, tone and competitive context through a structured discovery." },
      { title: "Identity", text: "Logo directions, colour, type and usage rules are explored and refined with you." },
      { title: "System", text: "Social kits, decks and web visual direction extend the identity across touchpoints." },
      { title: "Guidelines", text: "A clear document explains how to apply the brand correctly and consistently." },
      { title: "Handover", text: "Final files, templates and support so your team can start using the brand immediately." },
    ],
    relatedWork: [
      {
        name: "Brand system for digital launch",
        summary:
          "Identity and visual direction prepared for website and campaign consistency, so launch assets felt like one coherent brand.",
      },
      {
        name: "Visa Inspector",
        summary:
          "A service website where clear visual hierarchy and consistent styling help build trust with prospective clients.",
      },
    ],
    faqs: [
      {
        question: "How much does a logo or brand package cost?",
        answer:
          "Brand Starter starts at ₹35,000. Brand Growth starts at ₹90,000. Brand System Pro starts at ₹2,50,000. The right tier depends on how many touchpoints you need.",
      },
      {
        question: "How many logo concepts will we see?",
        answer:
          "We explore directions during discovery and refine a primary mark with you. The exact number of concepts and revision rounds is confirmed in the proposal.",
      },
      {
        question: "Do you design for websites and social together?",
        answer:
          "Yes. We align brand systems with website direction and social creative kits so assets stay consistent everywhere.",
      },
      {
        question: "Will we get editable files?",
        answer:
          "Yes. You receive final logo files in standard formats along with templates and guidelines, so your team can use them across channels.",
      },
      {
        question: "Can you rebrand an existing business?",
        answer:
          "Yes. We review your current identity, keep equity that works, and refresh what does not, with a plan for rolling out the new look.",
      },
      {
        question: "Do branding and website projects work together?",
        answer:
          "Very well. Brand System Pro includes website visual direction, and the full website build is quoted under website plans starting from ₹25,000.",
      },
      {
        question: "How long does a brand identity project take?",
        answer:
          "Brand Starter typically takes 2–3 weeks, Brand Growth 4–6 weeks and Brand System Pro 6–10 weeks. The pace depends mainly on how quickly feedback and approvals are shared.",
      },
      {
        question: "Do you create pitch decks and business profiles?",
        answer:
          "Yes. Brand Growth includes business profile or pitch deck design, and Brand System Pro includes a presentation and business deck kit, so sales and investor material matches your identity.",
      },
    ],
    plansAnchor: "branding",
    relatedSlugs: ["website-design-development", "digital-marketing", "mobile-app-development"],
  },
  {
    slug: "digital-marketing",
    serviceId: "marketing",
    title: "Digital Marketing & SEO Company in Delhi & India | RWT",
    description:
      "Digital marketing and SEO company in Delhi and India. Content, creatives, landing pages and growth support for brands that need qualified demand.",
    h1: "Digital Marketing & SEO Company in Delhi & India",
    intro: [
      "Rise With Tech supports digital growth for Indian businesses through SEO-aware structure, performance creatives, campaign landing pages and content systems that feed real pipelines.",
      "We are Delhi-based and work pan-India. Our focus is commercial outcomes — visibility, qualified enquiries and conversion — rather than vanity metrics such as followers or impressions alone.",
      "Marketing works best when the website, brand and tracking are ready to convert attention into leads. Because we build websites and brands as well, we can fix leaks in the funnel rather than just sending more traffic into them.",
      "Our retainers are structured by effort and scope, so you know what is being produced each month and how it connects to business goals.",
    ],
    bodySections: [
      {
        heading: "SEO as a long-term growth asset",
        paragraphs: [
          "Search visibility compounds. We plan keyword themes around the services you want to be found for, align them with page structure, and coordinate content that answers real buyer questions in Delhi NCR and across India.",
          "We combine technical checks, on-page recommendations and content planning, and track rankings alongside enquiries so effort is judged by outcomes.",
        ],
      },
      {
        heading: "Content and creatives that earn attention",
        paragraphs: [
          "Consistent content builds recognition and trust. Growth Essentials, from ₹30,000 per month, covers social design, basic content strategy, 8–12 creatives, profile guidance and reporting.",
          "Creatives are planned around your offers and audience, not generic festival posts, so each piece has a purpose in the funnel.",
        ],
      },
      {
        heading: "Landing pages and conversion support",
        paragraphs: [
          "Paid or organic traffic needs a destination that converts. We recommend and support landing pages with focused messaging, proof and simple forms, and test improvements based on observed behaviour.",
          "Growth Accelerator, from ₹75,000 per month, adds ad creatives, performance creatives, landing recommendations, SEO coordination and monthly optimisation.",
        ],
      },
      {
        heading: "Full-funnel retainers",
        paragraphs: [
          "Growth Engine, from ₹2,50,000 per month, supports brands investing seriously in multi-channel acquisition: strategy, funnel support, campaign creative ecosystems, conversion inputs and priority execution.",
          "Media spend is separate from our fees, and any campaign management scope is confirmed per engagement so responsibilities are clear.",
        ],
      },
      {
        heading: "Reporting that supports decisions",
        paragraphs: [
          "Each month you receive a clear summary of what was produced, what moved and what we recommend next. Reports connect activity to enquiries, calls and conversions where tracking allows.",
          "This keeps the relationship honest: we double down on what works and stop what does not.",
        ],
      },
      {
        heading: "Choosing the right growth package",
        paragraphs: [
          "Growth Essentials, from ₹30,000 per month, suits businesses that mainly need consistent social design, light content strategy and monthly reporting. It builds presence and brand recall at a manageable cost.",
          "Growth Accelerator, from ₹75,000 per month, is for brands running campaigns that need ad creatives, landing page recommendations, SEO coordination and ongoing optimisation. Growth Engine, from ₹2,50,000 per month, adds funnel support, a full campaign creative ecosystem and priority execution.",
          "Most clients grow into higher tiers as results justify more investment. We review progress every month and tell you plainly if a lower or higher tier would serve you better.",
          "To avoid overlap with web projects, note that building or redesigning the website itself is quoted under website plans starting at ₹25,000, while these retainers focus on the content, creatives, SEO coordination and conversion work that follows the build.",
        ],
      },
    ],
    audience:
      "Brands that already have, or are launching, a solid website and need consistent acquisition support. It suits SMEs, professional services, education and healthcare providers, and D2C or B2B companies that want steady inbound demand without building a large in-house team.",
    outcomes: [
      "A clear keyword and content plan tied to your commercial priorities",
      "Monthly creatives and content produced to a consistent standard",
      "Landing page recommendations that improve enquiry conversion",
      "Tracking and reports linking activity to leads",
      "A growth routine that improves with each monthly review",
    ],
    timeline:
      "Onboarding and audit usually take 1–2 weeks, with the first creatives and content calendar delivered in weeks 2–3. SEO typically shows meaningful movement over 3–6 months, while paid and creative support can influence enquiries sooner. We review results monthly and adjust the plan.",
    techNotes:
      "We use analytics, search console and tag-based conversion tracking to measure outcomes, and structure content for search engines through clean headings, metadata and internal links. Where required, we coordinate with your website and CMS to publish changes. Reporting dashboards bring traffic, leads and campaign data into one view.",
    process: [
      { title: "Audit", text: "We review your presence, funnel leaks, tracking and keyword opportunities." },
      { title: "Plan", text: "Content, creatives and landing priorities are agreed against goals and budget." },
      { title: "Execute", text: "Monthly production and campaign support with tracking in place." },
      { title: "Report", text: "Clear monthly summaries on activity, results and learnings." },
      { title: "Optimise", text: "We refine what converts and reduce what does not." },
    ],
    relatedWork: [
      {
        name: "Growth landing systems",
        summary:
          "Conversion-focused landing and creative support paired with website structure improvements, so campaign traffic landed on pages designed to generate enquiries.",
      },
      {
        name: "Visa Inspector",
        summary:
          "A service-led website with enquiry flows that illustrates the kind of destination a marketing programme can send qualified traffic to.",
      },
    ],
    faqs: [
      {
        question: "What do digital marketing packages cost?",
        answer:
          "Growth Essentials start at ₹30,000 per month. Growth Accelerator starts at ₹75,000 per month. Growth Engine starts at ₹2,50,000 per month. Media spend is separate.",
      },
      {
        question: "Do you offer SEO services in Delhi and across India?",
        answer:
          "Yes. We support SEO structure, content coordination and growth systems for Delhi NCR businesses and pan-India clients.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "Most businesses see meaningful movement in 3–6 months, depending on competition, site quality and content consistency. We report progress monthly.",
      },
      {
        question: "Is ad spend included in the fee?",
        answer:
          "No. Media spend is paid directly to the platforms and is separate from our creative, strategy and coordination fees.",
      },
      {
        question: "Do you need a website first?",
        answer:
          "A solid website helps greatly. If yours needs work, we can improve or rebuild it first so marketing spend converts better.",
      },
      {
        question: "Can we start small and scale up?",
        answer:
          "Yes. Many clients begin with Growth Essentials and move to Accelerator or Engine as results justify further investment.",
      },
      {
        question: "How do you measure marketing results?",
        answer:
          "We track enquiries, calls, form submissions and conversions alongside traffic and engagement, using analytics and conversion tracking set up at the start. Monthly reports link activity to outcomes wherever tracking allows.",
      },
    ],
    plansAnchor: "marketing",
    relatedSlugs: ["website-design-development", "branding-visual-identity", "ai-solutions-automation"],
  },
  {
    slug: "hosting-maintenance-support",
    serviceId: "support",
    title: "Website Maintenance & Hosting Support India | RWT",
    description:
      "Website maintenance, hosting support and technical care plans in India. Keep sites fast, secure and updated after launch.",
    h1: "Website Maintenance & Hosting Support in India",
    intro: [
      "Launch is not the finish line. We provide hosting support, maintenance, security updates, performance fixes and feature enhancements so your websites and digital products stay reliable.",
      "Neglected sites decay quietly: plugins fall out of date, backups fail, pages slow down and small bugs go unreported until a customer complains. Regular care prevents these issues from becoming outages or lost leads.",
      "Care plans start at ₹25,000 per month for businesses that want a responsible technical partner after go-live.",
      "Rise With Tech is Delhi-based and supports websites and applications for clients across India, including projects we did not originally build, after a technical audit.",
    ],
    bodySections: [
      {
        heading: "Why post-launch care matters",
        paragraphs: [
          "Search engines and users both reward fast, secure, reliable sites. A slow or compromised website damages rankings, trust and revenue, often before the owner notices.",
          "A maintenance partner treats these risks as routine work: monitoring, updating and fixing before issues reach your customers.",
        ],
      },
      {
        heading: "What maintenance covers",
        paragraphs: [
          "Our Care Plan includes maintenance, minor content updates, bug fixes, backup monitoring and basic support. It suits businesses whose site is stable but needs a steady caretaker.",
          "Updates cover frameworks, dependencies and security patches, with testing so changes do not break pages or forms.",
        ],
      },
      {
        heading: "Performance and security care",
        paragraphs: [
          "Performance Care, from ₹60,000 per month, adds speed optimisation, security checks, monthly improvements and CMS or admin support. It targets real-user metrics such as Core Web Vitals.",
          "We review image handling, caching, scripts and hosting configuration, and check for vulnerabilities, suspicious access and misconfigured permissions.",
        ],
      },
      {
        heading: "Hosting guidance and operations",
        paragraphs: [
          "We help choose and configure hosting that matches your traffic, audience location and budget. Provider fees are usually separate from our plans, while we manage the operational side.",
          "Backups, SSL, domains, DNS, uptime monitoring and restore procedures are documented, so recovery is quick if something goes wrong.",
        ],
      },
      {
        heading: "Dedicated support for critical products",
        paragraphs: [
          "Products that carry real revenue need faster responses. Dedicated Tech Support, from ₹2,00,000 per month, provides priority response, upgrades, monitoring, feature enhancement support and consulting.",
          "You get a clear escalation path and a team that already knows your codebase, so urgent issues are resolved without a lengthy handover.",
        ],
      },
      {
        heading: "Choosing a support plan",
        paragraphs: [
          "Care Plan, from ₹25,000 per month, suits stable sites that need routine updates, minor content changes, bug fixes and backup monitoring. It is the sensible default for most small and mid-sized business websites.",
          "Performance Care, from ₹60,000 per month, is for sites where speed, security and uptime affect revenue, and where continuous improvement is worth paying for. Dedicated Tech Support, from ₹2,00,000 per month, is for products needing priority response, upgrades and technical consulting.",
          "If you are unsure, start with a one-off health audit. It shows the real state of your site and helps pick a plan that matches actual risk, rather than guesswork.",
          "Whichever plan you choose, you receive a monthly summary of work done, issues found and recommended next steps. That visibility makes it easy to judge value and to adjust the plan as your site or product changes.",
        ],
      },
    ],
    audience:
      "Teams that launched a site or app and need ongoing uptime, fixes and improvements without hiring a full in-house team. It suits marketing sites, CMS-driven websites, portals and products where downtime or slowness directly costs enquiries or revenue.",
    outcomes: [
      "Regular updates and security patches applied and tested",
      "Backups monitored, with a clear restore path",
      "Faster pages and healthier Core Web Vitals over time",
      "Bug fixes and content changes handled without delay",
      "Monthly reporting so you know exactly what changed",
    ],
    timeline:
      "Onboarding and a health audit typically take 1–2 weeks, after which monthly cycles begin. Critical issues are triaged on priority, and routine updates, fixes and improvements are scheduled across the month. Sites we did not build may need an initial audit before scope and fees are confirmed.",
    techNotes:
      "We use uptime monitoring, automated backups, dependency scanning, performance testing tools and error tracking to spot problems early. Changes are tested in staging before reaching production, with rollback plans. Supported stacks include Next.js and React sites, CMS-driven platforms and Node.js applications.",
    process: [
      { title: "Audit", text: "We check speed, security, backups, dependencies and the existing issue backlog." },
      { title: "Stabilise", text: "Urgent risks are fixed, monitoring and backups are put in place." },
      { title: "Maintain", text: "Updates, bug fixes and content support run on a regular schedule." },
      { title: "Improve", text: "Monthly performance and usability work targets measurable gains." },
      { title: "Report", text: "Clear communication on what was done, what was found and what comes next." },
    ],
    relatedWork: [
      {
        name: "Post-launch care",
        summary:
          "Ongoing maintenance and optimisation for live marketing and product sites, covering updates, monitoring and continuous performance improvements.",
      },
      {
        name: "Visa Inspector",
        summary:
          "A live service website where reliable uptime, working enquiry forms and quick content updates directly affect lead flow.",
      },
    ],
    faqs: [
      {
        question: "What is included in website maintenance?",
        answer:
          "Depending on the plan: updates, bug fixes, backups, security checks, speed work, CMS support and priority response. Care Plan starts at ₹25,000 per month.",
      },
      {
        question: "Can you maintain sites you did not build?",
        answer:
          "Often yes after a technical audit. Scope depends on the stack and the current health of the project.",
      },
      {
        question: "Are hosting fees included?",
        answer:
          "Hosting provider fees are typically separate. We support hosting operations, configuration and maintenance within the plan.",
      },
      {
        question: "How quickly do you respond to issues?",
        answer:
          "Response times depend on the plan. Dedicated Tech Support from ₹2,00,000 per month includes priority response and an escalation path.",
      },
      {
        question: "Do you help with speed and Core Web Vitals?",
        answer:
          "Yes. Performance Care, from ₹60,000 per month, includes optimisation work aimed at real user metrics.",
      },
      {
        question: "Can we add new features under a support plan?",
        answer:
          "Minor enhancements are often covered. Larger features are scoped and quoted separately, so you can decide whether to schedule them.",
      },
      {
        question: "What happens if our website goes down?",
        answer:
          "Uptime monitoring and backups let us detect issues quickly and restore service from a known good copy. Response speed depends on your plan, and dedicated support includes priority handling and escalation.",
      },
      {
        question: "Do you provide security and malware cleanup?",
        answer:
          "Security checks are part of Performance Care and dedicated support. For compromised sites, we run a cleanup and hardening exercise after an audit, and then put monitoring in place to prevent a repeat.",
      },
    ],
    plansAnchor: "support",
    relatedSlugs: ["website-design-development", "cms-admin-panels", "custom-software-development"],
  },
];

export function getServiceSeo(slug: string) {
  return serviceSeoPages.find((p) => p.slug === slug);
}

export function getServiceBySeoSlug(slug: string) {
  const seo = getServiceSeo(slug);
  if (!seo) return undefined;
  return services.find((s) => s.id === seo.serviceId);
}

export function allServiceSlugs() {
  return serviceSeoPages.map((p) => p.slug);
}
