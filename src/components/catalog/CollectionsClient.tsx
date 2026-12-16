"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORIES, FABRICS, OCCASIONS } from "@/data/catalog";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const PRICE_RANGES = [
  { id: "all", label: "All Prices", min: undefined, max: undefined },
  { id: "under-3500", label: "Under ₹3,500", min: 0, max: 3500 },
  { id: "3500-6000", label: "₹3,500 – ₹6,000", min: 3500, max: 6000 },
  { id: "above-6000", label: "Above ₹6,000", min: 6000, max: 999999 },
];

const COLOUR_OPTIONS = [
  { name: "Burgundy", hex: "#500E14" },
  { name: "Emerald", hex: "#1B4D3E" },
  { name: "Rose", hex: "#C96A7E" },
  { name: "Navy", hex: "#18223A" },
  { name: "Ivory", hex: "#EADBC8" },
  { name: "Bronze", hex: "#A57554" },
  { name: "Plum", hex: "#551B3A" },
];

export function CollectionsClient({
  allProducts,
}: {
  allProducts: Product[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [selectedFabric, setSelectedFabric] = useState(
    searchParams.get("fabric") || "all"
  );
  const [selectedOccasion, setSelectedOccasion] = useState(
    searchParams.get("occasion") || "all"
  );
  const [selectedColor, setSelectedColor] = useState(
    searchParams.get("color") || "all"
  );
  const [selectedPriceId, setSelectedPriceId] = useState("all");
  const [sortBy, setSortBy] = useState<
    "popularity" | "newest" | "price-asc" | "price-desc"
  >((searchParams.get("sort") as "popularity" | "newest" | "price-asc" | "price-desc") || "popularity");
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || ""
  );
  const [visibleCount, setVisibleCount] = useState(8);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const activePriceRange =
    PRICE_RANGES.find((r) => r.id === selectedPriceId) ?? PRICE_RANGES[0];

  const filteredProducts = useMemo(() => {
    let list = [...allProducts];

    if (selectedCategory !== "all") {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }
    if (selectedFabric !== "all") {
      list = list.filter(
        (p) => p.fabric.toLowerCase() === selectedFabric.toLowerCase()
      );
    }
    if (selectedOccasion !== "all") {
      list = list.filter((p) =>
        p.occasions.includes(selectedOccasion.toLowerCase())
      );
    }
    if (selectedColor !== "all") {
      list = list.filter((p) =>
        p.colorName.toLowerCase().includes(selectedColor.toLowerCase())
      );
    }
    if (activePriceRange.min !== undefined && activePriceRange.max !== undefined) {
      list = list.filter(
        (p) =>
          p.price >= activePriceRange.min! && p.price <= activePriceRange.max!
      );
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.colorName.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "popularity":
      default:
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return list;
  }, [
    allProducts,
    selectedCategory,
    selectedFabric,
    selectedOccasion,
    selectedColor,
    activePriceRange,
    searchQuery,
    sortBy,
  ]);

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSelectedFabric("all");
    setSelectedOccasion("all");
    setSelectedColor("all");
    setSelectedPriceId("all");
    setSearchQuery("");
    setSortBy("popularity");
    router.replace("/collections");
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedFabric !== "all" ||
    selectedOccasion !== "all" ||
    selectedColor !== "all" ||
    selectedPriceId !== "all" ||
    searchQuery.trim().length > 0;

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const FilterPanel = (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#240F07] pb-2 border-b border-[#CCA888]/40">
          Category
        </h3>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "block w-full text-left text-sm py-1 px-2 rounded-sm transition-colors",
              selectedCategory === "all"
                ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
            )}
          >
            All Sarees
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={cn(
                "block w-full text-left text-sm py-1 px-2 rounded-sm transition-colors",
                selectedCategory === cat.slug
                  ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                  : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#240F07] pb-2 border-b border-[#CCA888]/40">
          Occasion
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedOccasion("all")}
            className={cn(
              "px-2.5 py-1 text-xs rounded-sm border transition-colors",
              selectedOccasion === "all"
                ? "bg-[#500E14] text-[#FFFBF0] border-[#500E14]"
                : "bg-[#FFFBF0] text-[#240F07] border-[#CCA888]/50 hover:border-[#500E14]"
            )}
          >
            All
          </button>
          {OCCASIONS.map((occ) => (
            <button
              key={occ.id}
              type="button"
              onClick={() => setSelectedOccasion(occ.slug)}
              className={cn(
                "px-2.5 py-1 text-xs rounded-sm border transition-colors",
                selectedOccasion === occ.slug
                  ? "bg-[#500E14] text-[#FFFBF0] border-[#500E14]"
                  : "bg-[#FFFBF0] text-[#240F07] border-[#CCA888]/50 hover:border-[#500E14]"
              )}
            >
              {occ.name}
            </button>
          ))}
        </div>
      </div>

      {/* Fabric */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#240F07] pb-2 border-b border-[#CCA888]/40">
          Fabric
        </h3>
        <div className="mt-3 space-y-1.5 max-h-48 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => setSelectedFabric("all")}
            className={cn(
              "block w-full text-left text-xs py-1 px-2 rounded-sm transition-colors",
              selectedFabric === "all"
                ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
            )}
          >
            All Fabrics
          </button>
          {FABRICS.map((fabric) => (
            <button
              key={fabric}
              type="button"
              onClick={() => setSelectedFabric(fabric)}
              className={cn(
                "block w-full text-left text-xs py-1 px-2 rounded-sm transition-colors",
                selectedFabric === fabric
                  ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                  : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
              )}
            >
              {fabric}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#240F07] pb-2 border-b border-[#CCA888]/40">
          Price Range
        </h3>
        <div className="mt-3 space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => setSelectedPriceId(range.id)}
              className={cn(
                "block w-full text-left text-xs py-1.5 px-2 rounded-sm transition-colors",
                selectedPriceId === range.id
                  ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                  : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
              )}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Colour */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#240F07] pb-2 border-b border-[#CCA888]/40">
          Colour
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedColor("all")}
            className={cn(
              "px-2.5 py-1 text-xs rounded-sm border",
              selectedColor === "all"
                ? "bg-[#500E14] text-[#FFFBF0] border-[#500E14]"
                : "bg-[#FFFBF0] text-[#240F07] border-[#CCA888]/50"
            )}
          >
            All
          </button>
          {COLOUR_OPTIONS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setSelectedColor(c.name)}
              title={c.name}
              className={cn(
                "flex items-center gap-1.5 px-2 py-1 text-xs rounded-sm border transition-colors",
                selectedColor.toLowerCase() === c.name.toLowerCase()
                  ? "border-[#500E14] bg-[#FAEAD9] font-medium"
                  : "border-[#CCA888]/50 bg-[#FFFBF0]"
              )}
            >
              <span
                className="w-3 h-3 rounded-full border border-[#240F07]/20"
                style={{ backgroundColor: c.hex }}
              />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full py-2 text-xs font-medium text-[#500E14] border border-[#500E14] rounded-sm hover:bg-[#500E14] hover:text-[#FFFBF0] transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Page Header */}
      <div className="border-b border-[#CCA888]/40 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
            Parivartan Handloom Archive
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
            {selectedCategory !== "all"
              ? CATEGORIES.find((c) => c.slug === selectedCategory)?.name ||
                "Saree Collection"
              : "Luxury Sarees Collection"}
          </h1>
          <p className="mt-1.5 text-sm text-[#240F07]/70">
            Showing {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "saree" : "sarees"}
            {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ""}
          </p>
        </div>

        {/* Controls: Mobile Filter Button + Sort */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-[#FFFBF0] border border-[#CCA888] text-sm text-[#240F07] rounded-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#500E14]" />
            Filters
          </button>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-select"
              className="text-xs uppercase tracking-wider text-[#240F07]/70 hidden sm:inline"
            >
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as
                    | "popularity"
                    | "newest"
                    | "price-asc"
                    | "price-desc"
                )
              }
              className="bg-[#FFFBF0] border border-[#CCA888]/70 text-sm text-[#240F07] px-3 py-2 rounded-sm focus:outline-none focus:border-[#500E14]"
            >
              <option value="popularity">Popularity</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-[#FFFBF0] border border-[#CCA888]/40 rounded-sm p-5 h-fit">
          {FilterPanel}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-[#FFFBF0] border border-[#CCA888]/40 rounded-sm p-10 text-center">
              <p className="font-serif text-2xl font-semibold text-[#240F07]">
                No sarees match your current selection
              </p>
              <p className="mt-2 text-sm text-[#240F07]/70">
                Try clearing a filter or exploring our complete collection of handloom weaves.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm hover:bg-[#3B090E]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5">
                {visibleProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="px-8 py-2.5 border border-[#500E14] text-[#500E14] hover:bg-[#500E14] hover:text-[#FFFBF0] text-sm font-medium rounded-sm transition-colors"
                  >
                    Load More Sarees ({filteredProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#240F07]/50 z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 left-0 w-[85%] max-w-xs bg-[#FBF4E8] border-r border-[#CCA888]/60 z-50 flex flex-col lg:hidden"
            >
              <div className="px-5 py-4 bg-[#FAEAD9] border-b border-[#CCA888]/40 flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                  Filter Sarees
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="p-1 text-[#240F07]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{FilterPanel}</div>
              <div className="p-4 border-t border-[#CCA888]/40 bg-[#FFFBF0]">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm"
                >
                  Show {filteredProducts.length} Sarees
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
