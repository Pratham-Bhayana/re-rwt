import jwt from "jsonwebtoken";
import type { Role } from "@/lib/constants";
import { SESSION_DAYS } from "@/lib/constants";

export type SessionPayload = {
  sub: string;
  email: string;
  name: string;
  role: Role;
};

function secret() {
  const value = process.env.JWT_SECRET;
  if (!value) throw new Error("JWT_SECRET is not set");
  return value;
}

export function signSession(payload: SessionPayload) {
  return jwt.sign(payload, secret(), { expiresIn: `${SESSION_DAYS}d` });
}

export function verifySession(token: string): SessionPayload | null {
  try {
    const decoded = jwt.verify(token, secret());
    if (!decoded || typeof decoded === "string") return null;
    const sub = String(decoded.sub || "");
    const email = String((decoded as jwt.JwtPayload).email || "");
    const name = String((decoded as jwt.JwtPayload).name || "");
    const role = (decoded as jwt.JwtPayload).role as Role;
    if (!sub || !email || !role) return null;
    return { sub, email, name, role };
  } catch {
    return null;
  }
}
