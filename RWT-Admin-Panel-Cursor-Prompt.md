# Cursor Prompt — Rise With Tech Admin Panel + CRM (with backend & website integration)

Paste everything below into Cursor.

---

Build a full admin panel + CRM for the Rise With Tech website (risewithtech.com) inside this existing Next.js project. There is **no backend yet** — you will create it.

**Ground rules**
- First inspect the project: App Router vs Pages Router, TypeScript or JS, styling system (Tailwind / CSS modules / etc.), existing components, fonts, colors, buttons, cards, modals. The admin panel must use **our existing theme and design system** — same fonts, colors, radii, spacing and component styles as the website. Reuse existing components wherever possible; extract shared tokens if needed. Support the site's dark/light mode if it has one.
- Do not take screenshots or render previews. Do not write or run tests.
- Do not break or visually change any existing public page except where this prompt says to add the forms.
- Build in the phase order at the bottom. Finish each phase completely before starting the next.
- When done, give me: the list of files created/changed, all env vars needed, and the steps to create the first admin user and deploy.

## 1. Stack & architecture

- **Backend:** Next.js API route handlers (or the Pages Router equivalent) in this same project — no separate server.
- **Database:** MongoDB with Mongoose. One cached connection helper (`lib/db`) safe for serverless/hot reload.
- **Validation:** zod. Share schemas between client and server.
- **Auth:** email + password for admin users. bcrypt password hashes, JWT session in an httpOnly, secure, sameSite=lax cookie, 7-day expiry. Middleware protects every `/admin/*` page and every `/api/admin/*` route. Login rate limit (5 failed attempts per 15 min per IP + email). Forgot-password flow by email with a 1-hour single-use token.
- **Email:** SendGrid (`@sendgrid/mail`) with a single `lib/email` service. Every sent email is logged in the database.
- **Scheduled jobs:** a protected endpoint `POST /api/cron/run` (checks `CRON_SECRET` header) that processes due email-sequence steps, task/follow-up reminders and the daily summary. It must be safe to call every 5 minutes and idempotent (no double sends). Document how to trigger it from Vercel Cron or a Railway cron job.
- **PDFs:** `@react-pdf/renderer` for proposals and invoices, branded with our logo and colors.
- Admin UI lives at `/admin`. Public APIs live at `/api/public/*`; admin APIs at `/api/admin/*`.
- All admin list endpoints are server-paginated, sortable and filterable.
- Dates are shown in IST (Asia/Kolkata); currency is INR, formatted in the Indian system (₹2,50,000).

### Env vars (add to `.env.example` with comments)
```
MONGODB_URI=
JWT_SECRET=
CRON_SECRET=
SENDGRID_API_KEY=
EMAIL_FROM=no-reply@risewithtech.com
EMAIL_FROM_NAME=Rise With Tech
LEAD_NOTIFY_TO=sale@risewithtech.com
NEXT_PUBLIC_SITE_URL=https://risewithtech.com
SEED_ADMIN_EMAIL=
SEED_ADMIN_PASSWORD=
```
Add a seed script (`npm run seed:admin`) that creates the first Admin user from the SEED_* vars.

## 2. Data models (Mongoose)

- **User**: name, email (unique), passwordHash, role (`admin` | `sales` | `marketing`), active, lastLoginAt, timestamps.
- **Lead**: name, phone, whatsappOk, email, company, services[], budget, timeline, details, heardFrom, consent, selectedPlan, source (`full_form` | `quick_popup` | `manual` | `import`), stage (`new` | `contacted` | `qualified` | `proposal_sent` | `negotiation` | `won` | `lost`), lostReason, score (number), tags[], assignedTo (User), utm {source, medium, campaign, term, content}, landingPage, pageUrl, referrer, ip, userAgent, nextFollowUpAt, lastContactedAt, convertedClient (Client), isDuplicateOf (Lead), timestamps.
- **Activity**: lead/client ref, type (`note` | `call` | `email_sent` | `email_opened` | `stage_change` | `assigned` | `proposal_sent` | `proposal_viewed` | `proposal_accepted` | `invoice_sent` | `payment` | `created`), body, meta, createdBy, timestamp. This powers every timeline.
- **Task**: title, lead/client ref, dueAt, assignedTo, done, doneAt.
- **Client**: name, company, email, phone, address, fromLead, notes, contacts [{name, email, phone, role}], timestamps.
- **Project**: client ref, name, services[], status (`not_started` | `in_progress` | `on_hold` | `completed`), startDate, dueDate, value, renewalDate (for hosting/care plans), notes.
- **Proposal**: number (`RWT-P-0001`), lead or client ref, title, line items [{description, qty, rate}], discount, total, validUntil, notes/terms, status (`draft` | `sent` | `viewed` | `accepted` | `declined` | `expired`), publicToken, viewedAt, acceptedAt, timestamps.
- **Invoice**: number (financial-year series, e.g. `RWT/2026-27/001`), client ref, proposal ref, line items, subtotal, discount, total, issueDate, dueDate, status (`draft` | `sent` | `partially_paid` | `paid` | `overdue` | `cancelled`), payments [{amount, date, method, reference}], notes. **No GST fields for now** (company is not GST-registered), but keep the tax logic in one place so GST can be added later.
- **EmailTemplate**: name, subject, html body with variables (`{{first_name}}`, `{{name}}`, `{{company}}`, `{{services}}`, `{{book_call_link}}`, `{{proposal_link}}`, `{{invoice_link}}`), category, active.
- **EmailSequence**: name, trigger (`lead_created` | `stage_changed` | `no_reply_days` | `proposal_viewed_not_accepted`), triggerConfig, steps [{delayDays, templateId}], stopOnReply/stage change rules, active.
- **SequenceEnrollment**: lead ref, sequence ref, currentStep, nextRunAt, status (`active` | `completed` | `stopped`), stopReason.
- **Campaign**: name, templateId, audience filter (stage, source, services, tags, date range), status (`draft` | `scheduled` | `sending` | `sent`), scheduledAt, stats {sent, delivered, opened, clicked, bounced, unsubscribed}.
- **EmailLog**: to, templateId, lead/client ref, campaign/sequence ref, sendgridMessageId, status, openedAt, clickedAt, bouncedAt, error.
- **Unsubscribe**: email, reason, timestamp. Never send marketing email to these addresses.
- **Notification**: user ref, type, title, link, read, timestamp.
- **AnalyticsEvent**: type (`page_view` | `form_view` | `form_submit` | `popup_view` | `popup_close` | `popup_submit` | `cta_click`), path, sessionId, visitorId, referrer, utm, device (`mobile` | `tablet` | `desktop`), country (from request headers if available), timestamp. TTL index of 13 months.
- **AuditLog**: user, action, entity, entityId, diff, ip, timestamp.

Add sensible indexes (lead stage/createdAt/assignedTo/email/phone, event type+timestamp, etc.).

## 3. Website integration (public side)

### 3a. Full lead form (`LeadForm`, variant `full`)
Fields (* required):
1. Full name*
2. Phone* (+91 default, Indian 10-digit validation, international accepted) + "Reach me on WhatsApp" checkbox
3. Work email*
4. Company / brand name
5. Services interested in* (multi-select chips): Website, Custom software, AI & automation, Mobile app, ERP system, Admin panel, FinTech platform, Branding, Growth marketing (SEO & campaigns), Hosting & care
6. Budget range: Under ₹25,000 · ₹25,000–₹75,000 · ₹75,000–₹2,50,000 · ₹2,50,000+ · Not sure yet
7. Timeline: ASAP · Within 1 month · 1–3 months · Just exploring
8. Project details (textarea)
9. How did you hear about us?: Google, Instagram, LinkedIn, Referral, Other
10. Consent* — "I agree to be contacted by Rise With Tech about my enquiry."

Hidden/automatic: UTM params (persist in sessionStorage across navigation), landing page, current page, referrer, render timestamp, honeypot.

Placement: contact page (full form); homepage final CTA section (compact variant: name, phone, email, services, details); every "Start a project" CTA opens the compact form in a modal; website pricing "Choose" buttons open the modal with the plan pre-filled and "Website" pre-selected.

Success state replaces the form: "Thanks, {first name}! We'll get back to you within one business day." + Book a call button (existing link). Friendly error with sale@risewithtech.com fallback. Accessible, responsive, inline validation, loading state.

### 3b. Quick popup form (`QuickLeadPopup`)
Fields: Name*, Phone* (+91, WhatsApp checkbox ticked by default), What do you need?* (Website / Mobile app / Custom software / AI & automation / Marketing & SEO / Other), Email (optional). Button: "Get a call back". Line under it: "We'll reach out within one business day." Source = `quick_popup`.

Show rules (centralise in one config file):
- Show after 25–30s on homepage/services/pricing, OR at 50–60% scroll — whichever first.
- Desktop exit intent (cursor leaving toward top of viewport).
- Mobile: time/scroll only, rendered as a bottom sheet, not full-screen.
- Pricing page: after 15s, or on hovering a plan without clicking for 3s.

Never show:
- On contact page, book-a-call page, or any page containing the full form.
- If the visitor has submitted either form (localStorage flag, 90 days).
- Within 7 days after a close; max once per session.
- In the first 10 seconds of a visit.
- On blog and legal pages, unless 75% scroll on a blog post.

### 3c. Public APIs
- `POST /api/public/leads` — validate with zod; honeypot (silently return 200 if filled); reject if submitted < 3s after render; per-IP rate limit 5 per 10 min. Then:
  1. Normalise phone/email; detect duplicates by email or phone in the last 90 days → link with `isDuplicateOf` and add an activity to the original instead of losing it.
  2. Calculate lead score: budget (higher budget = more points), services count, timeline (ASAP highest), full form > popup, has company. Keep the scoring rules in one config file.
  3. Auto-assign using round-robin among active `sales` users (fallback: admins).
  4. Create Lead + `created` Activity.
  5. Send notification email to `LEAD_NOTIFY_TO` and the assigned user (subject `New lead: {name} — {services} — {budget}`, HTML table of all fields + UTMs, tel:/wa.me/mailto: quick links, reply-to = lead email).
  6. Send the lead the auto-reply template.
  7. Create in-app notification(s).
  8. Enroll the lead in any active sequence with trigger `lead_created`.
  Email failures must not lose the lead — save first, then send, and log errors.
- `POST /api/public/track` — lightweight first-party analytics events (batched with `navigator.sendBeacon`). Random anonymous visitorId (localStorage) and sessionId (sessionStorage, 30-min inactivity). No third-party cookies, no personal data. Ignore bots by user-agent. Add a tiny client tracker that records page views, form views/submits, popup view/close/submit and CTA clicks (data attribute `data-track="cta-name"`).
- On successful lead submit also fire `gtag('event','generate_lead')` and `fbq('track','Lead')` if those exist on the page (guarded).
- `GET /p/[token]` — public proposal page in our theme: view proposal, download PDF, "Accept proposal" button. First view sets status `viewed` + activity + notification; accept sets `accepted` + activity + notification.
- `GET /i/[token]` — public invoice view + PDF download.
- `GET/POST /unsubscribe?token=` — one-click unsubscribe page.
- `POST /api/public/sendgrid-events` — SendGrid Event Webhook (verify signature) to update EmailLog opens/clicks/bounces/unsubscribes and campaign stats; an `email_opened` activity on the lead.

## 4. Admin panel sections

Layout: collapsible sidebar, top bar with global search (leads, clients, proposals, invoices by name/email/phone/number), notifications bell with unread count, user menu. Fully responsive (usable on mobile for sales on the go). Empty states, skeleton loaders and toast feedback everywhere. Role-based visibility per the permissions table in section 4.8.

### 4.1 Dashboard
- KPI cards with % change vs previous period: new leads (today / 7d / 30d), conversion rate (won ÷ total), open pipeline value, revenue won this month, invoices outstanding.
- Leads by source (full form / popup / manual / import) and by UTM source — charts.
- Leads over time (line chart, date-range picker).
- Pipeline funnel by stage.
- Website snapshot: visitors, page views, top 5 pages, form conversion rate.
- "My day": follow-ups and tasks due today/overdue, newest unassigned leads.
- Recent activity feed.

### 4.2 Leads (CRM core)
- **Table view**: columns name, phone, services, budget, source, stage, score, assigned to, created, next follow-up. Filters: stage, source, services, budget, timeline, assigned to, tags, score range, date range, UTM campaign. Saved filters. Search. Bulk actions: assign, change stage, add tag, enroll in sequence, export CSV, delete (admin only).
- **Kanban view** by stage with drag-and-drop; moving to `lost` asks for a lost reason (Budget, Timing, Went with competitor, No response, Not a fit, Other).
- **Lead detail page**: all form data and UTMs; quick actions (call via tel:, WhatsApp via wa.me, email via in-app composer using templates); stage selector; assign; tags; next follow-up date; add note; log a call (outcome + note); add task; create proposal; "Convert to client" (creates Client + optional Project, sets stage `won`); full timeline from Activity; sequence enrollment status with stop button; linked duplicates.
- Add lead manually; import leads from CSV with column mapping and duplicate check.

### 4.3 Clients & projects
- Client list and detail page: contacts, projects, proposals, invoices, total billed/paid/outstanding, timeline, notes.
- Projects list across clients with status filters, due dates, value; renewal dates for hosting/care plans with a "Renewals due in 30 days" view and reminder notifications.

### 4.4 Proposals & invoices
- **Proposals**: create from a lead or client; line-item builder with saved items from our packages (Starter Website ₹25,000 · Growth Website ₹75,000 · Business Website Suite ₹2,50,000 · Care plan ₹25,000/month — editable in a small "Products & packages" list inside this section); discount; validity; terms. Preview, download PDF, send by email (with public link), duplicate. Statuses update automatically (sent/viewed/accepted/expired after validUntil via cron). Sending sets the lead stage to `proposal_sent`.
- **Invoices**: create from an accepted proposal in one click or from scratch; FY-based auto numbering; PDF; send by email with public link; record payments (full/partial, method, reference); auto-mark `overdue` after due date via cron; payment-reminder email template. List with filters and totals (billed / received / outstanding).

### 4.5 Email automation (email only)
- **Templates**: list + editor (simple rich-text/HTML editor with variable picker and live preview with sample data), send test email to myself. Seed default templates: lead auto-reply, follow-up 1/2/3, proposal sent, proposal reminder, invoice sent, payment reminder, welcome client.
- **Sequences**: builder with trigger + steps (delay in days → template). Seed a default "New lead follow-up" sequence: day 0 auto-reply, day 2, day 5, day 10. Auto-stop when the lead's stage changes from `new`/`contacted`, when they're marked won/lost, when a sales user logs a call/reply, or when they unsubscribe. Show enrollments and per-step stats.
- **Campaigns (bulk email)**: pick template, build audience with filters and a live recipient count, exclude unsubscribed automatically, send now or schedule, send in batches. Stats: sent, delivered, opened, clicked, bounced, unsubscribed, with per-recipient log.
- **Email log**: every email sent from the system with status, searchable.
- All marketing emails include an unsubscribe link and our business footer.

### 4.6 Website analytics (first-party, from AnalyticsEvent)
- Date-range picker with comparison to previous period.
- Visitors, sessions, page views, avg pages per session.
- Traffic sources (referrer domains + UTM source/medium) and UTM campaign table with leads and conversion rate per campaign.
- Top pages with views and leads generated per page.
- Device split.
- Form performance: full form views → submits → conversion rate, per page.
- Popup performance: views, closes, submits, conversion rate, broken down by trigger type (time / scroll / exit intent / pricing hover).
- CTA click counts.
- Aggregate with MongoDB pipelines; cache heavy queries for a few minutes.

### 4.7 Notifications
- In-app notifications (bell + page) for: new lead, lead assigned to me, proposal viewed, proposal accepted, invoice paid, task/follow-up due, renewal coming up.
- Browser push notifications (Web Push with VAPID keys; add `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` to env) for new leads and leads assigned to me — opt-in from user menu.
- Email notification for new leads (to sales inbox + assigned user).
- Daily summary email at 9:00 IST to admins: yesterday's leads by source, follow-ups due today, overdue invoices, proposals awaiting response.
- Per-user notification preferences.

### 4.8 Team & permissions
- Users list: invite user by email (invite link to set password), change role, deactivate (never hard-delete — reassign their open leads first).
- Permissions:

| Area | Admin | Sales | Marketing |
|---|---|---|---|
| Dashboard | Full | Own data + team totals | Marketing view |
| Leads | All, delete, export | Assigned to them + unassigned; no delete/export | View only, no contact details export |
| Clients & projects | Full | View + edit own | — |
| Proposals & invoices | Full | Create/send proposals; view invoices | — |
| Email templates & sequences | Full | Use templates | Full |
| Campaigns | Full | — | Full |
| Analytics | Full | — | Full |
| Team & permissions | Full | — | — |

- Enforce permissions on the API, not just by hiding UI.
- Audit log page (admin only): who changed what and when (lead stage changes, assignments, deletions, exports, logins, role changes).
- "My profile": name, password change, notification preferences.

## 5. Security & quality
- Every admin API route checks session + role. Validate all input with zod. Sanitize template HTML. Escape user content in emails.
- Proposal/invoice public tokens are long random strings; unsubscribe tokens are signed.
- Rate limit public endpoints. CSRF-safe cookie settings. Security headers on admin routes. `noindex` on `/admin`, `/p/*`, `/i/*`.
- Centralised error handling and server-side logging; never leak stack traces to the client.
- Keep code modular: `lib/` (db, auth, email, pdf, scoring, permissions, analytics), `models/`, `app/api/...`, `components/admin/...`.

## 6. Build order
1. Foundation: DB connection, models, auth (login, logout, forgot password, middleware), seed admin, admin layout in our theme.
2. Website integration: full lead form, quick popup with show rules, `/api/public/leads`, notification + auto-reply emails, analytics tracker + `/api/public/track`.
3. Leads CRM: table, kanban, detail page, activities, tasks, follow-ups, manual add, CSV import/export.
4. Dashboard.
5. Email automation: templates, sequences, cron runner, campaigns, SendGrid event webhook, unsubscribe.
6. Notifications: in-app, browser push, daily summary.
7. Clients & projects.
8. Proposals & invoices with PDFs and public pages.
9. Website analytics section.
10. Team & permissions, audit log, final permission pass across all APIs.

When finished: list files created/changed, every env var, how to run the seed, how to set up the cron trigger, and the SendGrid steps (domain authentication for risewithtech.com and Event Webhook URL).
