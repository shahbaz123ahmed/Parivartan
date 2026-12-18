"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KeyRound, Lock } from "lucide-react";
import { BrandLotusIcon } from "@/components/ui/BrandEmblem";

export default function AdminLoginPage() {
  const router = useRouter();
  const [accessKey, setAccessKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessKey }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to authenticate admin session.");
        setSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while verifying admin credentials.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF4E8] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#FFFBF0] border border-[#CCA888] rounded-sm p-7 sm:p-8">
        <div className="text-center mb-6">
          <BrandLotusIcon className="w-14 h-14 mx-auto mb-2" />
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#A57554]">
            Pariivartan Atelier
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#240F07]">
            Admin Console Access
          </h1>
          <p className="mt-1 text-xs text-[#240F07]/70">
            Enter your server-configured <code className="text-[#500E14]">ADMIN_ACCESS_KEY</code> or sign in with an authorized admin email.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-[#500E14]/10 border border-[#500E14]/35 text-xs text-[#500E14] rounded-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
              Admin Passcode
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#A57554] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Enter ADMIN_ACCESS_KEY"
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 pl-9 pr-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-sm font-medium rounded-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            <Lock className="w-4 h-4 text-[#CCA888]" />
            {submitting ? "Verifying..." : "Unlock Admin Dashboard"}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-[#F2E0CC] flex items-center justify-between text-xs">
          <Link href="/login" className="text-[#500E14] hover:underline">
            Sign in via Supabase Email
          </Link>
          <Link href="/" className="text-[#240F07]/70 hover:text-[#500E14]">
            Back to Store
          </Link>
        </div>
      </div>
    </div>
  );
}
