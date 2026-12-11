import "server-only";
import crypto from "node:crypto";
import { headers } from "next/headers";
import { createServerSupabaseClient } from "@/lib/supabase-server";

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateEntry>();

export async function getClientIp(): Promise<string> {
  try {
    const h = await headers();
    const xff = h.get("x-forwarded-for");
    if (xff) return xff.split(",")[0].trim();
    return h.get("x-real-ip") || "unknown";
  } catch {
    return "unknown";
  }
}

export function isRateLimited(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  if (rateBuckets.size > 2000) {
    for (const [k, entry] of rateBuckets.entries()) {
      if (now > entry.resetAt) rateBuckets.delete(k);
    }
  }

  const current = rateBuckets.get(key);
  if (!current || now > current.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (current.count >= maxRequests) {
    return true;
  }

  current.count += 1;
  return false;
}

export function getTextBeeConfig(): { deviceId: string; apiKey: string } | null {
  const deviceId = process.env.TEXTBEE_DEVICE_ID?.trim();
  const apiKey = process.env.TEXTBEE_API_KEY?.trim();
  if (!deviceId || !apiKey) return null;
  return { deviceId, apiKey };
}

export function getHmacSecret(): string {
  const secret =
    process.env.SESSION_SECRET ||
    process.env.OTP_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.TEXTBEE_API_KEY;
  if (!secret || secret.length < 12) {
    throw new Error("Server signing secret is not configured.");
  }
  return secret;
}

export function generateSixDigitOtp(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export async function requireAuthenticatedUser() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, is_blocked")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.is_blocked) {
    throw new Error("Account is blocked");
  }

  return { supabase, user, profile };
}

export async function requireAdmin() {
  const { supabase, user, profile } = await requireAuthenticatedUser();
  if (profile?.role !== "admin") {
    throw new Error("Forbidden");
  }
  return { supabase, user };
}
