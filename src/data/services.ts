export type ServiceSection = {
  label?: string;
  items: string[];
};

export type Service = {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  summary: string;
  sections: ServiceSection[];
};

export const servicesIntro = {
  eyebrow: "What we do",
  paragraphs: [
    "Rise With Tech delivers end-to-end digital services for businesses that want more than a basic online presence. We build the platforms, systems, experiences, and digital foundations that help companies operate more efficiently, present themselves more professionally, and grow with stronger technology behind them.",
    "Whether you need a high-performing website, a custom business platform, AI automation, ERP development, branding, digital marketing, or backend systems to manage users and operations, we bring everything together under one roof.",
  ],
};

export const services: Service[] = [
  {
    id: "websites",
    number: "01",
    shortLabel: "Websites",
    title: "Website Design & Development",
    summary:
      "We design and develop modern websites built for performance, usability, and business growth. Every website is created with structure, speed, and flexibility in mind so it can do more than just look good — it can support your business operations, communication, and conversion goals.",
    sections: [
      {
        label: "What's included",
        items: [
          "Custom website design",
          "Mobile-first responsive design",
          "UI/UX-focused page structures",
          "Landing pages and conversion-focused pages",
          "Corporate websites",
          "Business websites",
          "Portfolio websites",
          "Multi-page websites",
          "Dynamic websites",
          "Blog and content websites",
          "SEO-friendly structure",
          "Speed and performance optimization",
          "Lead capture and inquiry forms",
          "Third-party integrations",
          "Website redesign and modernization",
        ],
      },
      {
        label: "Website management systems",
        items: [
          "CMS panel development",
          "Admin panel for website management",
          "Super admin panel",
          "Role-based user access",
          "Content upload and editing systems",
          "Media management systems",
          "Page and section control systems",
          "Inquiry / lead management dashboard",
          "User management dashboards",
          "Analytics and reporting dashboards",
        ],
      },
    ],
  },
  {
    id: "software",
    number: "02",
    shortLabel: "Software",
    title: "Custom Software Development",
    summary:
      "We build custom digital products and business software tailored to the way your organization works. From internal management systems to client-facing platforms, our software is designed to simplify operations, centralize workflows, and create long-term efficiency.",
    sections: [
      {
        label: "What's included",
        items: [
          "Custom business software",
          "Web applications",
          "SaaS product development",
          "Business portals",
          "Client dashboards",
          "Vendor / partner / employee portals",
          "Internal management platforms",
          "Booking and scheduling systems",
          "CRM-like systems",
          "Operations management software",
          "Workflow automation platforms",
          "Reporting and monitoring systems",
          "Scalable backend architecture",
          "API-based integrations",
          "Custom database design",
        ],
      },
    ],
  },
  {
    id: "erp",
    number: "03",
    shortLabel: "ERP",
    title: "ERP & Business Management Systems",
    summary:
      "We build ERP-style systems and operational platforms that help businesses manage multiple functions in one place. These systems are designed to bring structure, visibility, and control across departments, teams, and business processes.",
    sections: [
      {
        label: "ERP / business systems can include",
        items: [
          "HR management modules",
          "Employee management systems",
          "Attendance and leave systems",
          "Payroll and salary modules",
          "Recruitment and hiring workflows",
          "Vendor and contractor management",
          "Inventory and stock management",
          "Procurement and purchase tracking",
          "Finance and invoicing systems",
          "Department-wise dashboards",
          "Approval workflows",
          "Document and SOP management",
          "Role-based permissions",
          "Reporting and analytics modules",
          "Multi-branch / multi-team management",
        ],
      },
    ],
  },
  {
    id: "cms",
    number: "04",
    shortLabel: "CMS & Panels",
    title: "CMS, Admin Panels & Internal Dashboards",
    summary:
      "A strong frontend needs a strong backend. We build CMS systems, admin panels, and internal dashboards that make it easier for businesses to manage content, users, operations, and day-to-day tasks without depending on technical teams for every update.",
    sections: [
      {
        label: "Systems we build",
        items: [
          "Custom CMS panels",
          "Admin panels",
          "Super admin panels",
          "Multi-user dashboards",
          "Internal business dashboards",
          "Team management panels",
          "User activity dashboards",
          "Content control systems",
          "Data entry and record management panels",
          "Permission-based access systems",
          "Reporting dashboards",
          "CRM dashboards",
          "Workflow and approval panels",
        ],
      },
    ],
  },
  {
    id: "ai",
    number: "05",
    shortLabel: "AI",
    title: "AI Solutions & Automation",
    summary:
      "We help businesses use AI in practical ways — to save time, automate repetitive work, improve customer interaction, and accelerate internal operations. Our goal is to make AI useful, not complicated.",
    sections: [
      {
        label: "AI services include",
        items: [
          "AI chatbot development",
          "AI support bots",
          "AI lead qualification bots",
          "AI-powered website assistants",
          "AI workflow automation",
          "AI knowledge base assistants",
          "AI content assistance systems",
          "AI-enabled admin tools",
          "AI process optimization systems",
          "AI customer support integrations",
          "AI automation for repetitive business tasks",
          "Internal AI productivity tools",
        ],
      },
    ],
  },
  {
    id: "fintech",
    number: "06",
    shortLabel: "FinTech",
    title: "FinTech & Financial Platforms",
    summary:
      "We build fintech-focused digital products and platforms designed for financial services, payment workflows, dashboards, and digital financial operations. Whether it's a customer-facing platform or an internal financial management tool, we focus on usability, security, and scalability.",
    sections: [
      {
        label: "FinTech capabilities",
        items: [
          "FinTech platform development",
          "Financial dashboards",
          "User account and wallet systems",
          "Payment gateway integrations",
          "Loan / application workflows",
          "Subscription and recurring payment systems",
          "Transaction management panels",
          "Financial reporting interfaces",
          "User onboarding and KYC-ready flows",
          "Admin and super admin control systems",
          "Secure access and data handling structures",
        ],
      },
    ],
  },
  {
    id: "mobile",
    number: "07",
    shortLabel: "Mobile",
    title: "Mobile App Design & Development",
    summary:
      "We design and build mobile applications that extend your business beyond the web and create smoother customer and internal user experiences.",
    sections: [
      {
        label: "Mobile services include",
        items: [
          "Android app development",
          "iOS app development",
          "Cross-platform app development",
          "Business mobile apps",
          "Customer apps",
          "Internal operations apps",
          "App UI/UX design",
          "API integrations",
          "Notification systems",
          "Dashboard-enabled mobile apps",
          "Maintenance and upgrades",
        ],
      },
    ],
  },
  {
    id: "branding",
    number: "08",
    shortLabel: "Branding",
    title: "Branding & Visual Identity",
    summary:
      "A business is not only judged by what it offers, but by how clearly and professionally it presents itself. We help businesses build a stronger visual identity that reflects trust, clarity, and ambition.",
    sections: [
      {
        label: "Branding services include",
        items: [
          "Brand identity design",
          "Logo design",
          "Brand guidelines",
          "Visual language systems",
          "Website visual direction",
          "Marketing design assets",
          "Social media design kits",
          "Presentation / pitch deck design",
          "Business profile design",
          "UI design systems",
        ],
      },
    ],
  },
  {
    id: "marketing",
    number: "09",
    shortLabel: "Marketing",
    title: "Digital Marketing & Growth Support",
    summary:
      "We help businesses strengthen their digital reach through marketing systems and performance-focused digital strategies.",
    sections: [
      {
        label: "Marketing services include",
        items: [
          "Digital marketing strategy",
          "Search engine optimization (SEO)",
          "Social media creatives and campaigns",
          "Paid campaign landing pages",
          "Performance marketing support",
          "Content-driven lead generation pages",
          "Email campaign creatives",
          "Brand communication support",
          "Analytics and conversion tracking setup",
        ],
      },
    ],
  },
  {
    id: "support",
    number: "10",
    shortLabel: "Support",
    title: "Hosting, Maintenance & Technical Support",
    summary:
      "A digital product is only valuable when it remains reliable, secure, and up to date. We provide the technical support businesses need after launch so their systems continue to perform.",
    sections: [
      {
        label: "Support services include",
        items: [
          "Website hosting support",
          "Server and deployment support",
          "Ongoing maintenance",
          "Bug fixing and troubleshooting",
          "Performance optimization",
          "Security updates",
          "Feature enhancements",
          "CMS and panel support",
          "Backup and recovery support",
          "Technical monitoring and improvements",
        ],
      },
    ],
  },
];

export const supportedIndustries = [
  "FinTech",
  "EdTech",
  "HealthTech / MedTech",
  "Immigration & Visa Services",
  "Travel & Tourism",
  "Corporate Businesses",
  "E-commerce & Retail",
  "ERP-driven Businesses",
  "Recruitment & Staffing",
  "Education & Universities",
  "Real Estate & Construction",
  "Hospitality & Hotels",
  "Healthcare & Clinics",
  "Professional Services",
  "Startups & SMEs",
  "NGOs & Public Sector Organizations",
];

export const whyChooseServices = [
  {
    number: "01",
    title: "Everything in One Place",
    description:
      "From websites and apps to ERP, AI, branding, and backend systems, businesses can build and manage everything through one team.",
  },
  {
    number: "02",
    title: "Built Around Real Usage",
    description:
      "We focus on systems that are easy for real teams to use — not just impressive to look at.",
  },
  {
    number: "03",
    title: "Designed for Growth",
    description:
      "Every service is planned with scalability, structure, and long-term business value in mind.",
  },
  {
    number: "04",
    title: "Faster, Smarter Execution",
    description:
      "By combining strong development practices with modern tools and AI-assisted workflows, we help businesses move faster without losing clarity.",
  },
  {
    number: "05",
    title: "Clear Backend Control",
    description:
      "We don't just build interfaces. We build the dashboards, admin panels, CMS tools, and internal systems that make digital operations easier to manage.",
  },
  {
    number: "06",
    title: "Business-Focused Thinking",
    description:
      "We don't treat projects like isolated tasks. We look at how technology can improve your business as a whole.",
  },
];
