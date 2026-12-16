"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Shield } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface Diagnostics {
  cloudinaryConfigured: boolean;
  supabasePublicConfigured: boolean;
  supabaseAdminConfigured: boolean;
  razorpayConfigured: boolean;
  adminGateConfigured: boolean;
}

export default function AdminSettingsPage() {
  const [diag, setDiag] = useState<Diagnostics | null>(null);

  useEffect(() => {
    fetch("/api/admin/session")
      .then((res) => res.json())
      .then((data) => setDiag(data.diagnostics ?? null));
  }, []);

  const items = diag
    ? [
        {
          name: "Cloudinary Product Upload",
          ok: diag.cloudinaryConfigured,
          vars: [
            "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
            "CLOUDINARY_CLOUD_NAME",
            "CLOUDINARY_API_KEY",
            "CLOUDINARY_API_SECRET",
          ],
          desc: "Enables drag-and-drop direct signed uploads for saree product images in /admin/products/new.",
        },
        {
          name: "Supabase Catalog & Orders Database",
          ok: diag.supabaseAdminConfigured && diag.supabasePublicConfigured,
          vars: [
            "NEXT_PUBLIC_SUPABASE_URL",
            "NEXT_PUBLIC_SUPABASE_ANON_KEY",
            "SUPABASE_SERVICE_ROLE_KEY",
          ],
          desc: "Persists products, Cloudinary image metadata, variants, orders, reviews, and newsletter subscribers.",
        },
        {
          name: "Razorpay Server-Verified Payments",
          ok: diag.razorpayConfigured,
          vars: ["NEXT_PUBLIC_RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET"],
          desc: "Enables live UPI, card, and netbanking checkout with HMAC-SHA256 verification.",
        },
        {
          name: "Admin Console Protection",
          ok: diag.adminGateConfigured,
          vars: ["ADMIN_ACCESS_KEY", "ADMIN_EMAILS"],
          desc: "Secures /admin and /api/admin/* in production with signed HTTP-only cookies or Supabase admin emails.",
        },
      ]
    : [];

  return (
    <AdminShell
      title="Integrations & Setup"
      subtitle="Verify environment credentials for Cloudinary, Supabase, Razorpay, and Admin security"
    >
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.name}
            className="bg-[#FFFBF0] border border-[#CCA888]/55 rounded-sm p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                {item.ok ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3C6A36]" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-[#A57554]" />
                )}
                <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                  {item.name}
                </h2>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-[#240F07]/75">
                {item.desc}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.vars.map((v) => (
                  <code
                    key={v}
                    className="px-2 py-0.5 bg-[#FAEAD9] border border-[#CCA888]/50 text-[11px] text-[#500E14] rounded-sm"
                  >
                    {v}
                  </code>
                ))}
              </div>
            </div>

            <span
              className={`px-3 py-1 text-xs font-semibold rounded-sm shrink-0 ${
                item.ok
                  ? "bg-[#3C6A36]/10 text-[#3C6A36]"
                  : "bg-[#FAEAD9] text-[#A57554]"
              }`}
            >
              {item.ok ? "Connected" : "Not Configured"}
            </span>
          </div>
        ))}

        <div className="p-5 bg-[#500E14] text-[#FFFBF0] rounded-sm flex items-start gap-3">
          <Shield className="w-5 h-5 text-[#CCA888] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#FAEAD9]/90 leading-relaxed">
            <strong className="text-[#FFFBF0]">Security Note:</strong> Never prefix{" "}
            <code>CLOUDINARY_API_SECRET</code>, <code>SUPABASE_SERVICE_ROLE_KEY</code>,{" "}
            <code>RAZORPAY_KEY_SECRET</code>, or <code>ADMIN_ACCESS_KEY</code> with{" "}
            <code>NEXT_PUBLIC_</code>. All of them remain strictly server-side.
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
