export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
};

export type PricingCategory = {
  id: string;
  number: string;
  title: string;
  plans: PricingPlan[];
};

export const plansHero = {
  eyebrow: "Plans & Pricing",
  headline: "Flexible Plans for Every Stage of Growth.",
  description:
    "From websites and branding to ERP systems, AI automation, mobile apps, and enterprise platforms, our plans are designed to match the scale, complexity, and ambition of your business.",
  subdescription:
    "Whether you're launching, improving, or transforming, Rise With Tech offers structured packages across every major digital service we provide.",
};

export const pricingCategories: PricingCategory[] = [
  {
    id: "websites",
    number: "01",
    title: "Website Design & Development",
    plans: [
      {
        id: "starter-website",
        name: "Starter Website",
        price: "₹25,000",
        description:
          "For businesses that need a professional digital presence with a clean and modern structure.",
        features: [
          "Up to 5 pages",
          "Mobile responsive design",
          "Basic UI/UX layout",
          "Contact form integration",
          "Basic SEO setup",
          "Fast-loading frontend",
          "WhatsApp / inquiry integration",
          "1 month support",
        ],
      },
      {
        id: "growth-website",
        name: "Growth Website",
        price: "₹75,000",
        description:
          "For businesses that need a stronger website with better structure, flexibility, and backend control.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "Up to 12 pages",
          "Custom UI design",
          "Mobile-first development",
          "CMS panel",
          "Blog / content management",
          "Lead forms and inquiry system",
          "Speed optimization",
          "On-page SEO structure",
          "Basic admin control panel",
          "2 months support",
        ],
      },
      {
        id: "business-website",
        name: "Business Website Suite",
        price: "₹2,50,000",
        description:
          "For brands that want a high-performance, scalable, and professionally managed website ecosystem.",
        features: [
          "Fully custom design & development",
          "Unlimited core pages",
          "CMS + admin panel + super admin panel",
          "Dynamic content sections",
          "Role-based access",
          "Lead / inquiry dashboard",
          "Analytics integration",
          "Advanced SEO-ready structure",
          "API / CRM integrations",
          "Security optimization",
          "3 months support",
        ],
      },
    ],
  },
  {
    id: "branding",
    number: "02",
    title: "Branding & Identity",
    plans: [
      {
        id: "brand-starter",
        name: "Brand Starter",
        price: "₹35,000",
        description:
          "For businesses building their first professional identity.",
        features: [
          "Logo design",
          "Color palette",
          "Typography direction",
          "3 social media post templates",
          "Basic brand usage guide",
        ],
      },
      {
        id: "brand-growth",
        name: "Brand Growth",
        price: "₹90,000",
        description:
          "For businesses looking for a stronger and more complete brand identity.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "Logo suite",
          "Brand color system",
          "Typography system",
          "Visual direction",
          "Social media design kit",
          "Business profile / pitch deck design",
          "Brand guidelines document",
        ],
      },
      {
        id: "brand-system-pro",
        name: "Brand System Pro",
        price: "₹2,50,000",
        description:
          "For businesses that need a complete visual identity and digital design system.",
        features: [
          "Full identity design",
          "Extended brand guidelines",
          "Website design direction",
          "Social media system",
          "Presentation / business deck kit",
          "UI design language support",
          "Design system starter library",
        ],
      },
    ],
  },
  {
    id: "mobile",
    number: "03",
    title: "Mobile App Development",
    plans: [
      {
        id: "app-mvp",
        name: "App MVP",
        price: "₹2,50,000",
        description:
          "For startups or businesses launching a focused mobile app with core features.",
        features: [
          "Android or iOS app",
          "Basic UI/UX design",
          "Up to 8–10 screens",
          "Login / signup flow",
          "Basic backend integration",
          "Push notifications",
          "App deployment support",
        ],
      },
      {
        id: "app-growth",
        name: "App Growth",
        price: "₹7,50,000",
        description:
          "For businesses building a stronger app with user flows, dashboards, and integrations.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "Cross-platform app",
          "Custom UI/UX",
          "15–25 screens",
          "Admin panel integration",
          "User dashboard",
          "API integrations",
          "Analytics setup",
          "2 months support",
        ],
      },
      {
        id: "app-enterprise",
        name: "App Enterprise",
        price: "₹25,00,000",
        description:
          "For advanced mobile ecosystems with backend systems, multiple modules, and long-term scalability.",
        features: [
          "Full mobile app architecture",
          "Android + iOS deployment",
          "Complex user journeys",
          "CMS / admin / super admin panels",
          "Scalable backend",
          "Role-based systems",
          "Reporting dashboards",
          "Performance optimization",
          "Post-launch support",
        ],
      },
    ],
  },
  {
    id: "software",
    number: "04",
    title: "Custom Software & Web Applications",
    plans: [
      {
        id: "software-starter",
        name: "Software Starter",
        price: "₹3,50,000",
        description:
          "For businesses needing a custom internal tool, portal, or small business application.",
        features: [
          "Web app / portal development",
          "Up to 3 key modules",
          "Admin dashboard",
          "User management",
          "Basic reporting",
          "Secure backend setup",
        ],
      },
      {
        id: "software-growth",
        name: "Software Growth",
        price: "₹12,00,000",
        description:
          "For growing businesses needing multi-module software with operational workflows.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "Multi-module web application",
          "Dashboard + admin panel",
          "Role-based access",
          "CRM / workflow style system",
          "Custom reporting",
          "API integrations",
          "Scalable backend architecture",
        ],
      },
      {
        id: "software-enterprise",
        name: "Software Enterprise",
        price: "₹45,00,000",
        description:
          "For companies building high-performance business platforms, SaaS systems, or large operational products.",
        features: [
          "Full custom product architecture",
          "Multi-user environment",
          "Complex workflows and permissions",
          "Advanced backend systems",
          "Multiple dashboards / roles",
          "Integrations and automation",
          "Security, scalability, and deployment architecture",
        ],
      },
    ],
  },
  {
    id: "cms",
    number: "05",
    title: "CMS, Admin Panel & Dashboards",
    plans: [
      {
        id: "cms-essentials",
        name: "CMS Essentials",
        price: "₹60,000",
        description:
          "For businesses that need a custom backend to manage content and website operations.",
        features: [
          "CMS panel",
          "Page content controls",
          "Media upload management",
          "Inquiry management",
          "Basic admin dashboard",
        ],
      },
      {
        id: "admin-operations",
        name: "Admin Operations Suite",
        price: "₹2,00,000",
        description:
          "For businesses that need admin tools to manage users, records, workflows, and internal tasks.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "Custom admin panel",
          "Role-based access",
          "Data management modules",
          "Lead / inquiry / user management",
          "Basic analytics dashboard",
          "Approval flow support",
        ],
      },
      {
        id: "super-admin",
        name: "Super Admin Control System",
        price: "₹7,50,000",
        description:
          "For multi-user, multi-role businesses that need a full backend control environment.",
        features: [
          "Super admin panel",
          "Multi-role user management",
          "Team dashboards",
          "Reporting modules",
          "Permission system",
          "Operational control center",
          "Advanced internal workflow management",
        ],
      },
    ],
  },
  {
    id: "erp",
    number: "06",
    title: "ERP & Business Management Systems",
    plans: [
      {
        id: "erp-foundation",
        name: "ERP Foundation",
        price: "₹8,00,000",
        description:
          "For businesses ready to move away from fragmented tools and start building structured internal systems.",
        features: [
          "Up to 4 business modules",
          "HR / employee / attendance modules",
          "Document management",
          "Basic reporting dashboard",
          "Admin controls",
        ],
      },
      {
        id: "erp-growth",
        name: "ERP Growth Suite",
        price: "₹30,00,000",
        description:
          "For growing organizations needing deeper process management across departments.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "8–10 modules",
          "HR, payroll, operations, finance, inventory, approvals",
          "Role-based workflows",
          "Multi-team dashboards",
          "Reporting & analytics",
          "Department-level control panels",
        ],
      },
      {
        id: "erp-enterprise",
        name: "ERP Enterprise Stack",
        price: "₹1,50,00,000",
        description:
          "For large businesses, institutions, or multi-branch organizations needing a complete digital operating system.",
        features: [
          "End-to-end ERP architecture",
          "HR, finance, inventory, operations, CRM, procurement, approvals, analytics, SOP/document modules",
          "Custom workflows across departments",
          "Multi-location / multi-team structure",
          "Super admin + department admin control",
          "Integrations with third-party systems",
          "Long-term deployment planning, security, and scale architecture",
        ],
      },
    ],
  },
  {
    id: "ai",
    number: "07",
    title: "AI Solutions & Automation",
    plans: [
      {
        id: "ai-starter",
        name: "AI Starter",
        price: "₹1,50,000",
        description:
          "For businesses exploring AI for support, lead handling, or internal productivity.",
        features: [
          "Basic AI chatbot / assistant",
          "FAQ or knowledge-base integration",
          "Website bot setup",
          "Lead capture logic",
          "1 AI workflow automation",
        ],
      },
      {
        id: "ai-business",
        name: "AI Business Automation",
        price: "₹7,50,000",
        description:
          "For businesses ready to use AI across customer service, internal tasks, and repetitive operations.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "AI chatbot / workflow assistant",
          "CRM / CMS / admin integration",
          "AI lead qualification",
          "Process automation",
          "Multi-use prompt / knowledge flows",
          "Dashboard integration",
        ],
      },
      {
        id: "ai-enterprise",
        name: "AI Enterprise Systems",
        price: "₹35,00,000",
        description:
          "For organizations building AI-enabled business systems, internal copilots, automation layers, or advanced customer support environments.",
        features: [
          "AI workflow architecture",
          "Custom business copilots / assistants",
          "Multi-department automation",
          "AI process optimization",
          "Knowledge retrieval systems",
          "Internal productivity AI",
          "Scalable integrations and advanced deployment setup",
        ],
      },
    ],
  },
  {
    id: "fintech",
    number: "08",
    title: "FinTech Platform",
    plans: [
      {
        id: "fintech-mvp",
        name: "FinTech MVP",
        price: "₹6,00,000",
        description:
          "For startups or businesses launching a finance-oriented product with core digital functionality.",
        features: [
          "User onboarding flow",
          "Dashboard",
          "Transaction / account views",
          "Admin panel",
          "Payment gateway integration",
          "Secure architecture foundation",
        ],
      },
      {
        id: "fintech-growth",
        name: "FinTech Growth Platform",
        price: "₹20,00,000",
        description:
          "For companies building stronger financial workflows, wallet systems, or customer finance dashboards.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "Advanced dashboards",
          "User account systems",
          "Transaction controls",
          "Reporting",
          "Payment and subscription workflows",
          "Admin + super admin backend",
          "KYC-ready journey support",
        ],
      },
      {
        id: "fintech-enterprise",
        name: "FinTech Enterprise Platform",
        price: "₹80,00,000",
        description:
          "For full-scale financial products, platforms, or enterprise-grade digital financial systems.",
        features: [
          "Multi-user fintech architecture",
          "Secure operational backend",
          "Admin / super admin / operations panels",
          "Workflow and reporting systems",
          "Payment ecosystem integration",
          "Advanced data and access control",
          "High-scale deployment planning",
        ],
      },
    ],
  },
  {
    id: "marketing",
    number: "09",
    title: "Digital Marketing & Growth",
    plans: [
      {
        id: "growth-essentials",
        name: "Growth Essentials",
        price: "₹30,000",
        period: "/ month",
        description:
          "For businesses looking to improve digital presence and consistency.",
        features: [
          "Social media design support",
          "Basic content strategy",
          "8–12 creatives / month",
          "Profile optimization guidance",
          "Monthly reporting",
        ],
      },
      {
        id: "growth-accelerator",
        name: "Growth Accelerator",
        price: "₹75,000",
        period: "/ month",
        description:
          "For brands looking for active growth support with content and campaigns.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "Content strategy",
          "Ad creative support",
          "Landing page recommendations",
          "Performance-focused creatives",
          "Monthly reporting and optimization",
          "SEO and campaign coordination",
        ],
      },
      {
        id: "growth-engine",
        name: "Growth Engine",
        price: "₹2,50,000",
        period: "/ month",
        description:
          "For businesses running serious digital growth efforts across content, campaigns, funnels, and landing experiences.",
        features: [
          "Growth strategy",
          "Funnel support",
          "Campaign creative ecosystem",
          "Landing page / conversion optimization input",
          "Content planning",
          "Performance review systems",
          "Priority execution support",
        ],
      },
    ],
  },
  {
    id: "support",
    number: "10",
    title: "Hosting, Maintenance & Support",
    plans: [
      {
        id: "care-plan",
        name: "Care Plan",
        price: "₹25,000",
        period: "/ month",
        description: "Reliable upkeep for your live digital products.",
        features: [
          "Website maintenance",
          "Minor content updates",
          "Bug fixes",
          "Backup monitoring",
          "Basic support",
        ],
      },
      {
        id: "performance-care",
        name: "Performance Care",
        price: "₹60,000",
        period: "/ month",
        description: "Ongoing optimization and hands-on technical support.",
        highlighted: true,
        badge: "Most popular",
        features: [
          "Ongoing maintenance",
          "Speed optimization",
          "Technical support",
          "Security checks",
          "Monthly improvements",
          "CMS / admin support",
        ],
      },
      {
        id: "dedicated-support",
        name: "Dedicated Tech Support",
        price: "₹2,00,000",
        period: "/ month",
        description: "Priority support with dedicated maintenance workflow.",
        features: [
          "Priority support",
          "Ongoing upgrades",
          "Monitoring & issue resolution",
          "Feature enhancement support",
          "Technical consulting",
          "Dedicated maintenance workflow",
        ],
      },
    ],
  },
];

export const enterpriseEngagement = {
  title: "Enterprise / Custom Engagements",
  subtitle: "For businesses with large-scale requirements",
  description:
    "If your project spans multiple services — such as website + ERP + mobile app + AI + branding + operations dashboards — we offer custom enterprise engagements tailored to your exact business structure.",
  priceLabel: "Starting from",
  price: "₹15,00,000",
  priceNote:
    "and scaling up based on scope, teams, integrations, and architecture requirements.",
};

export const pricingNote = {
  title: "Pricing note",
  intro: "All plans above represent standard starting packages. Final pricing may vary depending on:",
  factors: [
    "Number of modules",
    "Timeline and delivery urgency",
    "Custom integrations",
    "AI or automation complexity",
    "Scale of admin / ERP requirements",
    "Multi-role / multi-location needs",
    "Ongoing support expectations",
  ],
};
