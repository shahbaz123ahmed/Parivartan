import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase Service Role client for /admin CRUD & analytics.
 * Never import this module into Client Components.
 */
export function createSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export function getIntegrationDiagnostics() {
  const cloudinaryConfigured = Boolean(
    (process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
  const supabasePublicConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const supabaseAdminConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const razorpayConfigured = Boolean(
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  );
  const adminGateConfigured = Boolean(
    process.env.ADMIN_ACCESS_KEY?.trim() || process.env.ADMIN_EMAILS?.trim()
  );

  return {
    cloudinaryConfigured,
    supabasePublicConfigured,
    supabaseAdminConfigured,
    razorpayConfigured,
    adminGateConfigured,
  };
}
