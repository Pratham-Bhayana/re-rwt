import { block as b } from "./email-brand";

export type TemplateCategory = "leads" | "follow_up" | "sales" | "clients" | "billing" | "marketing";

export const TEMPLATE_CATEGORIES: { value: TemplateCategory; label: string }[] = [
  { value: "leads", label: "Leads" },
  { value: "follow_up", label: "Follow-ups" },
  { value: "sales", label: "Sales" },
  { value: "clients", label: "Clients" },
  { value: "billing", label: "Billing" },
  { value: "marketing", label: "Marketing" },
];

export type DefaultTemplate = {
  slug: string;
  name: string;
  description: string;
  category: TemplateCategory;
  marketing: boolean;
  subject: string;
  preheader: string;
  html: string;
};

/** Templates the system sends automatically — don't delete these slugs. */
export const SYSTEM_SLUGS = ["lead-auto-reply", "proposal-sent", "invoice-sent", "welcome-client"];

export const DEFAULT_TEMPLATES: DefaultTemplate[] = [
  /* ------------------------------- Leads ------------------------------- */
  {
    slug: "lead-auto-reply",
    name: "Lead auto-reply",
    description: "Sent instantly when someone submits a website form.",
    category: "leads",
    marketing: false,
    subject: "We've got your enquiry, {{first_name}} ✦",
    preheader: "Thanks for reaching out — here's what happens next.",
    html: [
      b.eyebrow("Enquiry received"),
      b.heading("Thanks, {{first_name}} — we're on it."),
      b.p("Your enquiry about <strong>{{services}}</strong> has reached our team. A real person (not a bot) will get back to you within <strong>one business day</strong>."),
      b.steps([
        ["We review your brief", "We look at your goals, timeline and budget so the first call is useful."],
        ["Quick discovery call", "30 minutes to understand what success looks like for {{company}}."],
        ["Clear proposal", "Scope, timeline and a fixed price — no surprises."],
      ]),
      b.p("Want to skip the wait? Pick a time that suits you:"),
      b.button("Book a 30-minute call", "{{book_call_link}}"),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "meeting-confirmation",
    name: "Call booked",
    description: "Confirm a discovery call and help them prepare.",
    category: "leads",
    marketing: false,
    subject: "Your call with Rise With Tech is confirmed",
    preheader: "A few things that'll make our call more useful.",
    html: [
      b.eyebrow("Call confirmed"),
      b.heading("Looking forward to speaking, {{first_name}}"),
      b.p("Your discovery call is booked — you'll find the meeting link in your calendar invite. To make the most of our 30 minutes, it helps to have a think about:"),
      b.checklist([
        "What you want {{services}} to achieve for {{company}}",
        "Any websites or apps you like (and why)",
        "Your ideal launch date and rough budget range",
        "Who else should join the call",
      ]),
      b.p("Need to reschedule? No problem — just reply to this email."),
      b.signoff(),
    ].join("\n"),
  },

  /* ----------------------------- Follow-ups ---------------------------- */
  {
    slug: "follow-up-1",
    name: "Follow-up 1 — Day 2",
    description: "Gentle nudge two days after the enquiry.",
    category: "follow_up",
    marketing: true,
    subject: "Quick follow-up on your {{services}} enquiry",
    preheader: "Happy to share a clear scope and next step.",
    html: [
      b.p("Hi {{first_name}},"),
      b.p("Just checking in on your enquiry about <strong>{{services}}</strong>. We'd love to understand what you're building and share how we'd approach it."),
      b.tiles([
        ["One team", "Design, development, SEO and hosting under one roof."],
        ["Fixed pricing", "Clear scope and price before we start."],
      ]),
      b.p("A short call is usually the fastest way to get clarity:"),
      b.button("Book a 30-minute call", "{{book_call_link}}"),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "follow-up-2",
    name: "Follow-up 2 — Day 5",
    description: "Value-led follow-up with how we work.",
    category: "follow_up",
    marketing: true,
    subject: "Still planning {{services}}, {{first_name}}?",
    preheader: "From brief to live in weeks, not quarters.",
    html: [
      b.p("Hi {{first_name}},"),
      b.p("Most of our clients come to us wanting to move fast without cutting corners. Here's how a typical project runs:"),
      b.steps([
        ["Week 1 — Discovery & design", "We map pages, flows and the look and feel."],
        ["Weeks 2–4 — Build", "Development with regular previews you can click through."],
        ["Launch & care", "Go live, SEO set-up, and ongoing support if you need it."],
      ]),
      b.p("If {{company}} is still planning this, let's map out scope, timeline and budget together."),
      b.button("Pick a time", "{{book_call_link}}"),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "follow-up-3",
    name: "Follow-up 3 — Day 10",
    description: "Polite close-the-loop email.",
    category: "follow_up",
    marketing: true,
    subject: "Closing the loop, {{first_name}}",
    preheader: "I'll leave this with you — the door's always open.",
    html: [
      b.p("Hi {{first_name}},"),
      b.p("I haven't heard back, so I'll assume the timing isn't right — completely understandable."),
      b.p("If {{services}} comes back onto the list, just reply to this email or book a call whenever suits you. We'll pick up right where we left off."),
      b.button("Book a call", "{{book_call_link}}"),
      b.signoff(),
    ].join("\n"),
  },

  /* -------------------------------- Sales ------------------------------ */
  {
    slug: "proposal-sent",
    name: "Proposal sent",
    description: "Sent automatically when you send a proposal.",
    category: "sales",
    marketing: false,
    subject: "Your proposal {{proposal_number}} from Rise With Tech",
    preheader: "Scope, timeline and pricing — all in one place.",
    html: [
      b.eyebrow("Proposal ready"),
      b.heading("Here's our plan for {{company}}"),
      b.p("Hi {{first_name}}, thanks for your time. We've put together a proposal covering scope, timeline and pricing for <strong>{{services}}</strong>."),
      b.card(
        [
          ["Proposal", "{{proposal_number}}"],
          ["Prepared for", "{{company}}"],
          ["Services", "{{services}}"],
        ],
        "Summary",
      ),
      b.p("You can review it online, download a PDF, and accept it with one click."),
      b.button("View proposal", "{{proposal_link}}"),
      b.p("Happy to walk you through it on a quick call — just reply to this email."),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "proposal-reminder",
    name: "Proposal reminder",
    description: "Nudge when a proposal is viewed but not accepted.",
    category: "sales",
    marketing: true,
    subject: "Any questions on your proposal, {{first_name}}?",
    preheader: "Your proposal is still open — happy to adjust anything.",
    html: [
      b.p("Hi {{first_name}},"),
      b.p("Just a reminder that your proposal <strong>{{proposal_number}}</strong> for {{company}} is still open."),
      b.p("If anything needs changing — scope, timeline or budget — tell us and we'll update it. We're flexible."),
      b.button("Review & accept proposal", "{{proposal_link}}"),
      b.signoff(),
    ].join("\n"),
  },

  /* ------------------------------- Clients ----------------------------- */
  {
    slug: "welcome-client",
    name: "Welcome new client",
    description: "Sent automatically when a lead is converted to a client.",
    category: "clients",
    marketing: false,
    subject: "Welcome to Rise With Tech, {{first_name}} 🎉",
    preheader: "We're excited to start building with you.",
    html: [
      b.eyebrow("Welcome aboard"),
      b.heading("We're excited to build with {{company}}"),
      b.p("Hi {{first_name}}, thank you for choosing Rise With Tech. Here's what the next few days look like:"),
      b.steps([
        ["Kick-off call", "We'll confirm goals, timeline and who's who on both sides."],
        ["Access & content", "We'll share a short checklist for logos, content and logins."],
        ["First preview", "You'll see early designs within the first week."],
      ]),
      b.highlight("Your single point of contact", "Reply to this email anytime — it reaches your project team directly."),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "project-kickoff",
    name: "Project kick-off",
    description: "Share the plan and what you need from the client.",
    category: "clients",
    marketing: false,
    subject: "Kick-off: your {{services}} project",
    preheader: "The plan, the timeline, and what we need from you.",
    html: [
      b.eyebrow("Project kick-off"),
      b.heading("Let's get {{company}} live"),
      b.p("Hi {{first_name}}, here's a quick summary of the plan we agreed for <strong>{{services}}</strong>."),
      b.subheading("What we need from you"),
      b.checklist(["Logo files and brand colours (if any)", "Page content or rough notes — we can help write it", "Domain / hosting logins", "Photos or product images"]),
      b.p("Share these by replying to this email or via a Google Drive folder — whatever's easiest."),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "project-delivered",
    name: "Project delivered + review",
    description: "Celebrate launch and ask for a review.",
    category: "clients",
    marketing: false,
    subject: "You're live, {{first_name}}! 🚀",
    preheader: "Congratulations on the launch — one small favour?",
    html: [
      b.eyebrow("Launched"),
      b.heading("Congratulations — {{company}} is live!"),
      b.p("It's been a pleasure working on <strong>{{services}}</strong> with you. Your project is now live and in great shape."),
      b.highlight("Keep it fast, secure and growing", "Our Care plans cover hosting, updates, backups and monthly improvements — so you never have to worry."),
      b.p("One small favour: if you enjoyed working with us, a short Google review would mean the world to our team."),
      b.button("Leave a quick review", "{{book_call_link}}"),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "referral-request",
    name: "Referral request",
    description: "Ask happy clients to introduce you.",
    category: "clients",
    marketing: true,
    subject: "Know someone who needs a great website?",
    preheader: "We'd love an introduction — and we'll say thank you.",
    html: [
      b.p("Hi {{first_name}},"),
      b.p("Most of our best projects come from introductions by clients like you. If you know a business that needs a website, app, or better SEO, we'd love to help them."),
      b.highlight("Refer a friend", "Introduce them by replying to this email — we'll take great care of them and send a thank-you your way."),
      b.signoff(),
    ].join("\n"),
  },

  /* ------------------------------- Billing ----------------------------- */
  {
    slug: "invoice-sent",
    name: "Invoice sent",
    description: "Sent automatically when you send an invoice.",
    category: "billing",
    marketing: false,
    subject: "Invoice {{invoice_number}} from Rise With Tech",
    preheader: "View and download your invoice online.",
    html: [
      b.eyebrow("Invoice"),
      b.heading("Your invoice is ready"),
      b.p("Hi {{first_name}}, please find your invoice for {{company}} below."),
      b.card(
        [
          ["Invoice no.", "{{invoice_number}}"],
          ["Billed to", "{{company}}"],
        ],
        "Invoice details",
      ),
      b.button("View & download invoice", "{{invoice_link}}"),
      b.p("Payment details are on the invoice. Reply to this email if you have any questions."),
      b.signoff("Accounts · Rise With Tech"),
    ].join("\n"),
  },
  {
    slug: "payment-reminder",
    name: "Payment reminder",
    description: "Friendly reminder for an unpaid invoice.",
    category: "billing",
    marketing: false,
    subject: "Friendly reminder: invoice {{invoice_number}}",
    preheader: "A quick reminder about your outstanding invoice.",
    html: [
      b.p("Hi {{first_name}},"),
      b.p("Hope you're well! This is a friendly reminder that invoice <strong>{{invoice_number}}</strong> for {{company}} is still outstanding."),
      b.button("View invoice", "{{invoice_link}}"),
      b.p("If you've already paid, thank you — please ignore this email. If something's holding it up, just reply and we'll sort it out."),
      b.signoff("Accounts · Rise With Tech"),
    ].join("\n"),
  },
  {
    slug: "payment-received",
    name: "Payment received",
    description: "Thank-you receipt after payment.",
    category: "billing",
    marketing: false,
    subject: "Payment received — thank you, {{first_name}}",
    preheader: "We've received your payment for {{invoice_number}}.",
    html: [
      b.eyebrow("Payment received"),
      b.heading("Thank you for your payment"),
      b.p("Hi {{first_name}}, we've received your payment for invoice <strong>{{invoice_number}}</strong>. No further action is needed."),
      b.button("View invoice", "{{invoice_link}}"),
      b.signoff("Accounts · Rise With Tech"),
    ].join("\n"),
  },
  {
    slug: "renewal-reminder",
    name: "Hosting & care renewal",
    description: "Remind clients before a hosting/care plan renews.",
    category: "billing",
    marketing: false,
    subject: "Your Rise With Tech care plan renews soon",
    preheader: "Keep {{company}} fast, secure and backed up.",
    html: [
      b.p("Hi {{first_name}},"),
      b.p("A heads-up that the hosting & care plan for <strong>{{company}}</strong> is due for renewal soon. It keeps your site:"),
      b.checklist(["Hosted on fast, secure servers", "Backed up and monitored 24/7", "Updated with security patches", "Improved with small monthly changes"]),
      b.p("Want to change your plan or have questions? Just reply to this email."),
      b.signoff("Accounts · Rise With Tech"),
    ].join("\n"),
  },

  /* ------------------------------ Marketing ---------------------------- */
  {
    slug: "newsletter",
    name: "Monthly newsletter",
    description: "Monthly update — edit the sections each month.",
    category: "marketing",
    marketing: true,
    subject: "What's new at Rise With Tech this month",
    preheader: "Fresh launches, a growth tip, and what we're building.",
    html: [
      b.eyebrow("Monthly update"),
      b.heading("Hi {{first_name}}, here's what's new"),
      b.p("A quick roundup of what we've shipped, learned and are excited about this month."),
      b.subheading("✦ Recent launches"),
      b.p("Write 2–3 lines about a recent project, with a link to see it live."),
      b.subheading("✦ Growth tip of the month"),
      b.p("Share one practical tip — e.g. how a faster site improves Google rankings and conversions."),
      b.tiles([
        ["Websites", "From ₹25,000"],
        ["AI & automation", "Save hours every week"],
      ]),
      b.button("Talk to us", "{{book_call_link}}"),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "offer-announcement",
    name: "Offer / announcement",
    description: "Promote an offer, launch or seasonal deal.",
    category: "marketing",
    marketing: true,
    subject: "{{first_name}}, a limited offer for {{company}}",
    preheader: "Launch faster this month with our special offer.",
    html: [
      b.eyebrow("Limited offer"),
      b.heading("Launch your new website this month"),
      b.p("Hi {{first_name}}, we're opening a few project slots this month with a special offer for growing businesses."),
      b.highlight("Free SEO set-up with every website", "Book by the end of the month and we'll set up Google Search Console, sitemaps and on-page SEO at no extra cost."),
      b.checklist(["Mobile-first design that converts", "Live in as little as 2–3 weeks", "Clear fixed pricing"]),
      b.button("Claim your slot", "{{book_call_link}}"),
      b.signoff(),
    ].join("\n"),
  },
  {
    slug: "win-back",
    name: "Win-back (lost lead)",
    description: "Re-engage a lead that went quiet or was lost.",
    category: "marketing",
    marketing: true,
    subject: "Still thinking about {{services}}, {{first_name}}?",
    preheader: "A lot has changed — we'd love another chat.",
    html: [
      b.p("Hi {{first_name}},"),
      b.p("We spoke a while ago about <strong>{{services}}</strong> for {{company}}. Plans change — so if it's back on the table, we'd love to help."),
      b.tiles([
        ["Faster delivery", "Most websites live in 2–4 weeks."],
        ["Flexible scope", "Start small and grow in phases."],
      ]),
      b.button("Book a fresh call", "{{book_call_link}}"),
      b.signoff(),
    ].join("\n"),
  },
];
