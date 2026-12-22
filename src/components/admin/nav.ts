import {
  Bell,
  ChartPie,
  CircleUser,
  FileText,
  FolderKanban,
  House,
  Mail,
  MessageSquareText,
  Receipt,
  ReceiptIndianRupee,
  RefreshCw,
  ScrollText,
  Send,
  ShieldCheck,
  Briefcase,
  Users,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/constants";
import { canAccess, type Area } from "@/lib/permissions";

export type NavItem = { href: string; label: string; area: Area; icon: LucideIcon; group: NavGroup };
export type NavGroup = "Main" | "Sales" | "Email" | "Insights" | "Account";

export const NAV_GROUPS: NavGroup[] = ["Main", "Sales", "Email", "Insights", "Account"];

export const NAV: NavItem[] = [
  { href: "/admin", label: "Dashboard", area: "dashboard", icon: House, group: "Main" },
  { href: "/admin/leads", label: "Leads", area: "leads", icon: Users, group: "Main" },
  { href: "/admin/leads/import", label: "Lead sync", area: "leads", icon: RefreshCw, group: "Main" },
  { href: "/admin/clients", label: "Clients", area: "clients", icon: Briefcase, group: "Main" },
  { href: "/admin/projects", label: "Projects", area: "projects", icon: FolderKanban, group: "Main" },
  { href: "/admin/proposals", label: "Quotations", area: "proposals", icon: FileText, group: "Sales" },
  { href: "/admin/invoices", label: "Invoices", area: "invoices", icon: Receipt, group: "Sales" },
  { href: "/admin/receipts", label: "Receipts", area: "invoices", icon: ReceiptIndianRupee, group: "Sales" },
  { href: "/admin/email/templates", label: "Templates", area: "templates", icon: Mail, group: "Email" },
  { href: "/admin/email/sequences", label: "Sequences", area: "sequences", icon: Workflow, group: "Email" },
  { href: "/admin/email/campaigns", label: "Campaigns", area: "campaigns", icon: Send, group: "Email" },
  { href: "/admin/email/log", label: "Email log", area: "templates", icon: ScrollText, group: "Email" },
  { href: "/admin/analytics", label: "Analytics", area: "analytics", icon: ChartPie, group: "Insights" },
  { href: "/admin/feedback", label: "Feedback", area: "feedback", icon: MessageSquareText, group: "Insights" },
  { href: "/admin/notifications", label: "Notifications", area: "dashboard", icon: Bell, group: "Account" },
  { href: "/admin/team", label: "Team", area: "team", icon: UsersRound, group: "Account" },
  { href: "/admin/audit", label: "Audit log", area: "audit", icon: ShieldCheck, group: "Account" },
  { href: "/admin/profile", label: "My profile", area: "dashboard", icon: CircleUser, group: "Account" },
];

export function navFor(role: Role) {
  return NAV.filter((item) => canAccess(role, item.area) || item.href === "/admin/profile" || item.href === "/admin/notifications");
}

export function isActive(pathname: string, href: string) {
  const hit = href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);
  if (!hit) return false;
  // A more specific nav item (e.g. /admin/leads/import) wins over its parent.
  return !NAV.some((o) => o.href !== href && o.href.startsWith(`${href}/`) && (pathname === o.href || pathname.startsWith(`${o.href}/`)));
}

export function titleFor(pathname: string) {
  const match = [...NAV].sort((a, b) => b.href.length - a.href.length).find((item) => isActive(pathname, item.href));
  return match?.label || "Admin";
}
