"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/utils";

export function SearchOverlay() {
  const router = useRouter();
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) closeSearch();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q) ||
        p.occasions.some((occ) => occ.includes(q))
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    router.push(
      trimmed
        ? `/collections?search=${encodeURIComponent(trimmed)}`
        : "/collections"
    );
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#240F07]/50 z-50"
          />
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-0 z-50 bg-[#FBF4E8] border-b border-[#CCA888]/60 shadow-sm"
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-3 border-b border-[#500E14]/40 pb-3"
              >
                <Search className="w-5 h-5 text-[#500E14] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Banarasi, Kanjivaram, Bridal, Emerald, Organza..."
                  className="flex-1 bg-transparent text-base sm:text-lg text-[#240F07] placeholder:text-[#240F07]/45 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs text-[#A57554] hover:text-[#500E14]"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#500E14] text-[#FFFBF0] text-xs font-medium tracking-wide rounded-sm hover:bg-[#3B090E]"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-1.5 text-[#240F07] hover:text-[#500E14]"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {/* Popular quick links */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase tracking-wider text-[#A57554] mr-1">
                  Trending:
                </span>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/collections?category=${cat.slug}`}
                    onClick={closeSearch}
                    className="px-2.5 py-1 text-xs bg-[#FAEAD9] border border-[#CCA888]/50 text-[#240F07] hover:border-[#500E14] rounded-sm transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              {/* Search Suggestions */}
              <div className="mt-5">
                <p className="text-xs uppercase tracking-wider text-[#240F07]/60 mb-3">
                  {query.trim() ? "Matching Sarees" : "Curated Suggestions"}
                </p>
                {suggestions.length === 0 ? (
                  <p className="text-sm text-[#240F07]/70 py-4">
                    No sarees matched &ldquo;{query}&rdquo;. Try searching by fabric like Katan Silk, Kanjivaram, or Chanderi.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {suggestions.map((item) => (
                      <Link
                        key={item.id}
                        href={`/products/${item.slug}`}
                        onClick={closeSearch}
                        className="flex items-center gap-3 p-2 bg-[#FFFBF0] border border-[#CCA888]/35 hover:border-[#500E14]/50 rounded-sm transition-colors"
                      >
                        <div className="w-14 h-16 shrink-0 rounded-sm overflow-hidden bg-[#F2E0CC]">
                          <LuxuryImage
                            asset={item.images[0]}
                            className="w-full h-full"
                            compactPlaceholder
                            sizes="56px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-sm font-semibold text-[#240F07] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#240F07]/65 truncate">
                            {item.fabric}
                          </p>
                          <p className="text-xs font-bold text-[#500E14] mt-0.5">
                            {formatINR(item.price)}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#CCA888] shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
