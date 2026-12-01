export type PlanBodySection = {
  heading: string;
  paragraphs: string[];
};

export type PlanSeoContent = {
  bodySections: PlanBodySection[];
  outcomes: string[];
};

const sec = (heading: string, ...paragraphs: string[]): PlanBodySection => ({
  heading,
  paragraphs,
});

export const planSeoContentById: Record<string, PlanSeoContent> = {
  "starter-website": {
    bodySections: [
      sec(
        "Who the ₹25,000 Starter Website is built for",
        "Starter Website is designed for Indian small businesses, consultants, clinics, local service providers and early-stage brands that need to look credible online quickly. If customers already ask for your website link or you lose enquiries to competitors with a proper site, this is the fastest way to fix it.",
        "It is a focused package rather than a stripped-down template. You get a considered structure, clean design and working enquiry paths, which together matter far more than a long list of pages."
      ),
      sec(
        "What your five pages usually cover",
        "Most Starter sites use five pages: Home, About, Services, a Gallery or Proof page, and Contact. Each has one job, and the Home page links people clearly to the page that answers their next question.",
        "We help you plan the content and keep copy short and useful. Clear service descriptions, location details, simple trust signals and visible contact options usually convert better than long brand stories."
      ),
      sec(
        "Mobile-first design, speed and enquiry paths",
        "Most visitors in India will see your site on a phone, so we design for small screens first. Layouts are light, text is readable and tap targets are generous, which helps the page load quickly even on modest connections.",
        "Contact forms and WhatsApp or enquiry buttons are placed where visitors naturally hesitate. Basic SEO setup includes page titles, descriptions, headings and a sitemap, giving search engines a clear picture of your business."
      ),
      sec(
        "Timeline, support and growing later",
        "A Starter website typically goes live in two to three weeks once we receive your content and approvals. The package includes one month of support after launch to fix issues and make early adjustments.",
        "If your needs grow, the site can be upgraded to Growth Website with a CMS and more pages. We build with that path in mind, so you are not forced into a full rebuild."
      ),
      sec(
        "What the ₹25,000 price does not cover",
        "A Starter package is deliberately bounded. It does not include a CMS, a blog engine, online payments, user logins or custom integrations beyond the enquiry form and WhatsApp link. Writing long-form content, product photography and paid stock assets are also outside the base price unless agreed in the proposal.",
        "Knowing this upfront avoids mid-project friction. If you expect to publish weekly articles or manage dozens of pages yourself, Growth Website at ₹75,000 is the more honest fit, and choosing Starter just to save money usually leads to a rebuild within a year."
      ),
      sec(
        "Local SEO basics for Delhi and city-level searches",
        "Basic SEO setup is aimed at being found for your business name and your core service plus city, for example a clinic in South Delhi or an accountant in Gurugram. We write unique titles and descriptions for each page, use a clean heading structure, add your address and phone details consistently and prepare the site for Google Business Profile linking.",
        "SEO on a five-page site is a foundation, not a campaign. Rankings depend on competition, reviews and content over time, so we do not promise positions. If you want ongoing visibility work later, Growth Essentials or Growth Accelerator can pick up from this base."
      ),
      sec(
        "Content and approvals: what we need from you",
        "The biggest factor in launch speed is how quickly you share your logo, service descriptions, contact details, photos and testimonials. We provide a content checklist at kickoff and can edit or tighten your copy so that it reads clearly for customers.",
        "Nominating one person who can approve design and copy within a day or two usually keeps a Starter project inside the two to three week window. Changes after approval are handled within the revision limits stated in your proposal."
      ),
    ],
    outcomes: [
      "A professional five-page website live within weeks",
      "Mobile-friendly pages that load quickly",
      "Enquiry form and WhatsApp contact paths on key pages",
      "Basic SEO setup for local and service searches",
      "One month of post-launch support",
      "A clear upgrade path to Growth Website without a full rebuild",
    ],
  },
  "growth-website": {
    bodySections: [
      sec(
        "Why businesses choose the ₹75,000 Growth Website",
        "Growth Website suits SMEs that have outgrown a basic brochure site. If you publish updates, run several services, or need a team member to edit content without calling a developer, a CMS-backed site is the right step.",
        "It is also our most popular website plan because it balances cost with control: custom design, a content management panel and a lead system, without enterprise-level complexity."
      ),
      sec(
        "Custom UI, up to 12 pages and a content system",
        "Instead of a stock template, we design a custom interface around your brand and audience. Up to 12 pages give room for individual service pages, an About section, case studies, a blog and contact paths.",
        "The CMS lets your team edit page content, publish articles and manage media. We structure content types carefully, so the site stays consistent as more pages are added."
      ),
      sec(
        "Lead forms, speed and on-page SEO structure",
        "Lead forms and an enquiry system capture details in a structured way, and a basic admin panel lets your team view and manage them. This avoids the common problem of leads lost in scattered inboxes.",
        "We optimise images and scripts for speed, and plan headings, metadata, internal links and URLs for on-page SEO. Each service page is built to target a specific search intent, supporting long-term organic growth."
      ),
      sec(
        "Delivery and support",
        "Growth websites typically take four to six weeks, depending on content readiness and revision rounds. The plan includes two months of support after launch.",
        "When you need deeper administration, workflows or integrations, you can move up to the Business Website Suite or add a dedicated admin system."
      ),
      sec(
        "How the CMS works for your team in practice",
        "The CMS is set up around the content you actually publish: service pages, case studies, blog articles, team profiles, FAQs and downloads. Editors get simple forms rather than a blank page builder, so layouts stay consistent and a new article does not break the design.",
        "We run a short handover session and share written instructions. Most teams are comfortable publishing a page or post independently within the first week, and the two months of included support covers questions as they come up."
      ),
      sec(
        "SEO planning across twelve pages",
        "Twelve pages is enough to build a proper search structure. We usually map one page per primary service, a few supporting pages for locations or industries, and a blog that answers the questions customers ask before buying. Each page gets its own target topic so pages do not compete with each other.",
        "Technical foundations such as clean URLs, XML sitemap, canonical tags, image compression and Core Web Vitals-conscious builds are part of the work. Content creation and ongoing link building are separate and can be added through a marketing retainer."
      ),
      sec(
        "Choosing between Growth and Business Suite",
        "Growth Website works when one admin panel and a single team are enough. If you need separate permission levels for marketing, sales and management, deep CRM integrations or several microsites under one system, the ₹2,50,000 Business Website Suite is the better tier.",
        "The wrong choice has a cost either way. Under-buying leads to workarounds in spreadsheets and email, while over-buying ties budget to features you will not use for a year. We would rather recommend the smaller plan if it genuinely fits."
      ),
    ],
    outcomes: [
      "A custom-designed site of up to 12 pages",
      "A CMS so your team can edit content and publish blogs",
      "Structured lead capture with a basic admin view",
      "Speed optimisation and on-page SEO structure",
      "Two months of post-launch support",
      "A structured content plan so each service has its own search-focused page",
    ],
  },
  "business-website": {
    bodySections: [
      sec(
        "A website treated as a business system",
        "The Business Website Suite is for brands whose website does real operational work: handling enquiries, serving content to several teams, integrating with a CRM and presenting a premium image. It starts at ₹2,50,000 and scales with scope.",
        "Rather than a collection of pages, it is a managed ecosystem with custom design, structured content, administration layers and integrations."
      ),
      sec(
        "Admin, super admin and role-based access",
        "The suite includes a CMS, an admin panel and a super admin panel. Different team members can be given different permissions, so marketing edits content, sales sees leads and leadership has full oversight.",
        "A lead and enquiry dashboard keeps follow-up organised, and dynamic content sections let you reuse blocks across pages without developer help."
      ),
      sec(
        "Advanced SEO, analytics and integrations",
        "We build an SEO-ready structure covering page hierarchy, schema where relevant, internal linking and performance. Analytics integration gives you clear visibility into traffic sources and conversions.",
        "API and CRM integrations connect the site to your sales tools, notification systems and other platforms, so enquiries flow into your process automatically."
      ),
      sec(
        "Security, timeline and long-term support",
        "Security optimisation covers access control, input validation, secure hosting configuration and sensible monitoring. These matter more as the website carries more business value.",
        "Projects typically take eight to twelve weeks and include three months of support. Many clients then continue with a monthly care plan to keep the platform performing."
      ),
      sec(
        "Discovery and architecture before design",
        "A Suite project starts with structured discovery: stakeholder interviews, a content and page inventory, user journeys, integration list and a permission matrix. The output is a sitemap, technical approach and phased scope that all teams sign off before design begins.",
        "This stage can feel slow compared with smaller plans, but it is where most large-site budget overruns are prevented. It also gives your internal teams a shared document to reference when priorities change during the build."
      ),
      sec(
        "Content governance for multi-team publishing",
        "When several people edit one site, governance matters. We configure draft and publish states, role-specific permissions and reusable content blocks so that brand guidelines are followed without manual policing.",
        "Super admin controls let a senior owner manage users, review activity and protect critical templates. For companies that have faced accidental page changes or inconsistent messaging, this layer is often the main reason to choose the Suite."
      ),
      sec(
        "SEO at scale and what unlimited core pages really means",
        "Unlimited core pages means we do not cap the number of standard pages in the agreed templates, which helps large service, location or product-category structures. It does not mean unlimited custom-designed templates or unlimited new features, and the proposal defines the template set clearly.",
        "At this scale SEO depends on information architecture, internal linking, schema where relevant, page speed and consistent publishing. We build the technical base; content strategy and link-building campaigns are better handled through a marketing plan alongside the site."
      ),
      sec(
        "Risks of choosing the wrong tier",
        "Companies sometimes buy Growth Website and later layer on custom code to approximate roles, approvals and CRM sync. That usually costs more than starting with the Suite, and the result is harder to maintain.",
        "The opposite mistake is buying the Suite for a site that has two editors and a single contact form. If your needs are that simple, we will say so and suggest Growth Website instead."
      ),
    ],
    outcomes: [
      "A fully custom website with unlimited core pages",
      "CMS, admin and super admin control with role-based access",
      "Lead dashboard and CRM or API integrations",
      "Analytics and advanced SEO-ready structure",
      "Three months of support after launch",
      "A documented architecture, sitemap and permission matrix before design starts",
      "Governed publishing workflows suited to multi-team editing",
    ],
  },
  "brand-starter": {
    bodySections: [
      sec(
        "A professional identity from ₹35,000",
        "Brand Starter gives new and growing businesses a clean, usable identity without agency-scale cost. It covers a logo, colour palette, typography direction, three social post templates and a basic usage guide.",
        "The aim is simple: look consistent and credible wherever people meet your brand, from a visiting card to an Instagram profile."
      ),
      sec(
        "How the logo process works",
        "We begin with a short discovery on your business, customers and competitors. From there we explore directions, refine a primary mark and test how it behaves at small sizes, on dark backgrounds and in social avatars.",
        "A logo that works only in a large presentation is not useful. We prioritise clarity and flexibility over decoration."
      ),
      sec(
        "Colour, type and social templates",
        "The colour palette and typography direction give your team a consistent look across materials. Three social templates help you start posting in a recognisable style from day one.",
        "The basic usage guide explains logo spacing, colour use and font pairing, so printers, designers and freelancers can apply the identity correctly."
      ),
      sec(
        "Timeline and next steps",
        "Brand Starter normally takes two to three weeks. After delivery, many businesses continue to a website build, where the identity carries directly into design.",
        "If you later need a fuller system with a pitch deck and guidelines, Brand Growth builds on the same foundation."
      ),
      sec(
        "What is and is not included at ₹35,000",
        "Brand Starter covers the core visual identity: primary logo, colour palette, typography direction, three social templates and a short usage guide. It does not include a full stationery suite, packaging design, a pitch deck, motion graphics or naming and trademark work.",
        "If you need those additional pieces, Brand Growth at ₹90,000 includes a logo suite, social kit and pitch deck design. We state the exact deliverables in the proposal so you can compare plans accurately."
      ),
      sec(
        "Working process and feedback rounds",
        "The process runs through discovery, directions, refinement and final files. You review at defined points and give consolidated feedback, which keeps the project to two or three weeks and avoids endless small changes.",
        "The strongest results come when you share examples of brands you like and dislike, plus a clear description of your customer. Taste can be hard to describe, so references help us understand what you mean by modern, premium or friendly."
      ),
      sec(
        "Final files and how to use them",
        "You receive logo files for web and print, including transparent and colour variants, along with the colour codes and recommended fonts. Where fonts require a licence, we tell you before the project is finalised.",
        "Having these files organised helps every future vendor. Printers, signage makers, website developers and social media freelancers can work from the same material rather than recreating your logo from a screenshot."
      ),
    ],
    outcomes: [
      "A logo ready for web, print and social use",
      "A defined colour palette and typography direction",
      "Three social templates for consistent posting",
      "A basic usage guide for vendors and teams",
      "Organised final files that vendors and freelancers can use without guessing",
    ],
  },
  "brand-growth": {
    bodySections: [
      sec(
        "A complete identity system from ₹90,000",
        "Brand Growth is for businesses whose brand has to work across many touchpoints: website, social media, proposals, decks and events. It is our most chosen branding plan because it covers the full toolkit most teams need.",
        "You receive a logo suite, colour system, typography system, visual direction, social design kit, business profile or pitch deck design and a guidelines document."
      ),
      sec(
        "Logo suite and visual direction",
        "A logo suite includes primary, secondary and compact versions so the identity works everywhere. Visual direction defines imagery, iconography and layout feel, so designs do not drift over time.",
        "This reduces decision fatigue for your team: when someone needs a new graphic, the rules already exist."
      ),
      sec(
        "Social kit and business profile or pitch deck",
        "The social design kit gives reusable layouts for announcements, offers, testimonials and educational posts. A business profile or pitch deck design presents your company well in sales conversations and investor meetings.",
        "For many businesses this is where a professional brand begins to pay back, because first-contact material looks as strong as the work behind it."
      ),
      sec(
        "Guidelines that keep the brand consistent",
        "The guidelines document covers logo usage, colours, type, imagery and digital application. It is practical enough for non-designers and clear enough for agencies.",
        "Brand Growth typically takes four to six weeks and pairs naturally with a website project built on the same visual system."
      ),
      sec(
        "Why teams outgrow a single logo",
        "As a business adds salespeople, social channels and proposals, a lone logo file is not enough. Different people make different choices about colour, fonts and layout, and within months the brand looks inconsistent to customers.",
        "Brand Growth fixes that by turning taste into a system. The logo suite, palettes, type rules and templates give everyone the same starting point, and that consistency tends to make a business look larger and more reliable."
      ),
      sec(
        "Pitch deck and business profile design",
        "The business profile or pitch deck design is a structured template with layouts for problem, solution, services, proof, team and contact. We focus on clarity and hierarchy so that your story is easy to read on a phone as well as on a screen share.",
        "Content shaping is limited to organising your material into the layouts. If you need full messaging strategy or investor narrative writing, we can discuss it as separate work so the scope remains clear."
      ),
      sec(
        "Guidelines as a working document",
        "The guidelines document is written for use, not for show. It explains logo clear-space, minimum sizes, colour values, type pairings, imagery style and examples of correct and incorrect usage.",
        "Handing this to a new designer, printer or agency saves hours of back-and-forth. It also protects your investment because the identity stays intact when staff or vendors change."
      ),
      sec(
        "Brand Growth versus Brand System Pro",
        "Brand Growth fits businesses that need a complete identity toolkit. Brand System Pro at ₹2,50,000 goes further into website visual direction, UI design language and a starter component library for digital products.",
        "Choosing the lower tier is sensible if you have no product interface to design. Choosing it when you are launching an app or large platform can leave gaps that you pay to fill later."
      ),
    ],
    outcomes: [
      "A full logo suite with usage variations",
      "Colour, typography and visual direction systems",
      "A social design kit for consistent content",
      "A business profile or pitch deck design",
      "A brand guidelines document",
      "Templates and rules that let non-designers produce on-brand material",
    ],
  },
  "brand-system-pro": {
    bodySections: [
      sec(
        "Identity and digital design in one system",
        "Brand System Pro, from ₹2,50,000, serves companies that need identity, website direction and product UI to feel like one coherent whole. It suits launches, large rebrands and businesses with several customer-facing products.",
        "Instead of delivering a logo and leaving implementation to chance, we produce the rules and starter assets that carry the brand through every channel."
      ),
      sec(
        "Extended guidelines and website direction",
        "Extended guidelines go beyond logo use to cover layout principles, imagery, tone of voice cues, iconography and application examples. Website design direction translates the identity into page layouts, components and responsive behaviour.",
        "A full website build is quoted separately under website plans, but the direction work means developers and designers start with clear decisions."
      ),
      sec(
        "Social system, decks and UI language",
        "A social media system and presentation or business deck kit keep marketing and sales material uniform. UI design language support defines buttons, forms, spacing and typography scales for digital products.",
        "The design system starter library packages these into reusable components, saving time and reducing inconsistency as teams expand."
      ),
      sec(
        "Timeline and fit",
        "Brand System Pro usually runs six to ten weeks, depending on touchpoints and feedback rounds. It involves more collaboration with your stakeholders, and we plan review points accordingly.",
        "If you only need a logo and basic guide, Brand Starter or Brand Growth will be more economical."
      ),
      sec(
        "Stakeholder workshops and brand strategy inputs",
        "A system-level project needs agreement across leadership, marketing, sales and product. We run structured workshops to capture positioning, audience, tone and constraints, and we record decisions so they do not get reopened at every review.",
        "These sessions take time from your side. If senior stakeholders cannot be available for the agreed reviews, the project stretches, which is why we plan the feedback calendar at the start."
      ),
      sec(
        "From design language to starter component library",
        "UI design language defines the building blocks of your digital surfaces: colour roles, type scale, spacing, buttons, forms, cards and navigation patterns. The starter component library packages those decisions into reusable pieces for designers and developers.",
        "It is a starter, not a full product design system with every state and variant. If you later need an extensive component system for a large product, we can scope that separately as the product matures."
      ),
      sec(
        "How it connects to website and app builds",
        "Website design direction means the identity is shown on real page layouts before development starts. That reduces rework because developers inherit decisions rather than interpret a logo file.",
        "Website and app development are quoted under their own plans, such as Business Website Suite or App Growth. Doing the brand system first generally makes those later estimates tighter and avoids paying for design changes in code."
      ),
      sec(
        "Who should not choose Brand System Pro",
        "If you only need a logo, colours and a social template, this plan is more than you need. Brand Starter at ₹35,000 or Brand Growth at ₹90,000 will deliver better value.",
        "The Pro tier makes sense when inconsistency has a measurable cost, such as sales material that does not match the website or an app that looks like a different company. We discuss this honestly before you commit."
      ),
    ],
    outcomes: [
      "Full identity design with extended guidelines",
      "Website design direction aligned to the brand",
      "A social system and presentation deck kit",
      "UI design language and starter component library",
      "A shared rulebook for in-house teams, agencies and developers",
    ],
  },
  "app-mvp": {
    bodySections: [
      sec(
        "Test your idea with a real app for ₹2,50,000",
        "App MVP is built for founders and businesses who want to validate a mobile product before committing to a large build. It focuses on one platform, Android or iOS, and a small set of core features.",
        "A tightly scoped MVP reduces risk. You learn how real users behave, then invest in the features that matter."
      ),
      sec(
        "What eight to ten screens can achieve",
        "Eight to ten screens are enough for a meaningful first product: onboarding, login, a main dashboard or feed, a detail view, a profile and a few supporting screens. We design flows to be simple and obvious.",
        "Basic UI and UX design is included, with attention to readable layouts, clear navigation and sensible empty and error states."
      ),
      sec(
        "Login, backend and notifications",
        "The package includes a login and signup flow, basic backend integration and push notifications. This gives you real users, stored data and a way to bring people back to the app.",
        "We build with clean APIs, so the MVP can grow into a larger product without discarding the foundation."
      ),
      sec(
        "Store deployment and timeline",
        "We support app deployment, including listing preparation and submission. An MVP typically takes eight to twelve weeks, plus store review time.",
        "When you are ready for cross-platform reach, admin panels and analytics, App Growth is the natural next stage."
      ),
      sec(
        "Scoping an MVP that is actually minimal",
        "Most failed MVPs are not under-built, they are over-scoped. We start by identifying the single journey that proves your idea, such as booking a service, placing an order or tracking a task, and we cut or postpone everything that does not support it.",
        "Eight to ten screens usually cover onboarding, login, the main journey, a profile and settings. Features like referrals, in-app chat, multi-language support and advanced analytics are typically deferred to a later release unless they are essential to the test."
      ),
      sec(
        "Android or iOS first: how to decide",
        "In India, Android usually reaches the larger share of users, so many consumer products launch there first. B2B and premium audiences sometimes lean toward iOS, so the right answer depends on who your first thousand users are.",
        "We help you choose based on your audience, not on technology preference. If you need both platforms from day one, App Growth with a cross-platform build is generally more economical than buying two separate MVPs."
      ),
      sec(
        "Backend, push notifications and store release",
        "Basic backend integration covers user accounts, data storage and the APIs your screens need. Push notifications are included so you can bring users back, send updates and test engagement from the first release.",
        "Deployment support covers store listing preparation, build submission and guidance through review feedback. Developer account fees, such as Google Play and Apple Developer charges, are paid by you and are not part of the package price."
      ),
      sec(
        "After launch: what the next investment looks like",
        "A good MVP produces data: which screens users reach, where they drop off and what they ask for. We recommend a short review after launch to decide whether to improve, pivot or expand.",
        "If the product is working, the usual next step is App Growth at ₹7,50,000 with custom UI, more screens, an admin panel and analytics. If it is not, you will have spent a limited amount to learn that, which is the point of an MVP."
      ),
    ],
    outcomes: [
      "A store-ready app on Android or iOS",
      "Clean core flows within 8–10 screens",
      "Login, backend connection and push notifications",
      "Deployment support for the store listing",
      "A foundation that can scale to a fuller product",
      "A defined post-launch review so that the next release is based on real usage",
    ],
  },
  "app-growth": {
    bodySections: [
      sec(
        "A stronger cross-platform app from ₹7,50,000",
        "App Growth suits businesses that have moved past the idea stage and need a polished app with dashboards, integrations and backend control. It is our most popular app package.",
        "A cross-platform approach, commonly using Flutter, serves Android and iOS users from a shared codebase, which controls cost and keeps both versions consistent."
      ),
      sec(
        "Custom design and 15–25 screens",
        "Custom UI and UX design shapes the experience around your users, not a template. With 15 to 25 screens, the app can support richer journeys such as profiles, orders, bookings, history, settings and support.",
        "We prototype flows before development, so key decisions are tested with your team early."
      ),
      sec(
        "Admin panel, dashboard and APIs",
        "The package includes admin panel integration, so your team can manage users, content and data from a web interface. A user dashboard gives customers visibility into their activity, and API integrations connect the app to payments, messaging or other services.",
        "Analytics setup helps you understand which features are used and where people drop off."
      ),
      sec(
        "Delivery, support and scaling",
        "App Growth typically takes four to six months and includes two months of support. We monitor stability and help with early updates.",
        "For multiple modules, complex roles and long-term scale, the App Enterprise package provides a wider architecture."
      ),
      sec(
        "One codebase for Android and iOS",
        "A cross-platform build, commonly with Flutter, lets us deliver both apps from a shared codebase. That usually lowers build and maintenance cost compared with two native apps, while giving users a consistent, smooth experience.",
        "Native development is still the better path for products that depend heavily on platform-specific hardware features or very demanding graphics. We tell you early if your requirements point that way, because it changes the budget."
      ),
      sec(
        "Custom UI/UX across 15 to 25 screens",
        "We start with user flows and wireframes, then move to a custom interface rather than a stock template. Fifteen to twenty-five screens allow for richer journeys such as onboarding, search, details, checkout or booking, history, notifications and account settings.",
        "Design is tested with clickable prototypes before development, so you can see and approve how the app behaves. Changes at prototype stage are far cheaper than changes after code is written."
      ),
      sec(
        "Admin panel, APIs and analytics",
        "The admin panel integration lets your team manage users, content, orders or requests without developer help. APIs connect the app to payment providers, messaging services, maps or your existing business systems, depending on scope.",
        "Analytics setup tracks the events that matter to your business, such as sign-ups, activation and repeat usage. Without this, post-launch decisions are guesses, so we agree the measurement plan before development starts."
      ),
      sec(
        "Choosing App Growth over MVP or Enterprise",
        "If you are still testing a core idea, App MVP at ₹2,50,000 is the more cautious choice. If you need multiple user types, complex permissions, reporting and long-term scale, App Enterprise at ₹25,00,000 is more appropriate.",
        "App Growth sits between the two. It is a strong fit for businesses with a clear product, moderate complexity and the need to look polished on both major platforms."
      ),
    ],
    outcomes: [
      "A cross-platform app for Android and iOS",
      "Custom UI and UX across 15–25 screens",
      "Admin panel and user dashboard",
      "API integrations and analytics setup",
      "Two months of support after launch",
      "An agreed analytics plan so post-launch decisions use real data",
    ],
  },
  "app-enterprise": {
    bodySections: [
      sec(
        "A full mobile ecosystem from ₹25,00,000",
        "App Enterprise is for organisations that treat mobile as a core channel with multiple user types, modules and integrations. It begins with architecture planning, so the app and backend can scale together.",
        "This tier suits large consumer apps, field-operation tools, multi-vendor platforms and enterprise customer applications."
      ),
      sec(
        "Android, iOS and complex user journeys",
        "The package includes Android and iOS deployment, with complex journeys such as multi-step onboarding, approvals, scheduling, payments and personalised dashboards.",
        "We design role-specific experiences, so customers, partners and staff each see interfaces suited to their tasks."
      ),
      sec(
        "CMS, admin, super admin and backend scale",
        "A CMS, admin and super admin layer controls content, users and operations. The scalable backend and role-based systems support growth in users, data and features.",
        "Reporting dashboards give leadership visibility into usage and performance, while performance optimisation keeps the app responsive under load."
      ),
      sec(
        "Phased delivery and post-launch support",
        "Enterprise apps are delivered in phases over six to twelve months, with demonstrable milestones. Post-launch support covers monitoring, fixes and planned enhancements.",
        "Final pricing depends on modules, integrations and timeline, and is confirmed after discovery."
      ),
      sec(
        "Architecture, security and performance planning",
        "Enterprise apps begin with an architecture phase that defines the data model, API design, authentication approach, hosting environment and performance targets. Decisions made here shape cost and stability for years, so we document them clearly.",
        "Security planning covers user data handling, access control, session management and secure communication. Where your industry has specific rules, your compliance team defines the requirements and we implement the technical controls accordingly."
      ),
      sec(
        "Multiple user roles and operational panels",
        "Complex products usually serve several audiences: customers, field staff, partners, support agents and administrators. Each needs its own journey and permission level, which is why the package includes CMS, admin and super admin layers.",
        "Reporting dashboards give management visibility into usage, performance and exceptions. These panels are often as important as the mobile app itself, because operations teams spend their working day inside them."
      ),
      sec(
        "Phased delivery, testing and release management",
        "We deliver in phases with demonstrable milestones, so core journeys go live before secondary modules. Each phase includes functional testing, device coverage checks and performance review, followed by staged rollout where appropriate.",
        "Release management also covers store compliance, version control and rollback planning. For large user bases, a staged release limits the impact of any unexpected issue."
      ),
      sec(
        "Budget realities and when this tier is the wrong choice",
        "A ₹25,00,000 starting price reflects team size, duration and depth of engineering. Final cost depends on the number of modules, integrations, user roles and compliance requirements, and we confirm it after discovery.",
        "If your user base is small or your requirements are still changing, spending at this level too early is risky. In those cases, App Growth with a clear upgrade path is usually the smarter way to begin."
      ),
    ],
    outcomes: [
      "Full mobile architecture with Android and iOS delivery",
      "CMS, admin and super admin panels",
      "Scalable backend with role-based systems",
      "Reporting dashboards and performance optimisation",
      "Post-launch support for continued growth",
      "A documented architecture and security approach agreed before build starts",
    ],
  },
  "software-starter": {
    bodySections: [
      sec(
        "Replace spreadsheets with real software from ₹3,50,000",
        "Software Starter is for businesses with a clear internal problem, such as managing clients, tracking jobs or coordinating a team, that spreadsheets no longer handle. It delivers a focused web application or portal.",
        "By limiting scope to up to three key modules, we keep cost and timeline predictable while delivering something your team can use daily."
      ),
      sec(
        "Three modules that fit your workflow",
        "Typical module sets include customer records, task or job tracking, document handling, scheduling or simple billing. We choose modules during discovery, based on where the biggest time is lost.",
        "Each module is designed with your workflow in mind, so staff do not have to adapt to the tool."
      ),
      sec(
        "Admin dashboard, users and reporting",
        "An admin dashboard and user management control who can access what. Basic reporting turns records into useful summaries without exporting to Excel every week.",
        "The secure backend setup includes authentication, validation and data protection appropriate to a small business application."
      ),
      sec(
        "Delivery and the path to scale",
        "Software Starter usually takes eight to twelve weeks. We build with room to grow, so you can add modules later or move to Software Growth.",
        "That keeps early investment small while protecting you from a rebuild when requirements expand."
      ),
      sec(
        "Mapping your process before writing code",
        "We begin by documenting how work flows today: who enters data, who approves, what gets reported and where mistakes happen. This map determines which three modules deliver the most value, such as orders, inventory or customer records.",
        "Skipping this step is the most common reason custom software disappoints. A short workshop with the people who do the work usually uncovers requirements that managers do not see."
      ),
      sec(
        "What three modules can and cannot cover",
        "Three modules are enough for a meaningful tool, for example customers, jobs and invoices, or leads, quotes and follow-ups. Each module includes screens, validation, search, filters and basic reports.",
        "Heavy integrations, complex approval chains, large data migrations and customer-facing mobile apps are outside the base scope. If your process needs these, Software Growth at ₹12,00,000 is the more suitable tier."
      ),
      sec(
        "Security, users and reporting",
        "User management lets you create accounts, assign roles and deactivate staff who leave. The secure backend handles authentication, input validation and data protection, along with backups configured with your hosting setup.",
        "Basic reporting gives managers the numbers they usually chase by phone, such as pending items, completed work and monthly totals. More advanced analytics can be added later as the system matures."
      ),
      sec(
        "Rollout and adoption",
        "A new tool only works if people use it. We recommend a short pilot with a small group, followed by training and a clear date on which the old spreadsheet is retired.",
        "Software Starter usually takes eight to twelve weeks. After launch you can add modules, connect new systems or move to Software Growth without rebuilding the core."
      ),
    ],
    outcomes: [
      "A custom web app or portal for one core process",
      "Up to three working modules",
      "Admin dashboard with user management",
      "Basic reporting and a secure backend",
      "A base that can expand into a larger system",
      "A documented process map that guides module priorities",
    ],
  },
  "software-growth": {
    bodySections: [
      sec(
        "Multi-module software from ₹12,00,000",
        "Software Growth suits organisations whose operations span teams, departments or customer groups. It delivers a multi-module web application with dashboards, roles and workflows built around your process.",
        "This is our most popular software package for companies replacing several disconnected tools with one platform."
      ),
      sec(
        "CRM and workflow-style systems",
        "Common builds include CRM-style platforms with pipelines, task assignment, approvals and notifications. Each user sees a dashboard relevant to their responsibilities, with the data they need to act.",
        "Role-based access keeps sensitive information protected and supports clear accountability."
      ),
      sec(
        "Custom reporting and integrations",
        "Custom reporting turns operational data into meaningful views for managers and leadership. API integrations connect the platform to accounting tools, messaging, payment gateways and other systems.",
        "We design scalable backend architecture so that performance holds as records and users grow."
      ),
      sec(
        "Phased delivery",
        "Growth projects run four to six months, delivered in phases so your team can start using core modules early. Feedback from real use shapes later phases.",
        "Final pricing depends on module count, integrations and complexity, and is confirmed after discovery."
      ),
      sec(
        "Discovery, process maps and module planning",
        "Growth projects begin with a discovery phase that maps each department's workflow, shared data and handoffs. The result is a module list, data model and release plan, with priorities agreed by the people who will rely on the system.",
        "This discovery is where scope is controlled. Modules that sound similar often hide different rules, and settling those details early prevents costly changes in the middle of development."
      ),
      sec(
        "Role-based access and workflow design",
        "Different teams need different views. Sales may see pipelines, operations may see tasks and finance may see approvals, while managers see summaries across all of them. Role-based access ensures that people see and change only what they should.",
        "Workflow design covers statuses, approvals, notifications and audit trails. Getting these right is what turns a database with screens into a system that people trust."
      ),
      sec(
        "Custom reporting and integrations",
        "Custom reporting is built around the decisions your leaders make weekly: sales by region, delays by team, outstanding payments and utilisation. We design reports with your managers rather than guessing which charts are useful.",
        "API integrations connect the platform to accounting tools, payment gateways, messaging services and other systems. Each integration is scoped individually because its effort depends on the quality of the other system's API."
      ),
      sec(
        "Moving up to Enterprise, or down to Starter",
        "Software Starter at ₹3,50,000 is better when you need a single focused tool. Software Enterprise at ₹45,00,000 is for product-grade platforms with complex permissions, multiple dashboards and heavy scale requirements.",
        "Software Growth is the middle path for real operational systems. We will tell you if a smaller plan will do or if your needs suggest a larger programme."
      ),
    ],
    outcomes: [
      "A multi-module application with admin and dashboards",
      "Role-based access across teams",
      "CRM or workflow-style process management",
      "Custom reports for managers and leadership",
      "API integrations with your existing tools",
      "A module roadmap and data model agreed with each department",
    ],
  },
  "software-enterprise": {
    bodySections: [
      sec(
        "Product-grade platforms from ₹45,00,000",
        "Software Enterprise is for companies building SaaS products, large operational platforms or complex multi-user systems. It starts with architecture planning for performance, security and long-term maintainability.",
        "At this scale, early technical decisions affect cost for years, so we invest heavily in design before writing production code."
      ),
      sec(
        "Complex workflows and permissions",
        "Enterprise platforms often involve multiple user types, approval chains, multi-entity data and detailed permissions. We model these carefully, with testing around edge cases and failure paths.",
        "Multiple dashboards and role-specific interfaces help each group work efficiently."
      ),
      sec(
        "Integrations, automation and deployment",
        "Advanced backend systems handle background processing, integrations and automation. Security, scalability and deployment architecture are planned, including environments, monitoring and release processes.",
        "This reduces operational risk once the system is live and carrying critical business activity."
      ),
      sec(
        "Programme-style delivery",
        "Enterprise projects are delivered as phased programmes, with early releases followed by additional modules. A first release is often possible within four to five months.",
        "The starting price of ₹45,00,000 is a baseline; final commercials depend on scope, integrations and timeline."
      ),
      sec(
        "Discovery, architecture and technical risk",
        "Enterprise software starts with an in-depth discovery to identify requirements, constraints and risks. We define system boundaries, data ownership, integration points and non-functional needs such as performance, availability and audit.",
        "Technical risks are surfaced early through short prototypes or spikes, so major unknowns are tested before the main build. This approach protects budget and avoids late surprises."
      ),
      sec(
        "Multi-tenant, multi-user and permission complexity",
        "SaaS products often need multi-tenancy, subscription logic, organisation hierarchies and detailed permissions. Internal platforms may need approvals that vary by department, location or value.",
        "These requirements affect database design, security and testing effort far more than the visible screens suggest. We plan them explicitly so the platform does not need a rewrite at the first large customer."
      ),
      sec(
        "Delivery governance and quality",
        "Delivery follows a phased plan with regular demos, test environments and documented acceptance criteria. Quality practices include automated testing where it pays off, code review and staged deployment.",
        "Clear governance matters at this size. We agree decision rights, change request handling and reporting rhythm at the start so progress and cost remain visible to your leadership."
      ),
      sec(
        "Pricing, phasing and the case for starting smaller",
        "A ₹45,00,000 starting price covers a substantial engineering effort, and final commercials depend on modules, integrations, security needs and timeline. We often propose phases so the first release reaches users before the entire vision is built.",
        "Where a product idea is still unproven, Software Growth or an MVP-style first phase is usually wiser. Enterprise commitment is best made when requirements and demand are reasonably clear."
      ),
    ],
    outcomes: [
      "Full custom product architecture",
      "Multi-user environment with complex permissions",
      "Multiple dashboards and role-specific interfaces",
      "Integrations and automation across systems",
      "Deployment architecture built for security and scale",
      "A phased roadmap that gets a first release to users earlier",
    ],
  },
  "cms-essentials": {
    bodySections: [
      sec(
        "Take control of your website content from ₹60,000",
        "CMS Essentials gives your team a custom backend to manage website content without developer tickets. It is for businesses with a live or planned site that changes regularly.",
        "Instead of heavy generic platforms, we build a panel around the content types and tasks you actually use."
      ),
      sec(
        "Page controls, media and enquiries",
        "Page content controls let editors change text, images, sections and calls to action safely. Media upload management keeps images and documents organised.",
        "Inquiry management collects form submissions in one place, so your team can review, track and respond."
      ),
      sec(
        "A simple admin dashboard",
        "The basic admin dashboard gives an overview of content and enquiries. It is designed for non-technical staff, with plain labels, clear navigation and guarded actions.",
        "This reduces mistakes and gives you confidence that the website will stay consistent when different people make changes."
      ),
      sec(
        "Existing sites and timelines",
        "In many cases the CMS can be added to an existing site after a quick stack audit. Some older sites need a partial rebuild to support clean editing.",
        "CMS Essentials is usually delivered in two to four weeks, with training at handover."
      ),
      sec(
        "What you can edit and what stays locked",
        "We decide with you which parts of the site should be editable: page text, banners, images, testimonials, FAQs, downloads and contact details. Layout and structure remain protected so that routine edits do not break the design.",
        "Keeping some elements fixed is a feature, not a limitation. It means a busy team member can update an offer in minutes without needing design skills or fear of damaging the page."
      ),
      sec(
        "Media management and enquiry handling",
        "Media upload management organises images and documents in one library, with sensible size handling so heavy files do not slow the site. Staff can replace a brochure or banner without touching code.",
        "Enquiries submitted through forms are stored in the panel with timestamps and status, so they are not lost in a single inbox. A basic dashboard shows recent activity and pending items."
      ),
      sec(
        "Adding a CMS to an existing website",
        "Whether your current site can take a CMS depends on how it was built. We carry out a short stack audit and then confirm whether the panel can be attached, or whether a partial rebuild is cleaner.",
        "This honesty matters. Forcing a CMS onto a fragile older site can create bugs and slow pages, and we would rather advise a different route than sell a quick fix that does not last."
      ),
      sec(
        "CMS Essentials versus Admin Operations Suite",
        "CMS Essentials manages website content and enquiries. If you need to handle users, records, approvals and internal tasks, Admin Operations Suite at ₹2,00,000 is designed for that purpose.",
        "Choosing the smaller plan for a content problem is sensible. Using a content panel as a stand-in for operations software tends to create workarounds that are hard to maintain."
      ),
    ],
    outcomes: [
      "Self-service editing of pages and sections",
      "Organised media library",
      "Centralised enquiry management",
      "A basic admin dashboard for overview",
      "A stack audit that confirms the cleanest route for adding a CMS",
    ],
  },
  "admin-operations": {
    bodySections: [
      sec(
        "Operations control from ₹2,00,000",
        "The Admin Operations Suite is for businesses whose team works inside an admin interface every day: handling leads, users, bookings, records and approvals. It is our most chosen CMS and admin plan.",
        "A well-designed admin system saves hours each week and reduces errors from manual handling."
      ),
      sec(
        "Role-based access and data modules",
        "Role-based access ensures staff see only what they should. Data management modules cover the records your business depends on, with search, filters, bulk actions and exports.",
        "We design screens around real tasks, such as reviewing a lead, approving a request or updating a customer record."
      ),
      sec(
        "Leads, users and approval flows",
        "Lead, inquiry and user management centralise customer activity. Approval flow support routes requests to the right person and records decisions.",
        "A basic analytics dashboard helps managers see volumes, statuses and trends without building manual reports."
      ),
      sec(
        "Delivery and scope boundaries",
        "Admin Operations Suites typically take six to ten weeks. They are operational panels rather than full ERP systems.",
        "If you need multi-department modules such as HR, inventory and finance, the ERP packages are the better fit."
      ),
      sec(
        "Designing around the work your team does daily",
        "We start by shadowing or interviewing the people who use the tools every day. Their pain points, such as duplicate data entry, missed follow-ups and unclear ownership, define the first modules to build.",
        "A panel that matches real work is adopted quickly. A panel designed from a manager's wish list often sits unused, so user input is built into the process."
      ),
      sec(
        "Approval flows and accountability",
        "Approval flow support routes requests to the right person, records the decision and keeps a history. Typical examples include discount approvals, vendor onboarding, leave requests and refund authorisations.",
        "Clear audit trails reduce disputes and make it easier to answer who approved what, and when. This is valuable for finance, compliance and customer-facing teams alike."
      ),
      sec(
        "Data modules, search and analytics",
        "Data management modules give structured screens for records such as customers, partners, products or tickets, with search, filters and bulk actions. Imports and exports help during the move from spreadsheets.",
        "The basic analytics dashboard summarises volumes, pending work and conversion indicators. It is meant for quick operational visibility rather than deep business intelligence."
      ),
      sec(
        "Where it ends: admin panel versus ERP or Super Admin",
        "Admin Operations Suite is not an ERP. It does not cover multi-department modules such as payroll, procurement and inventory in depth, which belong in ERP Foundation or ERP Growth Suite.",
        "If you need layered administrator hierarchies, team dashboards and an operational control centre, Super Admin Control System at ₹7,50,000 is the next step. Typical delivery for this suite is six to ten weeks."
      ),
    ],
    outcomes: [
      "A custom admin panel with role-based permissions",
      "Centralised lead, inquiry and user management",
      "Approval workflows with recorded decisions",
      "A basic analytics dashboard for managers",
      "Less manual work and fewer errors",
      "Approval trails that show who decided what and when",
    ],
  },
  "super-admin": {
    bodySections: [
      sec(
        "Layered control for complex platforms from ₹7,50,000",
        "The Super Admin Control System is built for products and organisations with many roles, teams and levels of authority. It provides one control environment where leadership can govern users, permissions and operations.",
        "Marketplaces, multi-branch businesses, education platforms and SaaS products often need this layer as they scale."
      ),
      sec(
        "Multi-role users and permissions",
        "We design a permission system around your hierarchy, from super administrators to team leads and standard users. Multi-role user management supports onboarding, role changes and deactivation with clear records.",
        "Careful permission design prevents accidental data exposure and supports internal accountability."
      ),
      sec(
        "Team dashboards, reporting and workflows",
        "Team dashboards give each group a relevant view of tasks and metrics. Reporting modules consolidate data across teams, and advanced internal workflows manage approvals and escalations.",
        "The operational control centre brings key signals into one place, helping leadership act early."
      ),
      sec(
        "Timeline and planning",
        "Super Admin systems typically take three to five months, depending on roles, modules and reporting depth. Discovery maps hierarchies and approval boundaries before design begins.",
        "This planning step prevents costly rework and ensures the system reflects how your organisation really operates."
      ),
      sec(
        "Mapping the administrative hierarchy",
        "Before building, we document your hierarchy: head office, regional leads, branch managers, support staff and external partners. For each level we define what they can view, create, approve or delete.",
        "This mapping is the most important step in the project. A permission system built on assumptions leads to either over-exposed data or frustrated staff who cannot do their jobs."
      ),
      sec(
        "The operational control centre",
        "The control centre gives senior teams a live view of activity across the organisation: pending approvals, exceptions, performance by team and system health indicators. Alerts bring attention to items that need action.",
        "A good control centre cuts the time spent chasing updates through calls and messages. It also provides evidence for review meetings, replacing opinion with current data."
      ),
      sec(
        "Reporting modules and team dashboards",
        "Reporting modules compile data from across the system into scheduled and on-demand reports. Team dashboards show each group their own work queue and targets without exposing other teams' information.",
        "We design reports around the questions leadership asks regularly. Those are usually more specific than generic dashboards, and being specific makes reports far more useful."
      ),
      sec(
        "Choosing Super Admin over Admin Operations",
        "Admin Operations Suite at ₹2,00,000 suits one team with a straightforward set of roles. Super Admin at ₹7,50,000 is warranted when you have several levels, multiple teams and the need for strict separation of duties.",
        "The wrong choice carries a cost. A single-team business buying Super Admin pays for complexity it does not need, while a multi-branch business using a simple panel ends up with manual controls and inconsistent access."
      ),
    ],
    outcomes: [
      "A super admin panel with multi-role user management",
      "A flexible, detailed permission system",
      "Team dashboards and reporting modules",
      "Internal workflow management with approvals",
      "A central operational control centre",
      "A documented hierarchy and permission matrix for every administrator level",
    ],
  },
  "erp-foundation": {
    bodySections: [
      sec(
        "Your first ERP layer from ₹8,00,000",
        "ERP Foundation helps businesses move from scattered tools to structured internal systems. It includes up to four modules, selected for the biggest operational impact.",
        "Starting with a focused set increases adoption and avoids the delays that come with attempting everything at once."
      ),
      sec(
        "HR, attendance and document modules",
        "A typical first set includes employee records, attendance and leave, document management and a reporting dashboard. These replace spreadsheets and chat threads with a reliable source of truth.",
        "Admin controls determine who can view or change records, with logs that support accountability."
      ),
      sec(
        "Reporting and visibility",
        "A basic reporting dashboard gives managers real-time views of headcount, attendance, document status and operational activity. This reduces month-end reporting effort.",
        "Because data lives in one system, questions that once took hours to answer can be resolved in minutes."
      ),
      sec(
        "Rollout and expansion",
        "ERP Foundation typically takes three to five months, including data migration and training. Teams get role-specific guidance during the first weeks of use.",
        "As adoption grows, the system can expand into the ERP Growth Suite with inventory, finance and approvals."
      ),
      sec(
        "Choosing your four modules",
        "Four modules are enough to change how a business runs if they are chosen well. Common combinations are employee records, attendance and leave, document management and a reporting dashboard, but a distribution or service business may prefer different priorities.",
        "We rank candidate modules by pain and by dependency. Starting with the area that wastes the most time, and which other modules will rely on, gives the quickest return and a firm base for expansion."
      ),
      sec(
        "Data migration and clean-up",
        "Moving employee lists, attendance history and documents from spreadsheets into a system exposes inconsistencies: duplicate names, missing IDs and old formats. We help clean and map data before import so that the new system starts with trustworthy records.",
        "Migration is a shared task. Your team knows which records are right, and we handle the technical mapping, test imports and validation checks before go-live."
      ),
      sec(
        "Training and change management",
        "ERP projects fail more often from low adoption than from technical faults. We offer role-specific training for administrators, managers and staff, with short guides that match your screens and terms.",
        "A sensible rollout includes a pilot group, a firm cutover date and a short period when questions are answered quickly. ERP Foundation usually takes three to five months including migration and training."
      ),
      sec(
        "Foundation versus Growth: how to decide",
        "If you need to coordinate finance, inventory, payroll and approvals across many teams, ERP Growth Suite at ₹30,00,000 is the better fit. If you want to digitise a limited set of processes with room to expand, Foundation is more appropriate.",
        "Buying too large leads to unused modules and a long project, while buying too small can leave key departments outside the system. We map your processes first and give a plain recommendation."
      ),
    ],
    outcomes: [
      "Up to four connected business modules",
      "HR, employee and attendance management",
      "Document management with controlled access",
      "A reporting dashboard for managers",
      "A foundation that expands as you grow",
      "A prioritised module roadmap that supports later expansion",
    ],
  },
  "erp-growth": {
    bodySections: [
      sec(
        "Department-level control from ₹30,00,000",
        "ERP Growth Suite serves organisations that need deeper process management across departments. With eight to ten modules, it connects people, stock, money and decisions in one platform.",
        "It is our most popular ERP plan for mid-sized companies that have clear processes but fragmented tools."
      ),
      sec(
        "HR, payroll, finance and inventory",
        "Modules commonly cover HR, payroll workflow support, operations, finance support, inventory and approvals. Each is designed to hand data cleanly to the next, so information is entered once.",
        "Where accounting software such as Tally remains in use, we integrate or complement it rather than force a replacement."
      ),
      sec(
        "Role-based workflows and dashboards",
        "Role-based workflows ensure requests reach the right approver, with status visible to everyone involved. Multi-team dashboards and department control panels give managers tools tailored to their function.",
        "Reporting and analytics bring cross-department data together for leadership decisions."
      ),
      sec(
        "Phased implementation",
        "Growth suites are delivered in phases over six to ten months, with live releases of high-priority modules first. Training and migration support accompany each phase.",
        "Final pricing depends on module count, locations and integrations, and is confirmed after process mapping."
      ),
      sec(
        "Process discovery across departments",
        "We begin with discovery workshops for each department, mapping tasks, documents, approvals and handoffs. The output is a process map, module list and integration plan, with clear priorities for the first and later phases.",
        "Departments often describe the same process differently. Reconciling those views before development prevents rework and gives leadership a rare, shared picture of how the business actually runs."
      ),
      sec(
        "How the modules share data",
        "The modules are designed to hand data to each other. A purchase approval may update inventory, trigger a finance entry and appear in the operations dashboard without anyone re-typing it.",
        "This single flow is where the time savings and error reduction come from. It also requires careful design of master data such as items, vendors, employees and cost centres, which we settle early."
      ),
      sec(
        "Phased go-live and parallel running",
        "Growth suites are rolled out in phases over about six to ten months, with high-priority modules released first. For critical processes such as payroll workflow or inventory, we recommend a period of parallel running before the old method is retired.",
        "Training and migration support accompany each phase, so teams adapt gradually rather than facing a sudden switch. This lowers operational risk and builds confidence in the system."
      ),
      sec(
        "Cost drivers and avoiding scope creep",
        "Cost depends on module count, workflow complexity, number of roles, reports and integrations. A change-control process keeps new requests visible, so you can decide whether to add them now or in a later phase.",
        "ERP Growth Suite is the wrong choice for a business with a single location and simple processes, where ERP Foundation is enough. It is also premature for firms that have not documented their processes, which is why discovery comes first."
      ),
    ],
    outcomes: [
      "Eight to ten integrated business modules",
      "Role-based workflows and approvals",
      "Multi-team dashboards and department panels",
      "Reporting and analytics across functions",
      "Reduced duplicate data entry",
      "A shared master-data model so each entry is made only once",
    ],
  },
  "erp-enterprise": {
    bodySections: [
      sec(
        "A digital operating system from ₹1,50,00,000",
        "ERP Enterprise Stack is for large organisations, institutions and multi-branch businesses needing end-to-end digital operations. It combines deep modules, custom workflows and a scalable architecture.",
        "At this level, the project is as much about organisational design as software, and discovery is correspondingly thorough."
      ),
      sec(
        "Modules across the enterprise",
        "Typical scope spans HR, finance, inventory, operations, CRM, procurement, approvals, analytics and SOP or document modules. Custom workflows connect departments so that information moves with the process.",
        "Multi-location and multi-team structures are supported, with branch-level controls and central oversight."
      ),
      sec(
        "Super admin, department admin and integrations",
        "A super admin layer provides enterprise-wide governance, while department admins manage their own teams and data. Integrations connect the ERP to third-party systems such as accounting software, payment tools and communication platforms.",
        "Security, access control and auditability are planned as core requirements."
      ),
      sec(
        "Phased programme delivery",
        "Enterprise programmes are phased, usually over twelve months or more, with live releases along the way. Discovery sets a realistic roadmap, resourcing plan and rollout sequence.",
        "Long-term deployment planning covers hosting, backups, scaling and support, so the system remains dependable."
      ),
      sec(
        "Programme governance and steering",
        "An enterprise ERP is a business transformation as much as a software build. We set up a steering structure with a sponsor, department leads and a joint project team, along with regular reviews of scope, risk, budget and timeline.",
        "Clear decision rights keep the programme moving. Without them, requirements from different departments conflict and the project slows while leaders debate priorities."
      ),
      sec(
        "Multi-location architecture and master data",
        "Operating across branches or campuses introduces questions of data ownership, local rules, shared vendors and consolidated reporting. We design a multi-location structure with central oversight and branch-level controls.",
        "Master data governance is critical at this scale. Decisions about item codes, employee IDs, cost centres and approval limits made early determine how reliable reports will be years later."
      ),
      sec(
        "Integrations, security and deployment",
        "Enterprises usually have existing systems for accounting, payments, biometrics, e-commerce or government portals. We plan integrations through APIs or middleware, testing each with realistic data.",
        "Security architecture covers access control, audit logs, backups, disaster recovery and environment separation. Deployment planning includes hosting, monitoring and scaling so the system remains dependable as usage grows."
      ),
      sec(
        "Phasing, budgets and the cost of starting too big",
        "The ₹1,50,00,000 starting figure reflects a large programme. Final cost depends on modules, locations, integrations, data volumes and timeline, and we typically propose phases so value arrives in stages.",
        "Organisations unsure of their processes or lacking internal ownership should begin with ERP Growth Suite or a focused first phase. A well-run smaller phase teaches more than a poorly governed large launch."
      ),
    ],
    outcomes: [
      "End-to-end ERP architecture across departments",
      "Multi-location and multi-team structure",
      "Super admin plus department admin control",
      "Third-party integrations and custom workflows",
      "A deployment plan built for security and scale",
      "A governance model that keeps sponsors, departments and delivery aligned",
    ],
  },
  "ai-starter": {
    bodySections: [
      sec(
        "Practical AI from ₹1,50,000",
        "AI Starter is for businesses exploring AI without overcommitting. It focuses on two proven uses: a website assistant that supports visitors and a workflow automation that saves staff time.",
        "The goal is a working, measurable result quickly, which then guides further investment."
      ),
      sec(
        "Chatbot grounded in your knowledge",
        "The assistant is connected to your FAQs, service information or knowledge base, so it answers from approved content. Where it is unsure, it offers contact options or hands over to your team.",
        "This builds trust with visitors and protects your brand from incorrect answers."
      ),
      sec(
        "Lead capture and one automation",
        "Lead capture logic collects names, contact details and requirements in a structured way, and routes them to your team. One workflow automation, such as notification routing, follow-up reminders or data entry, is included.",
        "Choosing the right workflow matters, and we help select one with clear, visible return."
      ),
      sec(
        "Delivery and review",
        "AI Starter usually goes live in three to five weeks, depending on readiness of your content. After launch we review conversations and improve responses.",
        "If results are strong, you can extend to AI Business Automation with deeper integrations."
      ),
      sec(
        "Picking the right first use case",
        "The best first AI project is narrow and measurable. Examples include answering product and pricing questions, qualifying enquiries before they reach sales, or booking callbacks outside office hours.",
        "We review your current enquiries, support messages and manual tasks to select the use case with the clearest return. Trying to automate everything at once usually produces a weak result in every area."
      ),
      sec(
        "How the assistant stays accurate",
        "The assistant is grounded in your content: FAQs, website pages and documents that you approve. We set boundaries on what it should answer, and it is instructed to say when it does not know rather than invent information.",
        "Handover rules route complex or sensitive queries to a person, with the conversation attached. This protects customer trust and keeps staff involved where judgment is needed."
      ),
      sec(
        "The one included workflow automation",
        "The package includes one workflow automation, such as sending qualified leads to a CRM or sheet, notifying a team on WhatsApp or email, or creating a support ticket. It is chosen to remove a repetitive manual step.",
        "More automations belong in AI Business Automation at ₹7,50,000. Keeping the starter to one workflow makes the result easy to measure and the project fast to deliver."
      ),
      sec(
        "Review, improvement and expectations",
        "After launch we review real conversations and improve responses, because the first version always reveals questions you did not expect. This tuning is part of what makes the assistant useful over time.",
        "AI Starter will not replace your support team, and we do not promise that. It reduces repetitive load and captures leads more consistently, typically live in three to five weeks."
      ),
    ],
    outcomes: [
      "A website chatbot answering from your own content",
      "Lead capture delivered to your team",
      "One workflow automation saving staff time",
      "Conversation review to improve accuracy",
      "A review of real conversations after launch to improve answers",
    ],
  },
  "ai-business": {
    bodySections: [
      sec(
        "AI across operations from ₹7,50,000",
        "AI Business Automation is for businesses ready to use AI beyond a simple FAQ bot. It spans customer service, lead handling and repetitive internal work, connected to your existing systems.",
        "This is our most popular AI plan for teams that already see clear automation opportunities."
      ),
      sec(
        "Integrated assistants and lead qualification",
        "Assistants connect to your CRM, CMS or admin tools, so conversations create or update records automatically. AI lead qualification scores and routes enquiries based on your criteria.",
        "Sales teams then focus on prospects most likely to convert, instead of sorting through every enquiry."
      ),
      sec(
        "Process automation and knowledge flows",
        "Process automation covers tasks such as document handling, notifications, data entry, status updates and reporting. Multi-use prompt and knowledge flows allow one knowledge base to power several use cases.",
        "Dashboard integration brings automation results into views managers already use."
      ),
      sec(
        "Timeline and governance",
        "Business automation suites typically take two to four months, with a pilot before wider rollout. Logging and review processes keep outputs accurate and accountable.",
        "WhatsApp or other messaging channels can be scoped based on provider requirements."
      ),
      sec(
        "Finding the processes worth automating",
        "We run a short process review to list repetitive tasks, their volume, time spent and error rates. This exercise usually reveals that a handful of tasks account for most of the manual effort.",
        "Automation candidates are ranked by value and risk. Tasks with clear rules and low risk go first, while those needing nuanced judgment are designed with human review."
      ),
      sec(
        "CRM, CMS and admin integration",
        "The value of AI grows when it can read and write in your systems. Integrations let the assistant look up customer details, update lead status, create tasks and log conversations without manual copying.",
        "Each integration depends on the other system's API and permissions, so we confirm feasibility early. Where an API is limited, we propose workable alternatives rather than promise something fragile."
      ),
      sec(
        "Lead qualification that sales will trust",
        "AI lead qualification scores or classifies enquiries using criteria you define, such as budget, timeline, location or product interest. Sales then focuses on the stronger leads first.",
        "We calibrate with your historic leads and review outcomes after launch. If the scoring rules are not trusted by salespeople, they will ignore them, so transparency about how leads are ranked is part of the design."
      ),
      sec(
        "Measurement, governance and the wrong-fit risk",
        "We agree success measures at the start, such as response time, hours saved, qualified lead rate or ticket deflection. A dashboard integration shows these figures to your managers.",
        "AI Business Automation is excessive for a business with a few enquiries a day, where AI Starter is sufficient. It is also premature if your underlying process is unclear, because automation of a muddled process only makes the muddle faster."
      ),
    ],
    outcomes: [
      "AI assistants integrated with CRM, CMS or admin tools",
      "Automatic lead qualification and routing",
      "Automated repetitive internal processes",
      "Dashboard visibility into automation results",
      "Less manual effort across teams",
      "Agreed success measures tracked on a management dashboard",
    ],
  },
  "ai-enterprise": {
    bodySections: [
      sec(
        "Enterprise AI systems from ₹35,00,000",
        "AI Enterprise Systems is for organisations embedding AI deeply into operations and customer experience. It covers custom copilots, multi-department automation and retrieval systems built on your private knowledge.",
        "Architecture and governance are planned first, because enterprise AI must be secure, auditable and reliable."
      ),
      sec(
        "Copilots and knowledge retrieval",
        "Custom business copilots help employees search policies, draft responses, summarise documents and complete routine tasks. Knowledge retrieval systems connect to approved internal sources with strict access controls.",
        "Employees spend less time searching and more time on decisions."
      ),
      sec(
        "Multi-department automation",
        "We design automation across departments such as support, sales, HR and operations. AI process optimisation identifies bottlenecks and automates steps with measurable benefit.",
        "Integrations connect AI layers to your existing platforms without disrupting core systems."
      ),
      sec(
        "Security, deployment and rollout",
        "Data boundaries, access control and logging are defined before connecting sensitive sources. Advanced deployment setups can address privacy, latency and cost requirements.",
        "Rollout begins with a pilot department, then expands in phases over several months."
      ),
      sec(
        "Use-case portfolio and prioritisation",
        "Enterprises usually have dozens of AI ideas. We help build a portfolio, scoring each by value, feasibility, data readiness and risk, so that investment goes to the few that matter most.",
        "This prevents scattered pilots that never reach production. A smaller number of well-chosen systems, properly integrated, usually returns more than many demonstrations."
      ),
      sec(
        "Knowledge retrieval and data governance",
        "Knowledge retrieval systems let staff query policies, manuals, contracts and past cases in natural language, with answers linked to source documents. Quality depends on how content is prepared, tagged and kept current.",
        "Data governance defines who can access which sources, how permissions carry into the AI layer and how updates are managed. Sensitive sources are connected only after access controls are designed and approved."
      ),
      sec(
        "Copilots, automation and human oversight",
        "Custom copilots support specific roles such as sales, support, legal operations or finance by drafting, summarising and retrieving information. Multi-department automation links these tools to existing systems.",
        "Human oversight is designed in, with approval steps for high-impact actions and logs of what the system did. This is essential for trust, audit and continuous improvement."
      ),
      sec(
        "Deployment, evaluation and realistic expectations",
        "Advanced deployment may include private cloud hosting, monitoring, usage controls and fallback behaviour. We set up evaluation methods, such as test question sets and quality reviews, to track accuracy over time.",
        "A ₹35,00,000 starting price covers substantial architecture and integration work, with final cost set after discovery. If your needs are narrower, AI Business Automation at ₹7,50,000 may be the better first step."
      ),
    ],
    outcomes: [
      "Custom copilots for internal teams",
      "Knowledge retrieval over approved company data",
      "Multi-department automation",
      "Secure, scalable AI deployment",
      "Measured productivity gains from a pilot",
      "An evaluation framework to monitor accuracy and quality over time",
    ],
  },
  "fintech-mvp": {
    bodySections: [
      sec(
        "Launch a finance product from ₹6,00,000",
        "FinTech MVP helps startups and businesses validate a financial product with core digital functionality. It includes onboarding, a dashboard, transaction views, an admin panel and payment gateway integration.",
        "The focus is a trustworthy first release rather than a feature-heavy one."
      ),
      sec(
        "Onboarding and dashboards users can trust",
        "Onboarding flows collect required information clearly and lay the foundation for later KYC-ready journeys. Dashboards and account views present balances, statuses and history in plain language.",
        "Clarity is essential in finance, where confusion quickly turns into support load or lost trust."
      ),
      sec(
        "Payments and admin visibility",
        "Payment gateway integration handles transactions with clear status handling. The admin panel lets your operations team monitor activity, manage users and investigate issues.",
        "A secure architecture foundation covers authentication, encryption, access control and logging."
      ),
      sec(
        "Timeline and compliance boundaries",
        "FinTech MVPs typically take three to four months. Licensing and compliance advice remain with your legal partners, and we implement the technical controls they specify.",
        "As you grow, the platform can extend into the Growth tier with wallets, subscriptions and deeper KYC support."
      ),
      sec(
        "Defining the single workflow to validate",
        "A FinTech MVP should prove one workflow end to end, for example onboarding a user, linking an account and completing a transaction or application. Adding more features early multiplies both cost and compliance questions.",
        "We help narrow scope to the minimum a pilot group needs. Features that sound attractive but are not needed to test demand, such as complex rewards or multi-currency support, are scheduled for later."
      ),
      sec(
        "Security foundations from day one",
        "Financial products carry higher expectations on data protection. The architecture foundation covers authentication, encrypted communication, access control, logging and separation of environments.",
        "Building these basics in the MVP is far cheaper than retrofitting them. It also gives investors and partners more confidence during diligence."
      ),
      sec(
        "Payment gateway integration and admin oversight",
        "Payment gateway integration allows real transactions through a provider you choose, subject to that provider's onboarding and approval. The admin panel lets your team monitor users, review transactions and handle exceptions.",
        "Gateway approval timelines and fees are outside our control and should be started early. We advise on provider options, but commercial arrangements are between you and the provider."
      ),
      sec(
        "Compliance boundaries and the move to Growth",
        "We build software and implement technical controls, while licensing and regulatory advice stay with your legal and compliance partners. The MVP is a technical foundation, not a statement that your product is compliant.",
        "When the pilot works, FinTech Growth Platform at ₹20,00,000 adds wallets, subscriptions, deeper reporting and KYC-ready journeys. Planning that upgrade from the start avoids major rework."
      ),
    ],
    outcomes: [
      "A secure onboarding flow and user dashboard",
      "Account and transaction views",
      "Payment gateway integration",
      "An admin panel for operations",
      "A secure foundation for scale",
      "A secure foundation that can extend into the Growth platform",
    ],
  },
  "fintech-growth": {
    bodySections: [
      sec(
        "Production-grade finance workflows from ₹20,00,000",
        "FinTech Growth Platform is for companies moving beyond an MVP into live financial operations. It supports stronger account systems, wallets, subscriptions and richer reporting.",
        "This is our most popular FinTech package for scaling products."
      ),
      sec(
        "Advanced dashboards and account systems",
        "Advanced dashboards give users a clear view of balances, transactions and activity. User account systems support profiles, verification states and permissions.",
        "Transaction controls help operators manage limits, holds, reviews and exceptions."
      ),
      sec(
        "Payments, subscriptions and reporting",
        "Payment and subscription workflows handle recurring billing, plan changes and failed payments gracefully. Reporting modules provide finance and operations teams with reconciliation and performance views.",
        "Admin and super admin backends give leadership control over the platform."
      ),
      sec(
        "KYC-ready journeys and delivery",
        "KYC-ready journey support structures the steps for collecting and reviewing verification information. Compliance decisions remain with your advisors, and we build the technical flows they require.",
        "Growth platforms typically take six to nine months, delivered in phases."
      ),
      sec(
        "From pilot to production operations",
        "Production finance products need more than a polished customer app. They need reconciliation tools, exception handling, support views and clear reporting for finance and compliance teams.",
        "Many teams underestimate this operational side. We design the backend and admin tooling together with the customer experience so that growth does not overwhelm your staff."
      ),
      sec(
        "Wallets, subscriptions and transaction controls",
        "Wallet and subscription workflows involve balances, limits, retries, failures and refunds. Transaction controls define rules such as limits, holds, approvals and flags for review.",
        "These rules must be explicit and testable. We document each flow and test failure paths, because most financial incidents arise from edge cases rather than the happy path."
      ),
      sec(
        "KYC-ready journeys and reporting",
        "KYC-ready journey support structures the collection and review of verification information, with states such as pending, verified or rejected. Provider integrations and compliance decisions are determined with your advisors.",
        "Reporting covers transactions, user activity and operational performance, with exports suited to finance and audit needs. Clear reports save substantial time during reviews and reconciliations."
      ),
      sec(
        "Growth versus Enterprise and the risk of waiting",
        "FinTech Growth Platform fits a single product with moderate scale. FinTech Enterprise Platform at ₹80,00,000 is meant for multi-user architectures, large operations panels and high-scale deployment.",
        "Staying on an MVP too long can create hidden operational risk, while jumping to Enterprise before volume exists wastes budget. We help judge where you actually are."
      ),
    ],
    outcomes: [
      "Advanced dashboards and user account systems",
      "Transaction controls for operators",
      "Payment and subscription workflows",
      "Reporting with admin and super admin backends",
      "KYC-ready journey support",
      "Documented transaction flows with tested failure and refund paths",
    ],
  },
  "fintech-enterprise": {
    bodySections: [
      sec(
        "Enterprise financial platforms from ₹80,00,000",
        "FinTech Enterprise Platform is for established financial products needing enterprise-grade systems. It combines multi-user architecture, secure operations tooling and high-scale deployment planning.",
        "Engineering rigour, security and reliability take priority at this level."
      ),
      sec(
        "Secure operational backend",
        "A secure operational backend supports admin, super admin and operations panels. Workflow and reporting systems give teams oversight of transactions, exceptions and performance.",
        "Advanced data and access control restrict sensitive information to authorised roles."
      ),
      sec(
        "Payment ecosystem and existing cores",
        "We integrate with payment ecosystems and, where required, with existing banking or finance cores via APIs. Integration planning covers failure handling, reconciliation and monitoring.",
        "This allows new digital experiences to coexist with established systems."
      ),
      sec(
        "Scale planning and phased delivery",
        "High-scale deployment planning addresses load, redundancy, backups and release management. Enterprise programmes are phased, with security and integration reviews at each stage.",
        "Compliance and licensing remain with your partners, and we implement the controls they define."
      ),
      sec(
        "Architecture review and risk assessment",
        "We begin with a review of your product, regulatory context, current systems and risk areas. The output is an architecture proposal covering data flows, integrations, availability targets and security controls.",
        "Your risk and compliance teams review these decisions before build begins. Surfacing concerns at this stage is much cheaper than discovering them during a pre-launch audit."
      ),
      sec(
        "Operations panels, segregation of duties and audit",
        "Financial operations require clear separation of duties: those who initiate actions should not be the same people who approve them. Operations, admin and super admin panels are designed around these rules.",
        "Audit logs record sensitive actions with timestamps and user identities. They support internal reviews, external audits and incident investigation."
      ),
      sec(
        "Payment ecosystem and core system integration",
        "Enterprise financial products often connect to payment gateways, banking partners, credit bureaus, KYC providers and legacy core systems. Each integration has its own security, testing and approval process.",
        "We plan integration sequencing and environments carefully, using sandboxes and reconciliation checks. Delays from partner onboarding are common, so the plan includes buffer for them."
      ),
      sec(
        "Scale, resilience and phased rollout",
        "High-scale planning covers load expectations, database strategy, monitoring, backup and recovery. Release processes include staged rollout and rollback plans.",
        "At ₹80,00,000 and above, a phased approach is typically wiser than a single large launch. If your product is earlier in its life, FinTech Growth Platform at ₹20,00,000 is usually the more suitable investment."
      ),
    ],
    outcomes: [
      "Multi-user FinTech architecture",
      "Admin, super admin and operations panels",
      "Workflow, reporting and reconciliation systems",
      "Payment ecosystem and core integrations",
      "High-scale deployment planning",
      "Segregation of duties and audit logging designed into every panel",
    ],
  },
  "growth-essentials": {
    bodySections: [
      sec(
        "Consistent presence from ₹30,000 per month",
        "Growth Essentials is for businesses that need regular, professional social and content output without hiring a full team. It focuses on consistency, which is often the difference between a brand people remember and one they forget.",
        "Media spend is separate; this plan covers creative and strategy support."
      ),
      sec(
        "Creatives and content strategy",
        "Each month we produce eight to twelve creatives, planned around your offers, seasons and audience questions. A basic content strategy sets themes and formats so the feed has a clear purpose.",
        "Creatives follow your brand guidelines, keeping visuals consistent across posts."
      ),
      sec(
        "Profile guidance and reporting",
        "Profile optimisation guidance improves how your accounts present your business, including bios, highlights and calls to action. Monthly reporting summarises what was published and how it performed.",
        "You receive a simple view of what worked and what to try next."
      ),
      sec(
        "When to move up",
        "Businesses often start here, then move to Growth Accelerator when they want ads, landing page input and SEO coordination. The upgrade is straightforward because the creative foundation is already in place.",
        "A solid website and brand make every marketing rupee work harder."
      ),
      sec(
        "What a month looks like",
        "Each month begins with a short planning call to agree themes, offers, festivals and priorities. We then produce eight to twelve creatives, such as posts, carousels and story templates, in line with your brand colours and tone.",
        "You review and approve in batches, which keeps the process light on your time. A predictable monthly rhythm usually works better than irregular bursts of posting."
      ),
      sec(
        "Content strategy at a basic level",
        "Basic content strategy means a simple plan: what you should post about, how often and in what formats, based on your audience and services. It covers a mix of educational posts, proof such as reviews and results, and offers.",
        "It is not a full research-led strategy with competitor audits and audience studies, which belongs in Growth Accelerator or Growth Engine. For many smaller businesses, a clear and consistent plan is already a major improvement."
      ),
      sec(
        "Profile optimisation and what we do not handle",
        "Profile optimisation guidance covers bios, highlights, links, categories and consistency of name and contact details across platforms. We advise, and your team applies changes unless we agree otherwise.",
        "Posting on your behalf, community management, influencer outreach, video production and paid media management are not part of this plan. Ad spend is separate and is paid directly to the platforms."
      ),
      sec(
        "Setting realistic expectations and when to upgrade",
        "Creative consistency builds recognition over time, but it does not guarantee leads on its own. We discuss realistic goals, such as steadier enquiries or better engagement, rather than promising numbers.",
        "If you want ad creatives, landing page input and SEO coordination, Growth Accelerator at ₹75,000 per month is the next step. Monthly reports help you decide when you have reached that point."
      ),
    ],
    outcomes: [
      "8–12 on-brand creatives each month",
      "A basic content strategy and themes",
      "Profile optimisation guidance",
      "Monthly reports with next-step suggestions",
      "A predictable monthly creative rhythm that your team can plan around",
    ],
  },
  "growth-accelerator": {
    bodySections: [
      sec(
        "Active growth support from ₹75,000 per month",
        "Growth Accelerator is for brands running campaigns and wanting stronger content, creatives and conversion. It is our most popular marketing plan, combining production with strategic oversight.",
        "It suits businesses that already have a decent website and want steadier, better-qualified enquiries."
      ),
      sec(
        "Content strategy and ad creatives",
        "Content strategy aligns topics with buyer questions and search demand. Ad creatives and performance-focused creatives are designed to earn attention and clicks, then tested and refined.",
        "We keep messaging consistent between creative, landing page and follow-up."
      ),
      sec(
        "Landing pages and SEO coordination",
        "Landing page recommendations highlight changes that improve conversion, from headlines and proof to form design. SEO and campaign coordination keeps paid and organic efforts aligned.",
        "Monthly optimisation reviews help double down on what produces enquiries."
      ),
      sec(
        "Scope clarity and reporting",
        "We confirm the exact scope of campaign management per engagement, so responsibilities are clear. Media spend is paid separately to platforms.",
        "Reports connect activity to enquiries and conversions where tracking allows."
      ),
      sec(
        "Strategy tied to a commercial goal",
        "We start by agreeing what growth means for you: more enquiries, more demo requests, better lead quality or higher repeat orders. Content, creatives and landing recommendations are then planned backwards from that goal.",
        "A clear target keeps the monthly work focused. Without it, marketing drifts into producing content for its own sake."
      ),
      sec(
        "Ad creatives and landing page recommendations",
        "Performance creatives are produced in variants so that you can test messages, formats and offers. We learn from the results each month and refine the next batch.",
        "Landing page recommendations point out friction such as unclear headlines, weak proof or long forms. Implementing page changes may require website work, which can be scoped separately or handled through a website plan."
      ),
      sec(
        "SEO and campaign coordination",
        "SEO coordination aligns content topics, page structure and technical fixes with your search goals. Campaign coordination ensures that ads, emails and social content support the same offer at the same time.",
        "We coordinate and advise, and execution of full-scale link building or large content production would be scoped separately. SEO results take months and depend on competition, so we avoid short-term ranking promises."
      ),
      sec(
        "Reporting rhythm and choosing between tiers",
        "Monthly reporting and optimisation reviews show what worked, what did not and what we will change. You see decisions and reasons, not just charts.",
        "Growth Essentials at ₹30,000 suits creative consistency alone, while Growth Engine at ₹2,50,000 per month adds full funnel support and priority execution. Choosing too small leaves campaigns under-supported, and choosing too large can outpace your sales capacity to follow up leads."
      ),
    ],
    outcomes: [
      "A content strategy tied to buyer intent",
      "Ad and performance creatives each month",
      "Landing page recommendations to lift conversion",
      "SEO and campaign coordination",
      "Monthly optimisation and reporting",
      "Monthly test-and-learn cycles that improve creatives and landing pages",
    ],
  },
  "growth-engine": {
    bodySections: [
      sec(
        "Full-funnel growth from ₹2,50,000 per month",
        "Growth Engine is for businesses investing seriously in multi-channel acquisition. It combines strategy, funnel support, creative production and priority execution under a single retainer.",
        "It suits companies with meaningful marketing budgets that need dedicated attention."
      ),
      sec(
        "Strategy, funnels and campaign ecosystems",
        "Growth strategy defines target segments, offers, channels and measurement. Funnel support maps each stage from awareness to enquiry and follow-up.",
        "A campaign creative ecosystem keeps visuals and messaging coherent across channels."
      ),
      sec(
        "Conversion and performance review",
        "Landing page and conversion optimisation input improves how traffic turns into leads. Content planning supports search and social visibility, while performance review systems keep decisions evidence-based.",
        "Priority execution means faster turnaround on creative and campaign requests."
      ),
      sec(
        "Working model",
        "We work with your team in weekly or fortnightly rhythms, with monthly performance reviews. Delhi-based, we support clients across India.",
        "Media spend remains separate, and campaign management scope is confirmed per engagement."
      ),
      sec(
        "A funnel view instead of channel silos",
        "Growth Engine looks at the whole path from first impression to repeat purchase. We map awareness, consideration, enquiry, follow-up and retention, and identify where you lose the most people.",
        "Fixing a leak in the middle of the funnel often delivers more than adding traffic at the top. This view stops teams from judging each channel in isolation."
      ),
      sec(
        "Creative ecosystem and testing cadence",
        "A campaign creative ecosystem means coordinated assets across social, search, display and email, built around shared messages and offers. Variants are tested on a regular cadence and learnings are carried across channels.",
        "A regular cadence makes performance review systems meaningful. Weekly or fortnightly check-ins help the team react quickly, with monthly reviews for strategy-level decisions."
      ),
      sec(
        "Priority execution and working rhythm",
        "Priority execution means your requests are scheduled ahead of lower-tier retainers, with shorter turnaround on urgent campaigns such as launches and seasonal offers. You work with a consistent team that knows your business.",
        "Clear working agreements on approvals, response times and reporting prevent friction. Scope is defined in writing so that both sides know what is covered by the retainer."
      ),
      sec(
        "Commercial fit and risks",
        "A ₹2,50,000 monthly retainer makes sense when marketing budgets and revenue potential are large enough to justify it. Delhi-based, we support clients across India and can align to your time zones and review cycles.",
        "If your budget is smaller or your sales process is not yet reliable, Growth Accelerator at ₹75,000 is a better starting point. Scaling spend on a leaky funnel only increases cost per lead."
      ),
    ],
    outcomes: [
      "A documented growth strategy with funnel mapping",
      "A coordinated campaign creative ecosystem",
      "Conversion optimisation input across landing pages",
      "Performance review systems and reporting",
      "Priority execution for fast-moving campaigns",
      "A funnel map showing where prospects drop off and what to fix first",
    ],
  },
  "care-plan": {
    bodySections: [
      sec(
        "Reliable upkeep from ₹25,000 per month",
        "Care Plan is for businesses with a live website or app that need dependable upkeep without a full in-house developer. It handles the routine work that keeps sites healthy.",
        "A quiet, well-maintained site is easy to overlook until it breaks; this plan helps prevent that."
      ),
      sec(
        "Maintenance, fixes and content updates",
        "We apply updates, fix bugs and make minor content changes, such as text edits, image swaps and small layout adjustments. Changes are tested before release.",
        "This keeps your team focused on running the business rather than chasing technical issues."
      ),
      sec(
        "Backup monitoring and basic support",
        "Backup monitoring confirms that recoverable copies exist and can be restored. Basic support gives you a clear point of contact for questions and issues.",
        "Hosting provider fees are usually separate, while we handle the operational side."
      ),
      sec(
        "Starting and upgrading",
        "Onboarding includes a short health check. For continuous speed work and security checks, Performance Care is the next step.",
        "We can also maintain sites we did not build, after a technical audit."
      ),
      sec(
        "What routine maintenance actually involves",
        "Routine maintenance includes applying updates to frameworks and plugins where relevant, checking forms and key pages, reviewing SSL and domain status and watching for errors. These tasks are simple but easy to forget.",
        "Neglected sites accumulate security risks and compatibility problems. Regular small attention is far cheaper than an emergency repair after a site goes down."
      ),
      sec(
        "Minor content updates and bug fixes",
        "Minor content updates include text edits, image swaps, new team members or small page adjustments. Bug fixes cover things that stop working, such as forms, links or layout issues.",
        "New pages, redesigns and new features are not minor updates and are quoted separately. We explain the boundary at the start so requests are handled smoothly."
      ),
      sec(
        "Backups, monitoring and recovery",
        "Backup monitoring confirms that backups run and can be restored. A backup that has never been tested is only a hope, so we verify the process periodically.",
        "If a site is hacked or breaks after a change, recent backups shorten recovery time. Hosting fees are separate, but we support the hosting operations within the plan."
      ),
      sec(
        "Care Plan versus Performance Care",
        "Care Plan at ₹25,000 per month keeps a stable site stable. Performance Care at ₹60,000 per month adds active speed optimisation, security checks and monthly improvements, which suits sites where speed and uptime directly affect revenue.",
        "Choosing Care Plan for a heavily trafficked lead-generation site can leave performance problems unaddressed. Choosing Performance Care for a small brochure site is usually unnecessary spending."
      ),
    ],
    outcomes: [
      "Regular maintenance and tested updates",
      "Minor content changes handled for you",
      "Bug fixes without delay",
      "Backup monitoring and basic support",
      "A clear boundary between included minor updates and new work",
    ],
  },
  "performance-care": {
    bodySections: [
      sec(
        "Speed, security and support from ₹60,000 per month",
        "Performance Care is for sites where speed, security and uptime directly affect leads or revenue. It is our most popular support plan, adding active optimisation to routine maintenance.",
        "Fast sites keep visitors, convert better and tend to perform better in search."
      ),
      sec(
        "Speed optimisation and Core Web Vitals",
        "We audit load times, images, scripts, caching and hosting configuration, and fix the biggest bottlenecks first. Work targets real-user metrics such as Core Web Vitals.",
        "Monthly improvements ensure performance does not slip as content and features grow."
      ),
      sec(
        "Security checks and technical support",
        "Security checks review dependencies, access, permissions and common vulnerabilities. Technical support handles issues as they arise, with clear communication.",
        "Ongoing maintenance keeps everything updated and tested."
      ),
      sec(
        "CMS and admin support",
        "CMS and admin support helps your team use editing tools effectively and resolves problems with content or lead management.",
        "You receive monthly summaries of what changed and what we recommend next."
      ),
      sec(
        "Measuring performance before improving it",
        "We begin with a baseline: page speed, Core Web Vitals, uptime, error logs and key user journeys. Without a baseline, there is no way to know whether the work is helping.",
        "Each month we prioritise the issues with the largest effect, such as heavy images, slow scripts, hosting limits or unoptimised database queries. Progress is tracked against the baseline."
      ),
      sec(
        "Security checks that matter",
        "Security checks review dependencies, user accounts, permissions, exposed endpoints and common vulnerabilities. We look for issues like outdated components and weak access settings, which are frequent causes of compromise.",
        "We cannot guarantee that a site will never be attacked. Regular checks and fast response significantly reduce risk and limit damage when something goes wrong."
      ),
      sec(
        "Monthly improvements and CMS support",
        "Monthly improvements are small changes with clear value, such as better forms, layout fixes, tracking corrections and page speed gains. They keep a site evolving without a full redesign.",
        "CMS and admin support helps your team use the editing tools well and resolves issues with content or lead management. This reduces dependence on one internal person who knows the system."
      ),
      sec(
        "Scope limits and choosing the right plan",
        "Performance Care does not include large new features, redesigns or large content projects. Those are quoted as separate work, although they can be scheduled alongside the retainer.",
        "If you need guaranteed priority response, upgrades and consulting, Dedicated Tech Support at ₹2,00,000 per month is the next level. If your site is stable and low traffic, Care Plan at ₹25,000 is likely enough."
      ),
    ],
    outcomes: [
      "Ongoing maintenance with speed optimisation",
      "Regular security checks",
      "Monthly improvements with clear reports",
      "CMS and admin support for your team",
      "A speed and uptime baseline used to measure monthly progress",
    ],
  },
  "dedicated-support": {
    bodySections: [
      sec(
        "A responsive technical partner from ₹2,00,000 per month",
        "Dedicated Tech Support is for products and platforms where reliability is business-critical. It provides priority response and a team that already understands your system.",
        "Faster resolution reduces the cost of downtime and protects customer trust."
      ),
      sec(
        "Priority support and monitoring",
        "Priority support means urgent issues are triaged first, with a clear escalation path and a dedicated point of contact. Monitoring helps detect problems before users report them.",
        "Issue resolution follows a documented workflow, so communication is predictable."
      ),
      sec(
        "Upgrades and feature enhancement",
        "Ongoing upgrades keep frameworks, dependencies and infrastructure current. Feature enhancement support allows small and medium improvements to ship steadily.",
        "Larger initiatives can be scoped as projects and scheduled around your roadmap."
      ),
      sec(
        "Technical consulting",
        "Technical consulting supports architecture decisions, vendor choices and scaling plans. Having an experienced team involved early often prevents expensive mistakes.",
        "A dedicated maintenance workflow keeps work organised, visible and accountable."
      ),
      sec(
        "Onboarding and knowledge transfer",
        "The retainer starts with an onboarding phase: reviewing architecture, access, deployment process, known issues and documentation. The aim is to become effective quickly and capture knowledge that may be missing.",
        "Systems built by others are welcome after review. We document what we find and agree on a plan to stabilise any weak areas first."
      ),
      sec(
        "Priority response and escalation",
        "Priority support means urgent issues are triaged first, with an agreed escalation path and a dedicated point of contact. Response targets are written into the agreement so expectations are clear.",
        "Monitoring helps detect problems before users report them. Faster detection and resolution reduce the cost of incidents."
      ),
      sec(
        "Upgrades, enhancements and consulting",
        "Ongoing upgrades keep frameworks, libraries, infrastructure and security patches current. Feature enhancement support lets small and medium improvements ship steadily without a new project each time.",
        "Technical consulting supports architecture decisions, vendor choices and scaling plans. Involving experienced engineers early frequently prevents expensive mistakes."
      ),
      sec(
        "Fit, limits and alternatives",
        "Dedicated Tech Support is not a substitute for a full product development team. Large new modules or rewrites are scoped as projects, though they can run alongside the retainer.",
        "If you only need maintenance and moderate optimisation, Performance Care at ₹60,000 per month is more economical. Paying for dedicated support makes sense when the cost of delay is high."
      ),
    ],
    outcomes: [
      "Priority response with a clear escalation path",
      "Monitoring and structured issue resolution",
      "Ongoing upgrades and feature enhancements",
      "Technical consulting for planning and scale",
      "A dedicated maintenance workflow",
      "Written response targets and an escalation path for urgent incidents",
    ],
  },
};

type CategoryCopy = {
  noun: string;
  factors: string;
  delivery: string;
  discovery: string;
  why: string;
  afterwards: string;
};

const categoryCopy: Record<string, CategoryCopy> = {
  websites: {
    noun: "website",
    factors:
      "Website pricing moves with page count, the depth of custom design, CMS and admin requirements, integrations such as CRM or payment tools, the amount of content we need to write or migrate, and how many revision rounds your team expects.",
    delivery:
      "Every website follows five steps: discovery of goals and audience, mobile-first design, performance-focused development, testing and launch with analytics and SEO basics, and a structured handover with training.",
    discovery:
      "Before design starts we agree page scope, key conversion actions, content ownership and approval contacts. Clear decisions at this stage are the single biggest factor in keeping the timeline short.",
    why:
      "Rise With Tech is a Delhi-based team building websites for businesses across India. We design for how Indian customers actually browse — on phones, over variable networks, and often through WhatsApp — and we are open about scope and cost from the first conversation.",
    afterwards:
      "After launch you can continue with a monthly care plan from ₹25,000, add SEO and content support under digital marketing, or extend the site with a CMS or admin panel as your needs grow.",
  },
  branding: {
    noun: "brand identity",
    factors:
      "Branding cost depends on the number of identity assets, the amount of research and positioning work, the size of the logo suite, how many templates and decks you need, and whether website or product UI direction is included.",
    delivery:
      "Our branding process runs through positioning, identity exploration, system building and handover. You review work at defined checkpoints, so direction is confirmed before we invest time in detail.",
    discovery:
      "We begin with a short discovery covering your audience, competitors, tone and the places the brand will appear, from social profiles to proposals and signage. This keeps the identity practical and prevents wasted rounds.",
    why:
      "As a Delhi-based studio with pan-India clients, we design identities that sit comfortably in Indian markets while looking credible against national and global competitors. Because we also build websites and apps, your brand is designed to work in real digital layouts.",
    afterwards:
      "Once the identity is ready, it can flow directly into a new website, a marketing programme or an app, and our team can continue to produce campaign and social assets in the same system.",
  },
  mobile: {
    noun: "mobile app",
    factors:
      "App pricing depends on the number of screens, the number of platforms, backend and admin complexity, third-party integrations such as payments and maps, notification logic, and compliance or security needs.",
    delivery:
      "Delivery runs through product brief, UI and UX prototyping, development with API integration, device testing and beta feedback, and finally store submission with post-launch monitoring.",
    discovery:
      "In discovery we define your users, the one problem the app must solve, the essential screens and the platforms that matter. We also decide what is intentionally left for later releases to protect budget and timeline.",
    why:
      "Rise With Tech builds Android, iOS and Flutter apps from Delhi for clients across India. Our teams handle design, app development, backend and admin together, so you have one accountable partner rather than three vendors.",
    afterwards:
      "After release we can provide maintenance, OS-update compatibility, analytics reviews and new feature development, so your app improves based on real user behaviour.",
  },
  software: {
    noun: "custom software",
    factors:
      "Software pricing depends on the number of modules, user roles and permissions, workflow complexity, integrations, reporting depth, data migration needs and expected scale.",
    delivery:
      "We work through scoping, prototyping, engineering in short demonstrable cycles, testing and deployment, and then ongoing improvement. You see working software early, not only at the end.",
    discovery:
      "Discovery maps your processes, users, data and integrations, then sets a phased scope. We also identify what existing tools can stay, so you are not paying to rebuild what already works.",
    why:
      "We are a Delhi-based engineering and design team delivering custom software across India. A single team owns architecture, UX and development, which reduces handover gaps and keeps your system coherent as it grows.",
    afterwards:
      "After go-live we offer monitoring, bug fixes and enhancements through care plans, and we document the system so your own team can eventually take over any part of it.",
  },
  cms: {
    noun: "CMS and admin",
    factors:
      "CMS and admin pricing depends on the number of content types and modules, user roles, workflow and approval logic, reporting needs, integrations, and whether the panel is added to an existing site or built alongside a new one.",
    delivery:
      "We define roles and permissions first, scope modules, design the panel around daily tasks, build and test it with realistic data, and then train your team to run it confidently.",
    discovery:
      "In discovery we list the tasks your team performs each day, who performs them and what they should be allowed to change. The panel is then designed around those tasks rather than around database tables.",
    why:
      "Rise With Tech is a Delhi-based team that builds both frontends and backends, so panels fit your website or app naturally. We serve clients across India and design admin tools for clarity, safety and speed.",
    afterwards:
      "After handover we can support your panel through maintenance plans, add new modules as processes change, and connect it to automation or AI tools when you are ready.",
  },
  erp: {
    noun: "ERP",
    factors:
      "ERP pricing depends on the number of modules, departments and locations, workflow and approval complexity, integrations with accounting or other tools, data migration effort, reporting depth and training requirements.",
    delivery:
      "We map processes, plan modules in priority order, build and integrate in phases, migrate and validate data, train each role, and go live in stages with close support.",
    discovery:
      "Discovery includes workshops with department heads to document current processes, approvals and pain points. The output is a module plan, phased roadmap and cost per phase, so decisions are made with clear information.",
    why:
      "Our Delhi-based team builds custom ERP systems for Indian businesses with real branch, approval and compliance realities. We keep modules practical, favour phased adoption and make sure your people are trained to use what we build.",
    afterwards:
      "After rollout we provide support, enhancements and additional modules, so the system can keep pace with new branches, teams and reporting needs.",
  },
  ai: {
    noun: "AI and automation",
    factors:
      "AI pricing depends on the number of use cases, quality and volume of knowledge sources, integrations with CRM, CMS or messaging channels, the number of automations, security requirements and the level of human review needed.",
    delivery:
      "We select high-return use cases, prepare and structure your knowledge, build and integrate the assistant or automation, run a controlled pilot, and then refine using real conversations and metrics.",
    discovery:
      "In discovery we review your current enquiries, support questions and manual tasks to identify where AI will save the most time. We also define handover rules, so the system knows when a person should step in.",
    why:
      "Rise With Tech is a Delhi-based team delivering practical AI for businesses across India. We focus on measurable results such as fewer missed enquiries and less manual work, and we build safeguards so answers stay accurate and on-brand.",
    afterwards:
      "After launch we review transcripts, update knowledge and tune workflows monthly, and can extend automation into further departments once the first results are proven.",
  },
  fintech: {
    noun: "FinTech",
    factors:
      "FinTech pricing depends on the number of user types, onboarding and verification flows, payment and subscription logic, reporting and reconciliation needs, integrations, security requirements and expected transaction volumes.",
    delivery:
      "We start with compliance-aware UX mapping, build the core product and admin tooling, integrate payment and operational systems, review security and failure scenarios, and then launch in stages with monitoring.",
    discovery:
      "In discovery we map the money flows, user journeys and control points in your product, and note where your legal and compliance partners need to define rules. We then translate those into technical requirements.",
    why:
      "Rise With Tech is a Delhi-based engineering team building financial products for Indian startups and operators. We prioritise security, clarity and release discipline, and we leave licensing and regulatory advice to your qualified partners.",
    afterwards:
      "After launch we support monitoring, upgrades, new payment methods and reporting improvements, so the platform remains reliable as transaction volume grows.",
  },
  marketing: {
    noun: "digital marketing",
    factors:
      "Marketing retainers depend on the number of creatives and content pieces per month, the channels involved, the level of strategy and reporting, landing page and funnel support, and how quickly your team needs priority execution.",
    delivery:
      "Each engagement starts with an audit, then a plan for content, creatives and landing priorities, followed by monthly execution with tracking and a review that feeds the next month's plan.",
    discovery:
      "Onboarding covers your offers, audience, competitors, existing channels and analytics setup. We agree what success looks like, such as enquiries, calls or bookings, and how it will be measured.",
    why:
      "We are a Delhi-based team supporting brands across India. Because we also build websites and brands, we can fix conversion problems in the funnel instead of only sending more traffic to a weak page.",
    afterwards:
      "As results grow you can move to a higher tier, add landing page builds, or combine marketing with a website upgrade or AI-led lead handling.",
  },
  support: {
    noun: "support and maintenance",
    factors:
      "Support pricing depends on the size and complexity of your site or product, the hours of coverage and response time expected, the amount of optimisation and security work, and the stack we need to maintain.",
    delivery:
      "We audit your current health, stabilise urgent risks, set up monitoring and backups, run scheduled maintenance and improvements, and report clearly on what changed each month.",
    discovery:
      "Onboarding starts with a technical review of hosting, code, dependencies, backups and issue backlog. This tells us the real condition of your site and lets us recommend the right plan.",
    why:
      "Rise With Tech is a Delhi-based team maintaining sites and products for clients across India. Because we build as well as maintain, we understand how systems are put together and can fix root causes instead of patching symptoms.",
    afterwards:
      "You can move between plans as your needs change, and we can combine support with marketing, feature development or a larger platform upgrade when the time comes.",
  },
};

type CategoryLike = {
  id: string;
  title: string;
  plans: {
    id: string;
    name: string;
    price: string;
    period?: string;
    description: string;
  }[];
};

export function buildSharedPlanSections(
  category: CategoryLike,
  planId: string
): PlanBodySection[] {
  const copy = categoryCopy[category.id];
  const plan = category.plans.find((p) => p.id === planId);
  if (!copy || !plan) return [];
  const fmt = (p: { price: string; period?: string }) =>
    `${p.price}${p.period ? ` ${p.period}` : ""}`;
  const siblings = category.plans.filter((p) => p.id !== planId);
  const comparison = siblings
    .map((s) => `${s.name} starts at ${fmt(s)} — ${s.description.charAt(0).toLowerCase()}${s.description.slice(1)}`)
    .join(" ");

  return [
    sec(
      `How ${plan.name} compares with other ${category.title} plans`,
      `${plan.name} starts at ${fmt(plan)}. ${comparison}`,
      `Choosing between tiers is mostly about how much scope you need today and how much room you want to grow. If you are unsure, tell us your goals and budget and we will recommend the tier that fits, even if that is not the largest one.`
    ),
    sec(
      `What affects the final price of ${plan.name}`,
      copy.factors,
      `The ${fmt(plan)} figure is a starting package for standard scope. After discovery we share a written proposal with deliverables, timeline and commercials, so there are no surprises later.`
    ),
    sec(
      `How we deliver your ${copy.noun} project`,
      copy.delivery,
      copy.discovery
    ),
    sec(
      "Why work with Rise With Tech",
      copy.why,
      copy.afterwards
    ),
  ];
}

const readinessCopy: Record<string, [string, string]> = {
  websites: [
    "To move quickly, prepare your logo, brand colours, a list of services, a few customer testimonials, contact details and any photos you want to use. If content is not ready, we can guide structure and help draft key page copy.",
    "The most common delays are slow feedback and content arriving in pieces. Nominating a single decision-maker and agreeing review dates upfront usually saves one to two weeks.",
  ],
  branding: [
    "Useful inputs include your business name, a short description of what you do, examples of brands you admire or dislike, your target customers and a list of places the identity will appear.",
    "The most common problem in branding is too many opinions late in the process. We recommend a small approval group and agreed checkpoints, so the identity is strong rather than a compromise.",
  ],
  mobile: [
    "Helpful inputs include a short product brief, reference apps you like, a list of must-have features, any existing brand assets and details of systems the app must connect to.",
    "The most common mistake is trying to launch with every feature. Prioritise the journey that delivers value first, ship it, and let real usage guide what you build next.",
  ],
  software: [
    "Helpful inputs include samples of your current spreadsheets or forms, a description of each role that will use the system, key reports you need and details of tools to integrate.",
    "The most common mistake is automating a broken process. We often suggest small process improvements during discovery, so the software reinforces good practice rather than hardening bad habits.",
  ],
  cms: [
    "Helpful inputs include a list of content types you update, the people who will use the panel, current enquiry handling steps, and access details of any existing site or database.",
    "The most common mistake is giving everyone full access. Defining roles early keeps data safe and makes the panel simpler for each person, because they see only what they need.",
  ],
  erp: [
    "Helpful inputs include organisation charts, current spreadsheets, sample reports, approval rules, branch details and a list of tools already in use, such as accounting or biometric systems.",
    "The most common cause of ERP failure is low adoption. We plan training, champions in each department and phased go-live, so people trust the system and stop using side spreadsheets.",
  ],
  ai: [
    "Helpful inputs include your FAQs, brochures, policies, a sample of recent customer questions and a description of tasks your team repeats most often.",
    "The most common mistake is expecting AI to know your business without good source material. Clean, current content makes the single biggest difference to answer quality and customer trust.",
  ],
  fintech: [
    "Helpful inputs include your product flow diagrams, target user segments, the payment partners you plan to use, and any requirements from your legal or compliance advisors.",
    "The most common mistake is underestimating operations. A good financial product needs reconciliation, support tools and monitoring from day one, not only a polished customer interface.",
  ],
  marketing: [
    "Helpful inputs include access to analytics and social profiles, your service and pricing details, recent campaign results, customer testimonials and a clear view of your best-converting offers.",
    "The most common mistake is expecting instant results from a weak funnel. We review your website and tracking first, so marketing effort is invested where it can convert.",
  ],
  support: [
    "Helpful inputs include hosting and domain access, a list of known issues, the technology your site uses, recent change history and the people who should be contacted for approvals.",
    "The most common problem is missing documentation. Part of onboarding is recording how your site is built and deployed, so recovery and handover are never dependent on one person.",
  ],
};

export function buildReadinessSection(
  categoryId: string,
  planName: string
): PlanBodySection[] {
  const copy = readinessCopy[categoryId];
  if (!copy) return [];
  return [sec(`Getting ready to start ${planName}`, copy[0], copy[1])];
}
