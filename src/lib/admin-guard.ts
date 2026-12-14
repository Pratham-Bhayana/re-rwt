import { requireUser, ApiError } from "@/lib/api";
import { canAccess, type Area } from "@/lib/permissions";
import type { Role } from "@/lib/constants";

export async function requireArea(area: Area, roles?: Role[]) {
  const auth = await requireUser(roles);
  if (!canAccess(auth.session.role, area)) throw new ApiError("You do not have access.", 403);
  return auth;
}
