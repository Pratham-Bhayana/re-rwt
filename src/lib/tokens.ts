import { createHmac, randomBytes, timingSafeEqual } from "crypto";

export function randomToken(bytes = 32) {
  return randomBytes(bytes).toString("hex");
}

export function sha256(value: string) {
  return createHmac("sha256", process.env.JWT_SECRET || "dev").update(value).digest("hex");
}

function secret() {
  return process.env.JWT_SECRET || "dev";
}

export function signUnsubscribe(email: string) {
  const payload = Buffer.from(email.toLowerCase()).toString("base64url");
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function readUnsubscribe(token: string) {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = createHmac("sha256", secret()).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    return Buffer.from(payload, "base64url").toString("utf8");
  } catch {
    return null;
  }
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://risewithtech.com").replace(/\/$/, "");
}
