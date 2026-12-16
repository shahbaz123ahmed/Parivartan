import "server-only";
import crypto from "crypto";
import { cookies } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const ADMIN_COOKIE_NAME = "parivartan_admin_session";

function getSigningSecret(): string | null {
  const key = process.env.ADMIN_ACCESS_KEY?.trim();
  return key && key.length > 0 ? key : null;
}

export function signAdminToken(secret: string): string {
  const payload = "parivartan-admin-v1";
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string, secret: string): boolean {
  const expected = signAdminToken(secret);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export interface AdminSessionResult {
  authorized: boolean;
  mode: "authenticated" | "local_unconfigured" | "denied";
  actor?: string;
}

/**
 * Checks whether the current request is authorized for /admin operations.
 * - If ADMIN_ACCESS_KEY is configured, validates the HMAC-signed HTTP-only cookie.
 * - If ADMIN_EMAILS or Supabase profiles.role='admin' is present, checks Supabase Auth user.
 * - In local development only (when neither ADMIN_ACCESS_KEY nor ADMIN_EMAILS is configured),
 *   returns local_unconfigured so the developer can preview & set up keys without being locked out.
 */
export async function getAdminSession(): Promise<AdminSessionResult> {
  const accessKey = getSigningSecret();
  const adminEmailsRaw = process.env.ADMIN_EMAILS?.trim() || "";
  const allowedEmails = adminEmailsRaw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  // 1. Check signed passcode cookie
  if (accessKey) {
    const cookieStore = await cookies();
    const cookieVal = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (cookieVal && verifyAdminToken(cookieVal, accessKey)) {
      return { authorized: true, mode: "authenticated", actor: "Admin Passcode" };
    }
  }

  // 2. Check Supabase authenticated user
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user?.email) {
      const emailLower = user.email.toLowerCase();
      if (allowedEmails.includes(emailLower)) {
        return { authorized: true, mode: "authenticated", actor: user.email };
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();
      if (profile?.role === "admin") {
        return { authorized: true, mode: "authenticated", actor: user.email };
      }
    }
  }

  // 3. Local dev unconfigured fallback vs production gate
  const hasExplicitGate = Boolean(accessKey || allowedEmails.length > 0);
  if (!hasExplicitGate && process.env.NODE_ENV !== "production") {
    return {
      authorized: true,
      mode: "local_unconfigured",
      actor: "Local Dev Preview",
    };
  }

  return { authorized: false, mode: "denied" };
}
