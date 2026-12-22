import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, type Role } from "@/lib/constants";
import { verifySession, type SessionPayload } from "@/lib/jwt";
import { connectDb } from "@/lib/db";
import { User } from "@/models/User";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export function jsonOk<T extends Record<string, unknown>>(data: T, status = 200) {
  return NextResponse.json({ ok: true, ...data }, { status });
}

export function publicError(error: unknown) {
  console.error("[api]", error);
  if (error instanceof ApiError) return jsonError(error.message, error.status);
  return jsonError("Something went wrong.", 500);
}

export async function readJson(request: Request) {
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    throw new ApiError("Invalid JSON body.", 400);
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}

type CachedUser = { user: NonNullable<Awaited<ReturnType<typeof loadUserType>>>; at: number };
const loadUserType = (id: string) => User.findById(id).lean();
const userCache = new Map<string, CachedUser>();

export async function requireUser(roles?: Role[]) {
  const session = await getSession();
  if (!session) throw new ApiError("Sign in required.", 401);

  await connectDb();
  // Cache the user for a minute per server instance: saves one database round trip on every admin request.
  const cached = userCache.get(session.sub);
  const user =
    cached && cached.at > Date.now() - 60_000
      ? cached.user
      : await User.findById(session.sub).lean().then((u) => {
          if (u) userCache.set(session.sub, { user: u, at: Date.now() });
          return u;
        });
  if (!user || !user.active) {
    userCache.delete(session.sub);
    throw new ApiError("Account is inactive.", 401);
  }
  if (roles && !roles.includes(user.role)) throw new ApiError("You do not have access.", 403);

  return {
    session: {
      sub: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role as SessionPayload["role"],
    } satisfies SessionPayload,
    user,
  };
}

export function parseListParams(url: URL) {
  const page = Math.max(1, Number(url.searchParams.get("page") || 1));
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") || 20)));
  const sort = url.searchParams.get("sort") || "createdAt";
  const dir = url.searchParams.get("dir") === "asc" ? 1 : -1;
  const q = (url.searchParams.get("q") || "").trim();
  return { page, limit, skip: (page - 1) * limit, sort, dir: dir as 1 | -1, q };
}
