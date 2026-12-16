"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function WishlistPage() {
  const { wishlistIds, hydrated } = useStore();
  const wishlistedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  if (!hydrated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-[#240F07]/70">
        Loading your wishlist...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="border-b border-[#CCA888]/40 pb-4 mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
            Saved Trousseau
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
            My Wishlist
          </h1>
        </div>
        <span className="text-sm text-[#240F07]/70">
          {wishlistedProducts.length} saved
        </span>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-12 text-center">
          <Heart className="w-11 h-11 text-[#A57554] mx-auto mb-3 stroke-[1.4]" />
          <h2 className="font-serif text-2xl font-semibold text-[#240F07]">
            No Sarees Saved Yet
          </h2>
          <p className="mt-2 text-sm text-[#240F07]/70 max-w-md mx-auto">
            Tap the heart icon on any saree to curate your personal bridal or festive shortlist.
          </p>
          <Link
            href="/collections"
            className="mt-6 inline-flex items-center gap-2 px-7 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm hover:bg-[#3B090E]"
          >
            Explore Sarees
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {wishlistedProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
