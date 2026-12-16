import type { Role } from "@/lib/constants";

export type Area =
  | "dashboard"
  | "leads"
  | "clients"
  | "projects"
  | "proposals"
  | "invoices"
  | "templates"
  | "sequences"
  | "campaigns"
  | "analytics"
  | "feedback"
  | "team"
  | "audit";

const ACCESS: Record<Area, Role[]> = {
  dashboard: ["admin", "sales", "marketing"],
  leads: ["admin", "sales", "marketing"],
  clients: ["admin", "sales"],
  projects: ["admin", "sales"],
  proposals: ["admin", "sales"],
  invoices: ["admin", "sales"],
  templates: ["admin", "sales", "marketing"],
  sequences: ["admin", "marketing"],
  campaigns: ["admin", "marketing"],
  analytics: ["admin", "marketing"],
  feedback: ["admin", "sales", "marketing"],
  team: ["admin"],
  audit: ["admin"],
};

export function canAccess(role: Role, area: Area) {
  return ACCESS[area].includes(role);
}

export function canMutateLeads(role: Role) {
  return role === "admin" || role === "sales";
}

export function canDeleteLeads(role: Role) {
  return role === "admin";
}

export function canExportLeads(role: Role) {
  return role === "admin";
}

export function leadVisibility(role: Role, userId: string) {
  if (role === "admin" || role === "marketing") return {};
  return { $or: [{ assignedTo: userId }, { assignedTo: null }, { assignedTo: { $exists: false } }] };
}
