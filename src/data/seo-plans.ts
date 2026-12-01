import { pricingCategories, type PricingPlan } from "./plans";
import { serviceSlugById } from "./seo-services";
import {
  buildReadinessSection,
  buildSharedPlanSections,
  planSeoContentById,
} from "./seo-plans-content";

export type PlanSeo = {
  planId: string;
  categoryId: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  whoFor: string;
  bodySections?: { heading: string; paragraphs: string[] }[];
  outcomes?: string[];
  faqs: { question: string; answer: string }[];
};

const planSeoById: Record<string, Omit<PlanSeo, "planId" | "categoryId">> = {
  "starter-website": {
    title: "Small Business Website Package From ₹25,000 | RWT",
    description:
      "Affordable small business website package in India starting at ₹25,000. Up to 5 pages, mobile responsive, basic SEO and enquiry forms.",
    h1: "Starter Website Package — From ₹25,000",
    intro:
      "Starter Website is a clean, professional website package for Indian small businesses that need a credible online presence without enterprise complexity. It includes up to 5 pages, responsive design, basic SEO setup and WhatsApp or enquiry integration, starting at ₹25,000. The goal is a site that loads fast, explains what you do in plain language and gives visitors an easy way to contact you.",
    whoFor:
      "Local businesses, clinics, consultants, freelancers and early-stage brands in Delhi NCR and across India who are launching their first site or replacing an outdated one. It also suits owners who currently rely only on Instagram, Google Business Profile or marketplace listings and want a website they fully control.",
    faqs: [
      {
        question: "What is included in the ₹25,000 starter website?",
        answer:
          "Up to 5 pages, mobile responsive design, basic UI/UX, contact form, basic SEO setup, fast frontend, WhatsApp/enquiry integration, and 1 month support.",
      },
      {
        question: "Is this suitable for ecommerce?",
        answer:
          "Starter is for brochure/business sites. For stores or CMS-heavy sites, see Growth Website or talk to us about scope.",
      },
      {
        question: "How long does a Starter website take to build?",
        answer:
          "Most projects go live in two to three weeks after we receive content and approvals. Delays almost always come from late text or photos rather than development. We share a simple timeline at kickoff so both sides know the review dates.",
      },
      {
        question: "How does payment work and will I get a GST invoice?",
        answer:
          "Payment is usually split into an advance to start and a balance before or at launch, with the exact schedule written in your proposal. We issue a proper GST invoice, with GST at the applicable rate shown separately from the starting price.",
      },
      {
        question: "Who owns the website and domain after launch?",
        answer:
          "You do. Your domain should be registered in your own name, and we hand over the finished site once the agreed payments are complete. Hosting fees and domain renewals are paid to the providers and are not part of the Starter price.",
      },
      {
        question: "Can I add more pages or a blog later?",
        answer:
          "Yes. Additional pages can be scoped as a small add-on, and a blog or CMS is a good reason to move to Growth Website. We build Starter sites in a structure that makes that upgrade straightforward.",
      },
    ],
  },
  "growth-website": {
    title: "Business Website With CMS From ₹75,000 | RWT",
    description:
      "Business website with CMS in India from ₹75,000. Up to 12 pages, custom UI, lead forms, on-page SEO structure and admin control.",
    h1: "Growth Website Package — From ₹75,000",
    intro:
      "Growth Website is built for businesses that need a stronger site with CMS control, more pages and better lead capture, starting at ₹75,000. It is designed mobile-first, with on-page SEO structure and a basic admin panel so your team can manage content and enquiries. It is the most common website choice for Indian SMEs that have outgrown a brochure site but do not need a multi-team platform.",
    whoFor:
      "Growing SMEs, professional firms, manufacturers, schools and service businesses that update content regularly and receive enquiries from several services or cities. If your marketing person, not a developer, should be publishing pages and reading leads every week, this is the right tier.",
    faqs: [
      {
        question: "Does Growth Website include a CMS?",
        answer:
          "Yes. You get a CMS panel for content updates, blog/content management, and basic admin control.",
      },
      {
        question: "How long does a Growth Website take?",
        answer:
          "Typically four to six weeks, depending on how quickly content is ready and how many revision rounds are needed. Larger copy projects or many service pages can extend this, which we flag during planning.",
      },
      {
        question: "Can you migrate content from our old website?",
        answer:
          "Yes, existing pages and blog posts can usually be moved into the new CMS. We review the old URLs and set up redirects where needed so search visibility is not lost. Heavy content clean-up or rewriting is scoped separately.",
      },
      {
        question: "What is not included in the ₹75,000 price?",
        answer:
          "Online payments, complex booking engines, custom CRM integrations, multilingual builds and large content writing projects are not part of the base plan. Domain and hosting fees are also separate. We list any such needs in the proposal before you commit.",
      },
      {
        question: "Will we get a GST invoice and what are the payment terms?",
        answer:
          "Yes. We issue GST invoices, with GST added at the applicable rate. Payments are normally milestone-based, with the schedule confirmed in your proposal.",
      },
    ],
  },
  "business-website": {
    title: "Custom Business Website Package From ₹2.5L | RWT",
    description:
      "Custom business website package in India from ₹2,50,000. Unlimited core pages, CMS, admin panels, advanced SEO-ready structure and integrations.",
    h1: "Business Website Suite — From ₹2,50,000",
    intro:
      "Business Website Suite is a high-performance website ecosystem for established brands, starting at ₹2,50,000. It combines custom design, CMS, admin and super admin panels, role-based access, analytics and API or CRM integrations. It is meant for organisations where the website is a working business system rather than a digital brochure.",
    whoFor:
      "Established brands, multi-team organisations, large service firms and companies with several divisions or markets that need controlled publishing and lead handling. It also suits businesses where compliance, brand governance or sales operations depend on the website behaving consistently.",
    faqs: [
      {
        question: "How is this different from Growth Website?",
        answer:
          "Business Suite adds unlimited core pages, deeper admin/super-admin control, advanced SEO-ready structure, integrations, and longer support.",
      },
      {
        question: "Which CRMs and tools can the website integrate with?",
        answer:
          "We commonly connect websites to CRMs, email platforms, notification channels and analytics through their APIs. The exact list is confirmed in discovery because it depends on the tools you use and their API limits.",
      },
      {
        question: "How long does the Business Website Suite take?",
        answer:
          "Most projects run eight to twelve weeks, and larger integration or content migration work can extend this. We phase delivery so core pages and admin features can be reviewed progressively.",
      },
      {
        question: "Is ₹2,50,000 a fixed price?",
        answer:
          "It is a starting price. Final cost depends on the number of templates, integrations, user roles and content migration involved, and we confirm it in a written proposal after discovery.",
      },
      {
        question: "Can we run staging and approval processes before publishing?",
        answer:
          "Yes. We typically set up a staging environment for review, and role-based publishing controls can require approval before content goes live. This is especially useful for regulated or brand-sensitive organisations.",
      },
    ],
  },
  "brand-starter": {
    title: "Logo Design Package Starting at ₹35,000 | RWT",
    description:
      "Logo design package in India starting at ₹35,000 — logo, colour palette, typography direction and basic brand usage guide.",
    h1: "Brand Starter Package — From ₹35,000",
    intro:
      "Brand Starter is a focused identity package starting at ₹35,000 for businesses building their first professional look. It includes a logo, colour palette, typography direction, social templates and a basic usage guide. The aim is a clean, flexible identity that you can use immediately on your website, social profiles and printed material.",
    whoFor:
      "New businesses, solo professionals and early rebrands that need a clean starting identity without a large budget. It suits founders who are about to launch a website or open a shop and want the visual basics settled properly.",
    faqs: [
      {
        question: "How many logo concepts do we get?",
        answer:
          "We explore directions in discovery and refine a primary mark with practical usage guidance. Exact concept count is confirmed in the proposal.",
      },
      {
        question: "Do I own the logo after the project?",
        answer:
          "Once the agreed payments are complete, the final approved identity files are handed over for your use. Any third-party fonts or stock elements are covered by their own licences, and we tell you where that applies.",
      },
      {
        question: "What if I do not like the initial direction?",
        answer:
          "You can give feedback during the review stage and we refine within the revision rounds in your proposal. A clear brief and references reduce the chance of a mismatch, but we also discuss direction early so that major changes are rare.",
      },
      {
        question: "Can you design a logo and build my website together?",
        answer:
          "Yes. Many clients start with Brand Starter and move directly into Starter or Growth Website, where the identity is carried into the design. Doing them in sequence keeps colours, type and tone consistent.",
      },
      {
        question: "How is payment handled and is GST charged?",
        answer:
          "Payment is usually an advance followed by a balance on delivery of final files, as set out in your proposal. We issue a GST invoice, with GST added at the applicable rate.",
      },
    ],
  },
  "brand-growth": {
    title: "Brand Identity Package From ₹90,000 | RWT",
    description:
      "Brand identity package in India from ₹90,000 — logo suite, visual system, social kit, pitch deck design and brand guidelines.",
    h1: "Brand Growth Package — From ₹90,000",
    intro:
      "Brand Growth is a fuller identity system starting at ₹90,000, covering a logo suite, colour and type systems, a social design kit, business profile or pitch deck design and brand guidelines. It is built for teams that need their brand to look consistent across website, social media and sales material. Most businesses choose it when a single logo is no longer enough.",
    whoFor:
      "Growing companies, startups preparing to pitch, and professional firms investing in consistent presence across web and sales materials. It is a good fit when several people create marketing assets and need clear rules to follow.",
    faqs: [
      {
        question: "Do guidelines include digital usage?",
        answer:
          "Yes. Guidelines cover colour, type, and practical digital usage so your website and social stay aligned.",
      },
      {
        question: "How long does Brand Growth take?",
        answer:
          "Typically four to six weeks, depending on how quickly feedback arrives and how many deliverables are in scope. Pitch deck design adds review time, which we build into the timeline.",
      },
      {
        question: "Can you design the website after the brand work?",
        answer:
          "Yes. Brand Growth pairs naturally with a Growth Website or Business Website Suite, and the visual system carries directly into page design. Website work is quoted separately under the website plans.",
      },
      {
        question: "Are printed items like visiting cards included?",
        answer:
          "Core stationery layouts can be discussed within the scope, but printing itself is paid to your vendor. We confirm which applications are included in the proposal so there is no ambiguity.",
      },
      {
        question: "What do we need to provide at the start?",
        answer:
          "A short brief on your business, audience and competitors, references of brands you admire, and any existing assets you want to keep. Having a single decision-maker for feedback speeds up the project considerably.",
      },
    ],
  },
  "brand-system-pro": {
    title: "Full Brand System Package From ₹2.5L | RWT",
    description:
      "Complete brand identity system in India from ₹2,50,000 — extended guidelines, website visual direction, social system and UI design language.",
    h1: "Brand System Pro — From ₹2,50,000",
    intro:
      "Brand System Pro is an end-to-end visual identity and digital design system starting at ₹2,50,000. It covers extended brand guidelines, website design direction, a social media system, presentation kits, UI design language and a starter component library. It is meant for brands whose identity must work across marketing and product surfaces at scale.",
    whoFor:
      "Companies launching a new product line, undergoing a large rebrand, or running several customer-facing surfaces such as a website, app and sales material. It suits organisations with multiple designers, agencies or vendors who all need to work from the same rulebook.",
    faqs: [
      {
        question: "Does this include website design?",
        answer:
          "It includes website visual direction and UI design language support. Full website build is quoted under Website plans.",
      },
      {
        question: "How long does Brand System Pro take?",
        answer:
          "Usually six to ten weeks, depending on touchpoints, stakeholder availability and revision rounds. We map review dates at the start because delayed feedback is the most common reason these projects run long.",
      },
      {
        question: "Can our in-house design team use the system?",
        answer:
          "Yes, that is a primary purpose. Guidelines, templates and the component starter library are structured so that internal designers and external agencies can extend the system consistently.",
      },
      {
        question: "Is the ₹2,50,000 price fixed?",
        answer:
          "It is a starting price. Scope varies by the number of touchpoints, decks, social formats and UI components, and the final amount is confirmed in a written proposal.",
      },
      {
        question: "Do you handle GST invoicing and milestone payments?",
        answer:
          "Yes. We issue GST invoices, with GST at the applicable rate, and larger projects like this are normally paid in milestones tied to deliverables. The schedule is written into the proposal.",
      },
    ],
  },
  "app-mvp": {
    title: "Mobile App MVP Cost in India From ₹2.5L | RWT",
    description:
      "Mobile app MVP development cost in India from ₹2,50,000. Android or iOS, core screens, login flow, push notifications and deployment support.",
    h1: "App MVP Package — From ₹2,50,000",
    intro:
      "App MVP is a focused mobile app package starting at ₹2,50,000 for startups validating product-market fit. It covers one platform (Android or iOS), core screens, a login flow, basic backend integration, push notifications and deployment support. The idea is to put a real, store-ready product in front of users quickly so that you can learn from their behaviour before investing more.",
    whoFor:
      "Founders and small teams who need a working first version of their app without enterprise scope. It suits startups with a clearly defined core workflow, a pilot customer group or investor milestone, and a willingness to keep the first release small.",
    faqs: [
      {
        question: "Is Flutter included in MVP?",
        answer:
          "MVP is scoped as Android or iOS. Cross-platform Flutter delivery is available on App Growth — or we can discuss MVP on Flutter if that fits your roadmap.",
      },
      {
        question: "How long does an App MVP take to build?",
        answer:
          "Typically eight to twelve weeks, plus store review time. The timeline depends on how quickly designs are approved and how complex the backend integration is. Review times at Google and Apple are outside our control and can vary.",
      },
      {
        question: "What is not included in the ₹2,50,000 price?",
        answer:
          "A custom admin panel, multiple user roles, complex payments, advanced analytics, a second platform and heavy third-party integrations are not part of the base MVP. Developer account fees and any paid third-party services are also separate.",
      },
      {
        question: "Who owns the source code and the store accounts?",
        answer:
          "You should publish under your own developer accounts, and we hand over the source code and project assets once the agreed payments are complete. This protects you if you later change vendors.",
      },
      {
        question: "How is payment structured and will we get a GST invoice?",
        answer:
          "App projects are normally paid in milestones such as kickoff, design approval and build completion, as set out in the proposal. We issue GST invoices, with GST added at the applicable rate.",
      },
    ],
  },
  "app-growth": {
    title: "Cross-Platform App Package From ₹7.5L | RWT",
    description:
      "Flutter / cross-platform app development package in India from ₹7,50,000 — custom UI, admin panel, APIs and analytics.",
    h1: "App Growth Package — From ₹7,50,000",
    intro:
      "App Growth is a cross-platform mobile app package starting at ₹7,50,000, with custom UI and UX, 15 to 25 screens, admin panel integration, a user dashboard, API integrations and analytics setup. It is designed for businesses whose product has moved past validation and now needs a stronger experience on both Android and iOS. Two months of support are included after launch.",
    whoFor:
      "Businesses and funded startups ready for a more complete product with backend control and dual-platform reach. It suits companies that already know their users, have a defined feature roadmap and need an admin layer to manage content, users or orders.",
    faqs: [
      {
        question: "Do you use Flutter for cross-platform?",
        answer:
          "Yes. Flutter is a primary path for efficient Android + iOS delivery when product scope fits one codebase.",
      },
      {
        question: "How long does App Growth take?",
        answer:
          "Typically four to six months, depending on screen count, integrations and approval speed. We plan in sprints with demos so you see working software throughout rather than only at the end.",
      },
      {
        question: "Which backend and integrations can you connect?",
        answer:
          "We commonly integrate payment gateways, SMS and WhatsApp providers, maps, email tools, CRMs and custom APIs. The final list is confirmed during scoping because third-party plans and API limits affect cost.",
      },
      {
        question: "What does the two months of support include?",
        answer:
          "It covers bug fixes, stability monitoring and help with early updates after launch. New features and major changes are scoped separately, or covered under a maintenance plan if you continue with us.",
      },
      {
        question: "Can we move to App Enterprise later?",
        answer:
          "Yes. If the product grows into multiple roles, deeper reporting and larger scale, we can extend the architecture rather than start again. We design the backend with that growth in mind.",
      },
    ],
  },
  "app-enterprise": {
    title: "Enterprise App Development From ₹25L | RWT",
    description:
      "Enterprise mobile app development in India from ₹25,00,000 — Android + iOS, complex journeys, CMS/admin and scalable backend.",
    h1: "App Enterprise Package — From ₹25,00,000",
    intro:
      "App Enterprise is a full mobile ecosystem package starting at ₹25,00,000, covering Android and iOS deployment, complex user journeys, CMS, admin and super admin panels, a scalable backend, role-based systems and reporting dashboards. It is built for organisations where the mobile app is a core business channel rather than a side project. Delivery is phased, with post-launch support included.",
    whoFor:
      "Enterprises, large consumer brands and advanced products with multi-module mobile requirements, several user types and strict reliability expectations. It suits companies that have internal stakeholders across product, operations, compliance and IT who must all approve the plan.",
    faqs: [
      {
        question: "Does enterprise include both stores?",
        answer:
          "Yes. Android and iOS deployment support is part of the enterprise package scope.",
      },
      {
        question: "How is an enterprise app project structured and paid for?",
        answer:
          "Work is phased, with payments linked to milestones such as discovery, design approval and phase releases. The schedule is written into the proposal, and we issue GST invoices at the applicable rate.",
      },
      {
        question: "Can you integrate with our existing ERP, CRM or core systems?",
        answer:
          "Yes. Enterprise scopes frequently include integrations through APIs or middleware. We review the systems involved, their documentation and security requirements during discovery to estimate the effort realistically.",
      },
      {
        question: "What happens after launch?",
        answer:
          "Post-launch support covers monitoring, fixes and planned enhancements. Many enterprise clients continue with Dedicated Tech Support, which adds priority response, upgrades and consulting on a monthly retainer.",
      },
      {
        question: "Do you sign NDAs and follow our security policies?",
        answer:
          "We are comfortable working under NDAs and can align with your access, review and data handling policies where they are reasonable and clearly specified. We discuss these requirements before the proposal is finalised.",
      },
    ],
  },
  "software-starter": {
    title: "Custom Software Package From ₹3.5L | RWT",
    description:
      "Custom software development cost in India from ₹3,50,000 — web app/portal, up to 3 modules, admin dashboard and secure backend.",
    h1: "Software Starter Package — From ₹3,50,000",
    intro:
      "Software Starter is a custom business application package starting at ₹3,50,000, covering a web app or portal with up to three key modules, an admin dashboard, user management, basic reporting and a secure backend. It replaces scattered spreadsheets and manual follow-ups with a tool built around your actual process. The aim is to deliver something your team uses daily, not a large platform that takes a year.",
    whoFor:
      "Teams that run a key process on spreadsheets, email and WhatsApp and want a focused business application instead. It suits distributors, service companies, schools, clinics and small manufacturers who know the workflow they want to fix and can nominate one process owner.",
    faqs: [
      {
        question: "Can this become a SaaS later?",
        answer:
          "Yes. We design with growth in mind; larger SaaS scope is covered under Growth or Enterprise packages.",
      },
      {
        question: "How long will Software Starter take and what do you need from us?",
        answer:
          "Typically eight to twelve weeks. We need access to the people who run the process, sample spreadsheets or documents, and timely feedback on designs and test builds. A single owner who can make decisions speeds things up.",
      },
      {
        question: "Who owns the source code and the data?",
        answer:
          "Your business data belongs to you, and the source code is handed over under the terms agreed in the proposal once payments are complete. We recommend hosting the system in an account owned by your company.",
      },
      {
        question: "What is not included in the ₹3,50,000 price?",
        answer:
          "More than three modules, mobile apps, heavy third-party integrations, large data migration and ongoing hosting fees are not part of the base package. These can be quoted as add-ons if required.",
      },
      {
        question: "What are the payment terms and will there be a GST invoice?",
        answer:
          "Payments are usually milestone-based, such as advance, design approval and delivery, with the exact schedule in your proposal. We issue GST invoices, with GST at the applicable rate.",
      },
    ],
  },
  "software-growth": {
    title: "Multi-Module Software From ₹12L | RWT",
    description:
      "Multi-module custom software package in India from ₹12,00,000 — workflows, role-based access, reporting and API integrations.",
    h1: "Software Growth Package — From ₹12,00,000",
    intro:
      "Software Growth is a multi-module web application package starting at ₹12,00,000, with dashboards, an admin panel, role-based access, CRM or workflow-style systems, custom reporting, API integrations and a scalable backend. It is built for organisations whose operations span several teams and need one system instead of many disconnected tools. It is our most chosen custom software tier.",
    whoFor:
      "Growing organisations with operational workflows across sales, operations, finance or service teams. It suits companies that have outgrown a single-purpose tool and need managers to see consistent data across departments.",
    faqs: [
      {
        question: "How many modules are included?",
        answer:
          "Growth is scoped as a multi-module application. Exact module count is confirmed in discovery against your process map.",
      },
      {
        question: "How long does Software Growth take?",
        answer:
          "The timeline depends on module count and integrations, and it is confirmed after discovery. Projects are normally delivered in phases, with the most valuable modules going live first so your teams get benefit early.",
      },
      {
        question: "Can you migrate our existing data?",
        answer:
          "Yes, data from spreadsheets or older systems can usually be cleaned, mapped and imported. Migration effort depends on data quality, so we review samples early and include migration in the scope.",
      },
      {
        question: "Is ₹12,00,000 the final price?",
        answer:
          "It is a starting price for a multi-module application. The final amount depends on the number of modules, roles, reports and integrations, and is confirmed in a written proposal after discovery.",
      },
      {
        question: "How do payments and GST invoicing work?",
        answer:
          "Payments are usually tied to milestones such as discovery, design sign-off and phase releases. We issue GST invoices, with GST at the applicable rate shown separately.",
      },
    ],
  },
  "software-enterprise": {
    title: "Enterprise Software Package From ₹45L | RWT",
    description:
      "Enterprise custom software / SaaS platform cost in India from ₹45,00,000 — complex workflows, multi-user systems and scale architecture.",
    h1: "Software Enterprise Package — From ₹45,00,000",
    intro:
      "Software Enterprise is a product-grade platform package starting at ₹45,00,000 for companies building SaaS systems or large operational products. It covers full custom architecture, multi-user environments, complex workflows and permissions, advanced backend systems, multiple dashboards and roles, integrations and automation, plus security and deployment architecture. It is a programme rather than a single project.",
    whoFor:
      "Companies building a product they intend to sell or run at scale, and large organisations replacing critical internal systems. It suits teams with an internal product owner, a defined budget cycle and the ability to commit stakeholders to regular reviews.",
    faqs: [
      {
        question: "Is pricing fixed?",
        answer:
          "₹45,00,000 is a starting package. Final commercials depend on modules, integrations, and timeline.",
      },
      {
        question: "How long does an enterprise software programme take?",
        answer:
          "It depends on scope, but programmes are phased and planned in releases rather than one large launch. Discovery produces a realistic roadmap with milestones, and we revisit it as priorities change.",
      },
      {
        question: "Can you work with our in-house engineers?",
        answer:
          "Yes. We can build alongside your team, handing over documented code, architecture notes and deployment guides. Clear ownership of components helps both sides move faster.",
      },
      {
        question: "How do security reviews and compliance work?",
        answer:
          "Your security and compliance teams define the requirements, and we implement and document the technical controls. We can support third-party reviews or penetration tests, whose costs are separate.",
      },
      {
        question: "What are the payment terms and invoicing arrangements?",
        answer:
          "Large programmes are paid in milestones tied to phases or deliverables, set out in a written agreement. We issue GST invoices at the applicable rate and can follow your vendor onboarding process.",
      },
    ],
  },
  "cms-essentials": {
    title: "Custom CMS Panel From ₹60,000 | RWT",
    description:
      "Custom CMS development cost in India from ₹60,000 — page controls, media management, enquiry handling and basic admin dashboard.",
    h1: "CMS Essentials — From ₹60,000",
    intro:
      "CMS Essentials is a practical content management panel starting at ₹60,000, with page content controls, media upload management, enquiry handling and a basic admin dashboard. It lets your team update the website without raising a developer ticket for every small change. It is aimed at businesses that already have or are planning a site and need routine content control.",
    whoFor:
      "Businesses with a website that needs routine updates to text, images, offers or notices. It suits marketing teams, school administrators and small business owners who want to change content themselves and read enquiries in one place.",
    faqs: [
      {
        question: "Can CMS Essentials attach to an existing site?",
        answer:
          "Often yes after a stack audit. Some sites need partial rebuild for a clean CMS.",
      },
      {
        question: "How long does CMS Essentials take?",
        answer:
          "Usually two to four weeks, depending on the complexity of the site and the number of editable sections. Training at handover helps your team start using the panel confidently.",
      },
      {
        question: "Can multiple team members use the panel?",
        answer:
          "Basic user access is possible, and more detailed roles and approvals are part of Admin Operations Suite. We confirm the number of users and access levels during scoping.",
      },
      {
        question: "What is not included in the ₹60,000 price?",
        answer:
          "Custom workflows, advanced roles, CRM integrations and full website redesign are outside the plan. Hosting and domain costs are also separate.",
      },
      {
        question: "How are payments handled and will we receive a GST invoice?",
        answer:
          "Payment is typically an advance and a balance on delivery, as set out in the proposal. We issue a GST invoice with GST at the applicable rate.",
      },
    ],
  },
  "admin-operations": {
    title: "Admin Panel Package From ₹2L | RWT",
    description:
      "Custom admin panel development in India from ₹2,00,000 — roles, data modules, lead/user management and basic analytics.",
    h1: "Admin Operations Suite — From ₹2,00,000",
    intro:
      "Admin Operations Suite is a custom admin panel package starting at ₹2,00,000, with role-based access, data management modules, lead, enquiry and user management, a basic analytics dashboard and approval flow support. It gives operations teams one place to manage the daily work behind a product or service business. It is our most popular CMS and admin tier.",
    whoFor:
      "Teams running operations inside a product or service business, such as order handling, onboarding, partner management or internal approvals. It suits companies where staff currently rely on shared sheets, email chains and chat messages to move work along.",
    faqs: [
      {
        question: "Is this a full ERP?",
        answer:
          "No. This is an admin/operations panel. For multi-department ERP, see ERP packages.",
      },
      {
        question: "Can the panel connect to our existing website or app?",
        answer:
          "Yes, in most cases through APIs or a shared database, depending on how your current system was built. We review the technical setup in discovery and confirm what is feasible.",
      },
      {
        question: "How many user roles can we have?",
        answer:
          "Role-based access is part of the plan, and the number of roles is confirmed in scoping against your team structure. Highly layered hierarchies are better suited to the Super Admin tier.",
      },
      {
        question: "What is not included in the ₹2,00,000 price?",
        answer:
          "Advanced analytics, full ERP modules, customer-facing mobile apps and heavy integrations are not part of the base scope. They can be quoted separately if needed.",
      },
      {
        question: "What are the payment terms and will there be a GST invoice?",
        answer:
          "Payment is normally linked to milestones such as design approval and delivery, as described in the proposal. We issue GST invoices, with GST at the applicable rate.",
      },
    ],
  },
  "super-admin": {
    title: "Super Admin System From ₹7.5L | RWT",
    description:
      "Super admin panel development in India from ₹7,50,000 — multi-role management, reporting, permissions and operational control.",
    h1: "Super Admin Control System — From ₹7,50,000",
    intro:
      "Super Admin Control System is a backend control environment starting at ₹7,50,000, with a super admin panel, multi-role user management, team dashboards, reporting modules, a permission system and an operational control centre. It is designed for organisations with layered administration, where different levels of managers need different powers and visibility. It brings workflow management for internal operations into one governed environment.",
    whoFor:
      "Platforms, marketplaces and organisations with several branches, partners or admin levels. It suits businesses where a central team must oversee many sub-administrators while limiting what each person can see and change.",
    faqs: [
      {
        question: "Can we define custom roles?",
        answer:
          "Yes. Permission systems are designed around your roles and approval boundaries.",
      },
      {
        question: "How long does the Super Admin Control System take?",
        answer:
          "Timelines depend on hierarchy depth, modules and integrations, and are confirmed after discovery. Delivery is usually phased so core controls are live before advanced reporting.",
      },
      {
        question: "Can we connect it to an existing product or website?",
        answer:
          "Yes. Super admin layers are often built on top of an existing platform through APIs, or built alongside a new product. We check technical compatibility during discovery.",
      },
      {
        question: "How do you handle security and audit logs?",
        answer:
          "We implement strong access controls, activity logging and sensible session handling. The extent of audit detail is agreed in scope, based on your internal and regulatory needs.",
      },
      {
        question: "What are the payment terms and will we receive a GST invoice?",
        answer:
          "Payments follow milestones set out in the proposal, usually tied to design approval and phase delivery. We issue GST invoices, with GST at the applicable rate.",
      },
    ],
  },
  "erp-foundation": {
    title: "Custom ERP Package From ₹8L | RWT",
    description:
      "Custom ERP software cost in India from ₹8,00,000 — up to 4 modules such as HR, attendance, documents and reporting.",
    h1: "ERP Foundation — From ₹8,00,000",
    intro:
      "ERP Foundation is a first-step custom ERP package starting at ₹8,00,000, covering up to four business modules, typically HR, employee and attendance, document management, a basic reporting dashboard and admin controls. It helps businesses move from fragmented spreadsheets and messaging groups to a structured internal system. The design is intentionally modular so that more departments can be added as adoption grows.",
    whoFor:
      "Small and mid-sized businesses, institutions and service companies that currently run HR, documents and reporting across several tools. It suits owners who want a custom fit for their process but are not ready for a company-wide ERP programme.",
    faqs: [
      {
        question: "Can we add modules later?",
        answer:
          "Yes. Foundation is designed to expand into Growth or Enterprise as adoption increases.",
      },
      {
        question: "Is ERP Foundation suitable if we use Tally or other accounting software?",
        answer:
          "Yes. Accounting tools can continue for books while the ERP handles HR, documents and operations. Where useful, we can discuss data exchange between the systems, though accounting integration is scoped separately.",
      },
      {
        question: "How long does it take and what do you need from us?",
        answer:
          "Typically three to five months including migration and training. We need process owners available for workshops, sample data and timely testing feedback.",
      },
      {
        question: "What is not included in the ₹8,00,000 price?",
        answer:
          "More than four modules, deep finance or payroll processing, multi-location logic and heavy third-party integrations are outside the base scope. Hosting and licence costs of any third-party tools are also separate.",
      },
      {
        question: "What are the payment terms and will we get a GST invoice?",
        answer:
          "Payments are milestone-based, usually tied to discovery, build stages and go-live, as set out in the proposal. We issue GST invoices, with GST at the applicable rate.",
      },
    ],
  },
  "erp-growth": {
    title: "Growth ERP Suite From ₹30L | RWT",
    description:
      "Mid-market custom ERP development in India from ₹30,00,000 — 8–10 modules across HR, finance, inventory and approvals.",
    h1: "ERP Growth Suite — From ₹30,00,000",
    intro:
      "ERP Growth Suite is a mid-market custom ERP package starting at ₹30,00,000, with eight to ten modules across HR, payroll workflow, operations, finance support, inventory and approvals, along with role-based workflows, multi-team dashboards, reporting and analytics, and department-level control panels. It brings departments onto one system so that data is entered once and used everywhere. Delivery is phased over several months.",
    whoFor:
      "Growing organisations that need department-level control, such as manufacturers, multi-branch service firms, educational institutions and trading companies. It suits businesses whose managers currently reconcile figures from several teams by hand every month.",
    faqs: [
      {
        question: "Do you replace Tally?",
        answer:
          "We build operational ERP systems. Accounting tools like Tally/TallyPrime can remain for books while operations run in your custom ERP.",
      },
      {
        question: "Can the ERP integrate with our biometric devices, banks or GST tools?",
        answer:
          "Often yes, depending on the device or provider's API. We assess each integration during discovery and include the ones that are practical and valuable in the scope.",
      },
      {
        question: "How is the ₹30,00,000 price finalised?",
        answer:
          "It is a starting price. The final amount depends on the number of modules, workflows, roles, reports and integrations, and is confirmed in a written proposal after discovery.",
      },
      {
        question: "What support do we get after go-live?",
        answer:
          "Each phase includes stabilisation support, and ongoing support or enhancements can continue under a maintenance or dedicated support plan. We agree response expectations in writing.",
      },
      {
        question: "What are the payment terms and will we receive GST invoices?",
        answer:
          "Payments are tied to project milestones and phase releases, with the schedule specified in the proposal. We issue GST invoices, with GST at the applicable rate.",
      },
    ],
  },
  "erp-enterprise": {
    title: "Enterprise ERP Stack From ₹1.5Cr | RWT",
    description:
      "Enterprise ERP development cost in India from ₹1,50,00,000 — multi-location architecture, deep modules and integrations.",
    h1: "ERP Enterprise Stack — From ₹1,50,00,000",
    intro:
      "ERP Enterprise Stack is an end-to-end ERP architecture starting at ₹1,50,00,000 for large or multi-branch organisations. It spans HR, finance, inventory, operations, CRM, procurement, approvals, analytics and SOP or document modules, with custom workflows, multi-location structure, super admin and department admin control, third-party integrations and long-term deployment planning. It is delivered as a managed programme with phases.",
    whoFor:
      "Institutions, large manufacturers, healthcare and education groups and multi-location enterprises with complex operating models. It suits organisations with a programme sponsor, an internal project team and the governance to run a multi-year digital initiative.",
    faqs: [
      {
        question: "How long does enterprise ERP take?",
        answer:
          "Timelines depend on modules and locations. Enterprise programmes are phased — discovery sets a realistic roadmap before build.",
      },
      {
        question: "Can the ERP be rolled out one location or department at a time?",
        answer:
          "Yes, and we usually recommend it. A pilot location or department proves the design, reveals gaps and builds internal champions before the wider rollout.",
      },
      {
        question: "How do you handle data migration at this scale?",
        answer:
          "We plan migration as its own workstream, with data profiling, cleaning rules, trial loads and reconciliation reports. Business owners sign off each migration before the live cutover.",
      },
      {
        question: "What support and hosting options are available after launch?",
        answer:
          "Hosting can be on your cloud account or your own infrastructure, and long-term support is available through dedicated support arrangements. Response times and responsibilities are documented in the agreement.",
      },
      {
        question: "How are payments structured for a programme of this size?",
        answer:
          "Payments are linked to phase milestones in a formal agreement, and we issue GST invoices at the applicable rate. We can also work with your procurement and vendor onboarding process.",
      },
    ],
  },
  "ai-starter": {
    title: "AI Chatbot Package From ₹1.5L | RWT",
    description:
      "AI chatbot development cost in India from ₹1,50,000 — website bot, FAQ/knowledge base, lead capture and one automation workflow.",
    h1: "AI Starter Package — From ₹1,50,000",
    intro:
      "AI Starter is a practical AI package starting at ₹1,50,000, with a chatbot or assistant, FAQ or knowledge-base integration, website bot setup, lead capture logic and one workflow automation. It is designed for businesses that want to test AI on support or lead handling without taking on a large programme. The focus is on measurable results such as fewer repeated questions and better-qualified enquiries.",
    whoFor:
      "Businesses testing AI on website support or lead qualification, including service firms, education providers, clinics and ecommerce brands that receive many repetitive questions. It suits teams with some existing content such as FAQs, brochures or policy documents.",
    faqs: [
      {
        question: "Will the bot use our own content?",
        answer:
          "Yes. We ground answers in your FAQs, site content, or documents so replies stay on-brand.",
      },
      {
        question: "How long does AI Starter take and what do we need to provide?",
        answer:
          "Usually three to five weeks. We need your FAQs, website content or documents, your lead qualification criteria and a contact for approvals and testing.",
      },
      {
        question: "Are there running costs beyond the ₹1,50,000 package?",
        answer:
          "Yes, AI services typically have usage-based charges from model providers, along with hosting. We estimate these ongoing costs in the proposal so you can budget for them.",
      },
      {
        question: "Is our customer data safe?",
        answer:
          "We design with data minimisation in mind, limiting what is stored and who can access it. Any provider choices and data handling practices are explained before launch.",
      },
      {
        question: "What are the payment terms and will there be a GST invoice?",
        answer:
          "Payment is normally an advance and a balance on delivery, as set out in the proposal. We issue a GST invoice, with GST at the applicable rate.",
      },
    ],
  },
  "ai-business": {
    title: "AI Business Automation From ₹7.5L | RWT",
    description:
      "AI automation package in India from ₹7,50,000 — chatbot, CRM/CMS integration, lead qualification and process automation.",
    h1: "AI Business Automation — From ₹7,50,000",
    intro:
      "AI Business Automation is a package starting at ₹7,50,000 that applies AI across customer service and internal tasks. It includes chatbot or workflow assistants, CRM, CMS and admin integration, AI lead qualification, process automation, multi-use prompt and knowledge flows, and dashboard integration. It is for teams that have moved past experiments and want AI embedded in daily operations.",
    whoFor:
      "Teams ready to automate repetitive operations beyond a simple FAQ bot, such as sales operations, customer support, HR and back-office teams. It suits businesses with a CRM or admin system already in place and enough volume that automation saves meaningful hours.",
    faqs: [
      {
        question: "Can this connect to WhatsApp?",
        answer:
          "WhatsApp and messaging integrations can be scoped into the automation package based on provider requirements.",
      },
      {
        question: "How long does AI Business Automation take?",
        answer:
          "Timelines depend on the number of workflows and integrations, and are confirmed after the process review. We usually deliver in stages so the highest-value automation is live first.",
      },
      {
        question: "Which AI models and tools do you use?",
        answer:
          "We select models and services based on accuracy, cost, data handling and your requirements, rather than tying you to a single provider. The choices and their running costs are explained in the proposal.",
      },
      {
        question: "What ongoing costs should we expect?",
        answer:
          "Model usage fees, hosting, messaging provider charges and any third-party tool subscriptions are separate from the build price. We provide an estimate based on your expected volumes.",
      },
      {
        question: "How do payments and GST invoicing work?",
        answer:
          "Payments are milestone-based, as set out in the proposal, and we issue GST invoices with GST at the applicable rate.",
      },
    ],
  },
  "ai-enterprise": {
    title: "Enterprise AI Systems From ₹35L | RWT",
    description:
      "Enterprise AI system cost in India from ₹35,00,000 — copilots, multi-department automation and knowledge retrieval systems.",
    h1: "AI Enterprise Systems — From ₹35,00,000",
    intro:
      "AI Enterprise Systems is a package starting at ₹35,00,000 for organisations building AI-enabled business systems. It covers AI workflow architecture, custom business copilots, multi-department automation, AI process optimisation, knowledge retrieval systems, internal productivity AI and advanced deployment setup. It is delivered as a structured programme with security and governance built in.",
    whoFor:
      "Enterprises embedding AI into internal productivity and customer operations, with large knowledge bases, many departments and strict data controls. It suits organisations that have an executive sponsor, an IT or security function and clear priority use cases.",
    faqs: [
      {
        question: "Do you train on private company data?",
        answer:
          "Yes, within agreed security boundaries. Architecture and access controls are designed before connecting sensitive sources.",
      },
      {
        question: "Can the system run on our own cloud or private infrastructure?",
        answer:
          "Often yes, depending on the models and components selected. Deployment options are reviewed with your IT and security teams during architecture design.",
      },
      {
        question: "How do you control hallucinations and wrong answers?",
        answer:
          "We ground responses in approved sources, show references, set clear boundaries and test with evaluation sets. No AI system is perfect, so high-impact decisions keep a human in the loop.",
      },
      {
        question: "How long does an enterprise AI programme take?",
        answer:
          "It depends on use cases, data readiness and integrations. We plan in phases, with an early production release for the highest-value use case before expanding.",
      },
      {
        question: "What are the commercial and invoicing terms?",
        answer:
          "Work is paid in milestones under a formal agreement, and we issue GST invoices at the applicable rate. Model usage and infrastructure costs are typically estimated separately.",
      },
    ],
  },
  "fintech-mvp": {
    title: "FinTech MVP Package From ₹6L | RWT",
    description:
      "FinTech app / platform MVP cost in India from ₹6,00,000 — onboarding, dashboard, payments integration and admin panel.",
    h1: "FinTech MVP — From ₹6,00,000",
    intro:
      "FinTech MVP is a package starting at ₹6,00,000 for startups launching a finance-oriented product. It includes user onboarding, a dashboard, transaction and account views, an admin panel, payment gateway integration and a secure architecture foundation. It is designed to test one core financial workflow with real users while keeping security and extensibility in mind.",
    whoFor:
      "FinTech startups validating a core digital finance workflow, such as lending journeys, payments, savings, investment tracking or expense management. It suits founders who already understand the regulatory position of their idea and have compliance advice in place.",
    faqs: [
      {
        question: "Is KYC included?",
        answer:
          "MVP includes foundation for secure onboarding. Full KYC-ready journeys are expanded in Growth/Enterprise scopes.",
      },
      {
        question: "How long does a FinTech MVP take?",
        answer:
          "It depends on the workflow and integrations, and a realistic timeline is shared after scoping. Payment provider onboarding often runs in parallel and can affect launch dates.",
      },
      {
        question: "Which payment gateways can you integrate?",
        answer:
          "We commonly work with major Indian gateways and can discuss options that suit your use case. The choice affects fees, settlement and onboarding requirements, so it is decided early.",
      },
      {
        question: "What is not included in the ₹6,00,000 price?",
        answer:
          "Full KYC journeys, wallets, multi-role operations panels, advanced reporting and regulatory filings are outside the MVP scope. Third-party fees and gateway charges are separate.",
      },
      {
        question: "What are the payment terms and will we get a GST invoice?",
        answer:
          "Payments are milestone-based, as specified in the proposal. We issue GST invoices, with GST at the applicable rate.",
      },
    ],
  },
  "fintech-growth": {
    title: "FinTech Growth Platform From ₹20L | RWT",
    description:
      "FinTech platform development in India from ₹20,00,000 — wallets, subscriptions, reporting, admin and KYC-ready journeys.",
    h1: "FinTech Growth Platform — From ₹20,00,000",
    intro:
      "FinTech Growth Platform is a package starting at ₹20,00,000 for companies strengthening their financial workflows. It includes advanced dashboards, user account systems, transaction controls, reporting, payment and subscription workflows, an admin and super admin backend and KYC-ready journey support. It is aimed at products that have validated demand and now need production-grade operations.",
    whoFor:
      "Companies scaling beyond an MVP into production finance workflows, with growing user numbers, support requests and operational complexity. It suits teams that have a compliance partner and want reliable controls, reporting and admin tools.",
    faqs: [
      {
        question: "Do you handle RBI licensing?",
        answer:
          "We build software. Licensing and compliance advisory remain with your legal/compliance partners; we implement technical controls you specify.",
      },
      {
        question: "Can you integrate with a KYC or verification provider?",
        answer:
          "Yes, we can integrate with providers you select, subject to their APIs and onboarding requirements. We build the technical flow, while compliance interpretation stays with your advisors.",
      },
      {
        question: "How long does FinTech Growth take?",
        answer:
          "Timelines depend on workflows, integrations and approvals, and are confirmed after discovery. Delivery is typically phased, with core account and transaction features first.",
      },
      {
        question: "Is the ₹20,00,000 price fixed?",
        answer:
          "It is a starting price. Final cost depends on the number of workflows, roles, reports and integrations, and is set in a written proposal.",
      },
      {
        question: "How are payments and GST invoices handled?",
        answer:
          "Payments follow milestones set out in the proposal, and we issue GST invoices with GST at the applicable rate.",
      },
    ],
  },
  "fintech-enterprise": {
    title: "Enterprise FinTech From ₹80L | RWT",
    description:
      "Enterprise FinTech software cost in India from ₹80,00,000 — multi-user architecture, ops panels and high-scale deployment planning.",
    h1: "FinTech Enterprise Platform — From ₹80,00,000",
    intro:
      "FinTech Enterprise Platform is a full-scale package starting at ₹80,00,000, with multi-user FinTech architecture, a secure operational backend, admin, super admin and operations panels, workflow and reporting systems, payment ecosystem integration, advanced data and access control and high-scale deployment planning. It is for established financial products that need enterprise-grade reliability, governance and scale.",
    whoFor:
      "Established financial products, regulated entities and large platforms needing enterprise-grade digital systems. It suits organisations with dedicated compliance, risk and security functions that will review architecture and delivery closely.",
    faqs: [
      {
        question: "Can you integrate with existing cores?",
        answer:
          "Yes. Enterprise scopes often include integrations with existing banking/finance systems via APIs.",
      },
      {
        question: "How do you handle security reviews and penetration testing?",
        answer:
          "We design to your security requirements and can support third-party reviews and penetration tests. Findings are tracked and remediated as part of the delivery process, with external testing costs separate.",
      },
      {
        question: "Do you work under NDAs and with our regulators' requirements in mind?",
        answer:
          "We work under NDAs and implement the technical requirements that your compliance team specifies. Regulatory interpretation and filings remain with your legal and compliance advisors.",
      },
      {
        question: "How long does an enterprise FinTech platform take?",
        answer:
          "It depends on scope, integrations and approvals, and is planned in phases after discovery. Early releases focus on the highest-value and lowest-risk components.",
      },
      {
        question: "What are the commercial terms for a project of this size?",
        answer:
          "Work is covered by a formal agreement with milestone-based payments, and we issue GST invoices at the applicable rate. We can follow your vendor onboarding and procurement processes.",
      },
    ],
  },
  "growth-essentials": {
    title: "Digital Marketing Package From ₹30K/mo | RWT",
    description:
      "Digital marketing package in India from ₹30,000/month — social creatives, basic content strategy and monthly reporting.",
    h1: "Growth Essentials — From ₹30,000/month",
    intro:
      "Growth Essentials is a monthly digital presence package starting at ₹30,000 per month. It includes social media design support, basic content strategy, 8 to 12 creatives each month, profile optimisation guidance and monthly reporting. It is designed for businesses that want consistent, professional output on social channels without hiring a full-time designer.",
    whoFor:
      "Small and mid-sized businesses, clinics, coaching institutes, retailers and professional firms that need steady creative output and light strategy. It suits owners who handle their own posting but struggle with design quality and consistency.",
    faqs: [
      {
        question: "Is ads spend included?",
        answer:
          "Media spend is separate. This package covers creative and strategy support.",
      },
      {
        question: "Is there a minimum contract period?",
        answer:
          "Marketing results build over months, so we generally recommend committing to at least a few months. The exact term and notice period are stated in your proposal.",
      },
      {
        question: "Do you post on our social accounts?",
        answer:
          "The plan covers design and guidance, and your team handles posting unless a different arrangement is agreed. We can discuss scheduling support as part of scope.",
      },
      {
        question: "What does the monthly report include?",
        answer:
          "It summarises what was delivered, how the content performed on key platform metrics and recommendations for the next month. We keep it short and focused on decisions.",
      },
      {
        question: "How is billing done and will we receive a GST invoice?",
        answer:
          "Billing is monthly, usually in advance, and we issue a GST invoice with GST at the applicable rate. The terms are confirmed in the proposal.",
      },
    ],
  },
  "growth-accelerator": {
    title: "SEO & Growth Package From ₹75K/mo | RWT",
    description:
      "SEO and digital marketing package in India from ₹75,000/month — content, ad creatives, landing recommendations and reporting.",
    h1: "Growth Accelerator — From ₹75,000/month",
    intro:
      "Growth Accelerator is an active growth package starting at ₹75,000 per month, combining content strategy, ad creative support, landing page recommendations, performance-focused creatives, monthly reporting and optimisation, and SEO and campaign coordination. It suits brands running campaigns that need creative and conversion support, not just posts. It is the most popular marketing tier.",
    whoFor:
      "Brands, B2B firms and ecommerce businesses running campaigns that need creative, content and conversion input working together. It suits teams that already invest in advertising or SEO and want stronger results from the traffic they pay for or earn.",
    faqs: [
      {
        question: "Do you manage Google Ads accounts?",
        answer:
          "We support creatives, landing inputs, and SEO/campaign coordination. Full media buying scope is confirmed per engagement.",
      },
      {
        question: "Is ad spend part of the ₹75,000 monthly fee?",
        answer:
          "No. Ad spend is paid directly to the platforms and is separate from our fee. We can advise on budgets, but we confirm media buying responsibilities in the proposal.",
      },
      {
        question: "Will you improve our website landing pages directly?",
        answer:
          "We provide recommendations and conversion input, and implementation can be done by us under a website plan or by your developer. This keeps scope and cost clear.",
      },
      {
        question: "How soon will we see results?",
        answer:
          "Paid campaigns can show signals within weeks, while SEO and content typically take several months. We set expectations at the start and review progress each month.",
      },
      {
        question: "How is billing handled and is GST charged?",
        answer:
          "Billing is monthly, normally in advance, with a GST invoice at the applicable rate. Contract term and notice period are described in the proposal.",
      },
    ],
  },
  "growth-engine": {
    title: "Full-Funnel Growth Engine From ₹2.5L/mo | RWT",
    description:
      "Full-funnel digital marketing retainer in India from ₹2,50,000/month — strategy, funnels, creatives and conversion systems.",
    h1: "Growth Engine — From ₹2,50,000/month",
    intro:
      "Growth Engine is a full-funnel growth retainer starting at ₹2,50,000 per month, with growth strategy, funnel support, a campaign creative ecosystem, landing page and conversion optimisation input, content planning, performance review systems and priority execution. It is built for businesses investing seriously in multi-channel acquisition and wanting a dedicated team approach.",
    whoFor:
      "Businesses investing in multi-channel acquisition with dedicated execution, such as scaling D2C brands, education groups, B2B service firms and platforms with significant monthly marketing budgets. It suits companies that have a sales or onboarding process ready to handle higher lead volumes.",
    faqs: [
      {
        question: "Is this only for Delhi clients?",
        answer:
          "No. Delhi-based team, pan-India clients.",
      },
      {
        question: "Does the fee include media buying and ad spend?",
        answer:
          "Ad spend is always separate and paid to the platforms. Media buying and account management responsibilities are defined in the proposal according to your needs.",
      },
      {
        question: "Do you provide a dedicated team?",
        answer:
          "The retainer provides priority execution with a consistent group who understand your business. Team composition and availability are described in the engagement agreement.",
      },
      {
        question: "What is the minimum commitment?",
        answer:
          "Retainers of this size are normally agreed for a minimum term so that strategy can be tested and refined. The term and notice period are written into the proposal.",
      },
      {
        question: "How is billing done and will there be a GST invoice?",
        answer:
          "Billing is monthly, usually in advance, with GST invoices at the applicable rate. We can follow your vendor onboarding and payment process.",
      },
    ],
  },
  "care-plan": {
    title: "Website Maintenance From ₹25K/mo | RWT",
    description:
      "Website maintenance cost in India from ₹25,000/month — updates, bug fixes, backups and basic technical support.",
    h1: "Care Plan — From ₹25,000/month",
    intro:
      "Care Plan is a reliable monthly upkeep package starting at ₹25,000 per month. It covers website maintenance, minor content updates, bug fixes, backup monitoring and basic support. It is for businesses that want a steady technical caretaker after launch so that small issues do not become expensive problems.",
    whoFor:
      "Businesses with a live website, particularly those built by us, that need steady upkeep without a full-time developer. It suits owners who do not want to worry about plugin updates, broken forms, expired certificates or lost backups.",
    faqs: [
      {
        question: "Are hosting fees included?",
        answer:
          "Hosting provider fees are typically separate. We support hosting operations and maintenance within the plan.",
      },
      {
        question: "Do you maintain websites you did not build?",
        answer:
          "Often yes, after a short technical review of the stack, hosting and code quality. If the site has serious problems, we may recommend a one-time clean-up before starting the plan.",
      },
      {
        question: "How quickly do you respond to issues?",
        answer:
          "Response expectations are described in the plan terms. Care Plan has standard response, while faster priority response is part of Dedicated Tech Support.",
      },
      {
        question: "How many updates are included each month?",
        answer:
          "Minor updates are included in reasonable volume, and the practical limit is explained in the proposal. Larger requests are quoted separately.",
      },
      {
        question: "How is billing handled and will we get a GST invoice?",
        answer:
          "Billing is monthly, usually in advance, and we issue a GST invoice with GST at the applicable rate. The contract terms are in the proposal.",
      },
    ],
  },
  "performance-care": {
    title: "Website Performance Care From ₹60K/mo | RWT",
    description:
      "Website support and optimisation package in India from ₹60,000/month — speed, security checks and CMS support.",
    h1: "Performance Care — From ₹60,000/month",
    intro:
      "Performance Care is a hands-on support package starting at ₹60,000 per month. It includes ongoing maintenance, speed optimisation, technical support, security checks, monthly improvements and CMS or admin support. It is meant for websites where speed, security and uptime directly affect leads or revenue, and it is our most popular support tier.",
    whoFor:
      "Sites that need continuous performance and security attention, such as lead-generation websites, ecommerce stores and platforms with active campaigns. It suits businesses whose marketing spend is wasted when pages load slowly or forms fail.",
    faqs: [
      {
        question: "Do you handle Core Web Vitals issues?",
        answer:
          "Yes. Performance Care includes speed optimisation work aimed at real user metrics.",
      },
      {
        question: "Can you improve a site that was built by another agency?",
        answer:
          "Often yes, after a technical review. Some problems come from deep architecture choices, in which case we explain what can be improved within the plan and what would need a larger project.",
      },
      {
        question: "Will speed improvements change search rankings?",
        answer:
          "Speed is one of many factors, and better performance supports user experience and conversions. We do not promise ranking changes, but we aim for measurable improvements in real-user metrics.",
      },
      {
        question: "Are hosting and CDN costs included?",
        answer:
          "Provider fees for hosting, CDN and third-party tools are separate. We manage and optimise them as part of the service and advise if an upgrade is justified.",
      },
      {
        question: "How is billing done and will we receive a GST invoice?",
        answer:
          "Billing is monthly, usually in advance, with a GST invoice at the applicable rate. Terms are described in the proposal.",
      },
    ],
  },
  "dedicated-support": {
    title: "Dedicated Tech Support From ₹2L/mo | RWT",
    description:
      "Dedicated website and product support retainer in India from ₹2,00,000/month — priority response, upgrades and consulting.",
    h1: "Dedicated Tech Support — From ₹2,00,000/month",
    intro:
      "Dedicated Tech Support is a priority retainer starting at ₹2,00,000 per month. It covers priority support, ongoing upgrades, monitoring and issue resolution, feature enhancement support, technical consulting and a dedicated maintenance workflow. It is designed for products and platforms that need a responsive technical partner on call.",
    whoFor:
      "Products and platforms where downtime or slow fixes cost real money, such as live apps, ERP systems, fintech platforms and high-traffic sites. It suits teams without a large in-house engineering group that still need quick, experienced technical help.",
    faqs: [
      {
        question: "Is there a dedicated point of contact?",
        answer:
          "Yes. Dedicated support includes a clear communication and escalation path as part of the retainer.",
      },
      {
        question: "What response times can we expect?",
        answer:
          "Response and escalation targets are agreed in writing at the start, based on issue severity. We discuss what is realistic for your system and team coverage before you commit.",
      },
      {
        question: "Can we use the retainer hours for new features?",
        answer:
          "Feature enhancement support is part of the plan for small and medium improvements. Larger developments are scoped as separate projects, and we explain the distinction at onboarding.",
      },
      {
        question: "Do you support systems built by other vendors?",
        answer:
          "Yes, after a technical review. We recommend an onboarding phase to understand the architecture and document risks before the retainer begins in full.",
      },
      {
        question: "How is billing handled and will we get GST invoices?",
        answer:
          "Billing is monthly, normally in advance, with GST invoices at the applicable rate. We can follow your vendor and procurement processes.",
      },
    ],
  },
};

export type PlanPageModel = {
  seo: PlanSeo;
  plan: PricingPlan;
  categoryId: string;
  categoryTitle: string;
  serviceSlug: string;
  siblingIds: string[];
};

export function getAllPlanPageModels(): PlanPageModel[] {
  const models: PlanPageModel[] = [];
  for (const category of pricingCategories) {
    for (const plan of category.plans) {
      const seoPartial = planSeoById[plan.id];
      if (!seoPartial) continue;
      models.push({
        seo: {
          planId: plan.id,
          categoryId: category.id,
          ...seoPartial,
          ...planSeoContentById[plan.id],
          bodySections: [
            ...(planSeoContentById[plan.id]?.bodySections ?? []),
            ...buildSharedPlanSections(category, plan.id),
            ...buildReadinessSection(category.id, plan.name),
          ],
        },
        plan,
        categoryId: category.id,
        categoryTitle: category.title,
        serviceSlug: serviceSlugById[category.id] ?? "website-design-development",
        siblingIds: category.plans.map((p) => p.id).filter((id) => id !== plan.id),
      });
    }
  }
  return models;
}

export function getPlanPageModel(slug: string) {
  return getAllPlanPageModels().find((m) => m.plan.id === slug);
}

export function allPlanSlugs() {
  return getAllPlanPageModels().map((m) => m.plan.id);
}
