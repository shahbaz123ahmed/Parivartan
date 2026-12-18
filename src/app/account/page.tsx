"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, LogOut, Package, ShoppingBag, User } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useStore } from "@/context/StoreContext";

export default function AccountPage() {
  const router = useRouter();
  const { wishlistIds, cartCount } = useStore();
  const [supabaseReady] = useState(() => Boolean(createSupabaseBrowserClient()));
  const [loading, setLoading] = useState(() => Boolean(createSupabaseBrowserClient()));
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUserEmail(data.user.email ?? null);
        setFullName(
          (data.user.user_metadata?.full_name as string | undefined) ?? null
        );
      }
      setLoading(false);
    });
  }, []);

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUserEmail(null);
    router.push("/login");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-[#240F07]/70">
        Loading your account...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="border-b border-[#CCA888]/40 pb-4 mb-8 flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
            Pariivartan Patron Suite
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
            My Account
          </h1>
        </div>
        {userEmail && (
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#CCA888] text-xs font-medium text-[#240F07] hover:border-[#500E14] rounded-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        )}
      </div>

      {!userEmail ? (
        <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-8 text-center">
          <User className="w-10 h-10 text-[#A57554] mx-auto mb-3 stroke-[1.4]" />
          <h2 className="font-serif text-2xl font-semibold text-[#240F07]">
            Sign in to Your Pariivartan Account
          </h2>
          <p className="mt-2 text-sm text-[#240F07]/75 max-w-md mx-auto">
            {supabaseReady
              ? "Sign in to view past orders, manage saved delivery addresses, and sync your trousseau wishlist."
              : "Supabase credentials are not configured yet. You can still browse collections, manage your local bag, and save sarees to your wishlist."}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/login"
              className="px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm hover:bg-[#3B090E]"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-6 py-2.5 border border-[#500E14] text-[#500E14] text-sm font-medium rounded-sm hover:bg-[#FAEAD9]"
            >
              Create Account
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 mb-8">
          <p className="text-xs uppercase tracking-wider text-[#A57554]">
            Signed In Patron
          </p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#240F07]">
            {fullName || "Valued Patron"}
          </p>
          <p className="text-sm text-[#240F07]/75">{userEmail}</p>
        </div>
      )}

      {/* Quick Account Links */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/account/orders"
          className="p-5 bg-[#FFFBF0] border border-[#CCA888]/50 hover:border-[#500E14] rounded-sm transition-colors"
        >
          <Package className="w-6 h-6 text-[#500E14] mb-2 stroke-[1.5]" />
          <h3 className="font-serif text-xl font-semibold text-[#240F07]">
            My Orders
          </h3>
          <p className="mt-1 text-xs text-[#240F07]/70">
            View order history and delivery status
          </p>
        </Link>

        <Link
          href="/wishlist"
          className="p-5 bg-[#FFFBF0] border border-[#CCA888]/50 hover:border-[#500E14] rounded-sm transition-colors"
        >
          <Heart className="w-6 h-6 text-[#500E14] mb-2 stroke-[1.5]" />
          <h3 className="font-serif text-xl font-semibold text-[#240F07]">
            Wishlist ({wishlistIds.length})
          </h3>
          <p className="mt-1 text-xs text-[#240F07]/70">
            Review your saved sarees
          </p>
        </Link>

        <Link
          href="/cart"
          className="p-5 bg-[#FFFBF0] border border-[#CCA888]/50 hover:border-[#500E14] rounded-sm transition-colors"
        >
          <ShoppingBag className="w-6 h-6 text-[#500E14] mb-2 stroke-[1.5]" />
          <h3 className="font-serif text-xl font-semibold text-[#240F07]">
            Shopping Bag ({cartCount})
          </h3>
          <p className="mt-1 text-xs text-[#240F07]/70">
            Complete your saree purchase
          </p>
        </Link>
      </div>
    </div>
  );
}
