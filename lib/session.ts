import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { isKnownEmail } from "@/lib/access";

const COOKIE = "reut_session";
/** Mock preview only. The cookie is not an account. */
const SECRET = "reut-mock-session";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  secure: process.env.NODE_ENV === "production",
  maxAge: 60 * 60 * 24 * 30,
};

function sign(email: string): string {
  const body = Buffer.from(email, "utf8").toString("base64url");
  const mac = createHmac("sha256", SECRET).update(body).digest("base64url");
  return `${body}.${mac}`;
}

function unsign(value: string): string | null {
  const dot = value.indexOf(".");
  if (dot <= 0) return null;
  const body = value.slice(0, dot);
  const mac = value.slice(dot + 1);
  const expected = createHmac("sha256", SECRET).update(body).digest("base64url");
  const actualBuf = Buffer.from(mac);
  const expectedBuf = Buffer.from(expected);
  if (actualBuf.length !== expectedBuf.length) return null;
  if (!timingSafeEqual(actualBuf, expectedBuf)) return null;
  const email = Buffer.from(body, "base64url").toString("utf8");
  return isKnownEmail(email) ? email : null;
}

export async function getSessionEmail(): Promise<string | null> {
  const jar = await cookies();
  const value = jar.get(COOKIE)?.value;
  if (!value) return null;
  return unsign(value);
}

export async function setSession(email: string): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE, sign(email), COOKIE_OPTIONS);
}

export async function clearSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}
