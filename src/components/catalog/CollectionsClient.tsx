"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORIES, OCCASIONS } from "@/data/catalog";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

type SortOption =
  | "popularity"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "discount-desc";

type AvailabilityOption = "all" | "in-stock" | "low-stock";

const PRICE_RANGES = [
  { id: "all", label: "All Prices", min: undefined, max: undefined },
  { id: "under-3500", label: "Under ₹3,500", min: 0, max: 3500 },
  { id: "3500-6000", label: "₹3,500 – ₹6,000", min: 3500, max: 6000 },
  { id: "6000-10000", label: "₹6,000 – ₹10,000", min: 6000, max: 10000 },
  { id: "above-10000", label: "Above ₹10,000", min: 10000, max: 999999 },
];

const COLOUR_SWATCHES = [
  { name: "Burgundy", match: ["burgundy", "crimson", "wine"], hex: "#500E14" },
  { name: "Emerald", match: ["emerald", "green"], hex: "#1B4D3E" },
  { name: "Rose", match: ["rose", "pink"], hex: "#C96A7E" },
  { name: "Navy", match: ["navy", "blue"], hex: "#18223A" },
  { name: "Ivory", match: ["ivory", "cream", "beige"], hex: "#EADBC8" },
  { name: "Bronze", match: ["bronze", "gold"], hex: "#A57554" },
  { name: "Plum", match: ["plum", "purple"], hex: "#551B3A" },
];

function FilterAccordion({
  title,
  activeCount = 0,
  defaultOpen = true,
  children,
}: {
  title: string;
  activeCount?: number;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#CCA888]/35 pb-4 last:border-b-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-1 text-left group"
      >
        <div className="flex items-center gap-2">
          <span className="font-serif text-[17px] font-semibold text-[#240F07] group-hover:text-[#500E14] transition-colors">
            {title}
          </span>
          {activeCount > 0 && (
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#500E14] text-[#FFFBF0] text-[10px] font-semibold inline-flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-[#A57554] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-2.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CollectionsClient({
  allProducts,
}: {
  allProducts: Product[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Derive URL-driven values so Navbar dropdown navigation updates immediately
  const urlCategory = searchParams.get("category") || "all";
  const urlFabric = searchParams.get("fabric") || "all";
  const urlOccasion = searchParams.get("occasion") || "all";
  const urlColor = searchParams.get("color") || "all";
  const urlMaxPrice = searchParams.get("maxPrice");
  const urlSort = (searchParams.get("sort") as SortOption) || "popularity";
  const urlSearch = searchParams.get("search") || "";

  const [selectedWeave, setSelectedWeave] = useState("all");
  const [selectedWork, setSelectedWork] = useState("all");
  const [selectedAvailability, setSelectedAvailability] =
    useState<AvailabilityOption>("all");
  const [localPriceId, setLocalPriceId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(9);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const selectedPriceId =
    localPriceId ??
    (urlMaxPrice === "3500" ? "under-3500" : "all");

  const activePriceRange =
    PRICE_RANGES.find((r) => r.id === selectedPriceId) ?? PRICE_RANGES[0];

  // Helper to update URL search params cleanly without losing other active filters
  const updateUrlParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    if (key !== "maxPrice" && localPriceId === null && urlMaxPrice) {
      params.set("maxPrice", urlMaxPrice);
    }
    const qs = params.toString();
    router.replace(qs ? `/collections?${qs}` : "/collections", { scroll: false });
  };

  // Base products scoped by the selected category (so filter counts reflect actual collection)
  const categoryScopedProducts = useMemo(() => {
    if (urlCategory === "all") return allProducts;
    return allProducts.filter((p) => p.categorySlug === urlCategory);
  }, [allProducts, urlCategory]);

  // Real dynamic options & counts derived from actual product data
  const fabricOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of categoryScopedProducts) {
      map.set(p.fabric, (map.get(p.fabric) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [categoryScopedProducts]);

  const weaveOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of categoryScopedProducts) {
      if (p.weave) {
        map.set(p.weave, (map.get(p.weave) ?? 0) + 1);
      }
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [categoryScopedProducts]);

  const workOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of categoryScopedProducts) {
      if (p.work) {
        map.set(p.work, (map.get(p.work) ?? 0) + 1);
      }
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [categoryScopedProducts]);

  const colorOptions = useMemo(() => {
    return COLOUR_SWATCHES.map((swatch) => {
      const count = categoryScopedProducts.filter((p) =>
        swatch.match.some((m) => p.colorName.toLowerCase().includes(m))
      ).length;
      return { ...swatch, count };
    }).filter((c) => c.count > 0);
  }, [categoryScopedProducts]);

  const occasionOptions = useMemo(() => {
    return OCCASIONS.map((occ) => ({
      slug: occ.slug,
      name: occ.name,
      count: categoryScopedProducts.filter((p) =>
        p.occasions.includes(occ.slug)
      ).length,
    })).filter((o) => o.count > 0);
  }, [categoryScopedProducts]);

  const priceRangeCounts = useMemo(() => {
    return PRICE_RANGES.map((range) => {
      const count =
        range.min === undefined || range.max === undefined
          ? categoryScopedProducts.length
          : categoryScopedProducts.filter(
            (p) => p.price >= range.min! && p.price <= range.max!
          ).length;
      return { ...range, count };
    });
  }, [categoryScopedProducts]);

  const availabilityCounts = useMemo(() => {
    const inStock = categoryScopedProducts.filter((p) => p.stock > 0).length;
    const lowStock = categoryScopedProducts.filter(
      (p) => p.stock > 0 && p.stock <= 7
    ).length;
    return {
      all: categoryScopedProducts.length,
      inStock,
      lowStock,
    };
  }, [categoryScopedProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...categoryScopedProducts];

    if (urlFabric !== "all") {
      list = list.filter(
        (p) => p.fabric.toLowerCase() === urlFabric.toLowerCase()
      );
    }
    if (selectedWeave !== "all") {
      list = list.filter(
        (p) => (p.weave || "").toLowerCase() === selectedWeave.toLowerCase()
      );
    }
    if (selectedWork !== "all") {
      list = list.filter(
        (p) => (p.work || "").toLowerCase() === selectedWork.toLowerCase()
      );
    }
    if (urlOccasion !== "all") {
      list = list.filter((p) =>
        p.occasions.includes(urlOccasion.toLowerCase())
      );
    }
    if (urlColor !== "all") {
      const swatch = COLOUR_SWATCHES.find(
        (c) => c.name.toLowerCase() === urlColor.toLowerCase()
      );
      list = list.filter((p) => {
        const cLower = p.colorName.toLowerCase();
        if (swatch) return swatch.match.some((m) => cLower.includes(m));
        return cLower.includes(urlColor.toLowerCase());
      });
    }
    if (activePriceRange.min !== undefined && activePriceRange.max !== undefined) {
      list = list.filter(
        (p) =>
          p.price >= activePriceRange.min! && p.price <= activePriceRange.max!
      );
    }
    if (selectedAvailability === "in-stock") {
      list = list.filter((p) => p.stock > 0);
    } else if (selectedAvailability === "low-stock") {
      list = list.filter((p) => p.stock > 0 && p.stock <= 7);
    }
    if (urlSearch.trim()) {
      const q = urlSearch.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          (p.weave || "").toLowerCase().includes(q) ||
          (p.work || "").toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.colorName.toLowerCase().includes(q)
      );
    }

    switch (urlSort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "discount-desc":
        list.sort((a, b) => b.discountPercent - a.discountPercent);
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
    categoryScopedProducts,
    urlFabric,
    selectedWeave,
    selectedWork,
    urlOccasion,
    urlColor,
    activePriceRange,
    selectedAvailability,
    urlSearch,
    urlSort,
  ]);

  const clearAllFilters = () => {
    setSelectedWeave("all");
    setSelectedWork("all");
    setSelectedAvailability("all");
    setLocalPriceId("all");
    router.replace("/collections", { scroll: false });
  };

  // Active filter chips for clear visibility
  const activeChips: Array<{ id: string; label: string; onRemove: () => void }> =
    [];

  if (urlCategory !== "all") {
    const catName =
      CATEGORIES.find((c) => c.slug === urlCategory)?.name || urlCategory;
    activeChips.push({
      id: "category",
      label: `Collection: ${catName}`,
      onRemove: () => updateUrlParam("category", null),
    });
  }
  if (urlFabric !== "all") {
    activeChips.push({
      id: "fabric",
      label: `Fabric: ${urlFabric}`,
      onRemove: () => updateUrlParam("fabric", null),
    });
  }
  if (selectedPriceId !== "all") {
    activeChips.push({
      id: "price",
      label: `Price: ${activePriceRange.label}`,
      onRemove: () => {
        setLocalPriceId("all");
        updateUrlParam("maxPrice", null);
      },
    });
  }
  if (urlColor !== "all") {
    activeChips.push({
      id: "color",
      label: `Colour: ${urlColor}`,
      onRemove: () => updateUrlParam("color", null),
    });
  }
  if (selectedWeave !== "all") {
    activeChips.push({
      id: "weave",
      label: `Weave: ${selectedWeave}`,
      onRemove: () => setSelectedWeave("all"),
    });
  }
  if (selectedWork !== "all") {
    activeChips.push({
      id: "work",
      label: `Work: ${selectedWork}`,
      onRemove: () => setSelectedWork("all"),
    });
  }
  if (urlOccasion !== "all") {
    const occName =
      OCCASIONS.find((o) => o.slug === urlOccasion)?.name || urlOccasion;
    activeChips.push({
      id: "occasion",
      label: `Occasion: ${occName}`,
      onRemove: () => updateUrlParam("occasion", null),
    });
  }
  if (selectedAvailability !== "all") {
    activeChips.push({
      id: "availability",
      label:
        selectedAvailability === "in-stock"
          ? "In Stock Only"
          : "Limited Stock (≤ 7)",
      onRemove: () => setSelectedAvailability("all"),
    });
  }
  if (urlSearch.trim()) {
    activeChips.push({
      id: "search",
      label: `Search: "${urlSearch.trim()}"`,
      onRemove: () => updateUrlParam("search", null),
    });
  }

  const sidebarActiveCount =
    (urlFabric !== "all" ? 1 : 0) +
    (selectedPriceId !== "all" ? 1 : 0) +
    (urlColor !== "all" ? 1 : 0) +
    (selectedWeave !== "all" ? 1 : 0) +
    (selectedWork !== "all" ? 1 : 0) +
    (urlOccasion !== "all" ? 1 : 0) +
    (selectedAvailability !== "all" ? 1 : 0);

  const activeCategoryName =
    urlCategory !== "all"
      ? CATEGORIES.find((c) => c.slug === urlCategory)?.name || "Saree Collection"
      : "All Sarees";

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const FilterPanel = (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#CCA888]/45 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#500E14]" />
          <span className="font-serif text-xl font-semibold text-[#240F07]">
            Filters
          </span>
          {sidebarActiveCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-[#500E14] text-[#FFFBF0] text-[11px] font-semibold">
              {sidebarActiveCount}
            </span>
          )}
        </div>
        {activeChips.length > 0 && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-medium text-[#500E14] hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* 1. Fabric */}
      <FilterAccordion
        title="Fabric"
        activeCount={urlFabric !== "all" ? 1 : 0}
        defaultOpen
      >
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => updateUrlParam("fabric", null)}
            className={cn(
              "w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded-sm transition-colors",
              urlFabric === "all"
                ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
            )}
          >
            <span>All Fabrics</span>
            <span className="opacity-75">{categoryScopedProducts.length}</span>
          </button>
          {fabricOptions.map((fab) => (
            <button
              key={fab.name}
              type="button"
              onClick={() =>
                updateUrlParam(
                  "fabric",
                  urlFabric === fab.name ? null : fab.name
                )
              }
              className={cn(
                "w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded-sm transition-colors",
                urlFabric.toLowerCase() === fab.name.toLowerCase()
                  ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                  : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
              )}
            >
              <span className="truncate text-left">{fab.name}</span>
              <span className="opacity-75 shrink-0 ml-2">{fab.count}</span>
            </button>
          ))}
        </div>
      </FilterAccordion>

      {/* 2. Price Range */}
      <FilterAccordion
        title="Price Range"
        activeCount={selectedPriceId !== "all" ? 1 : 0}
        defaultOpen
      >
        <div className="space-y-1">
          {priceRangeCounts.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => {
                const next = selectedPriceId === range.id ? "all" : range.id;
                setLocalPriceId(next);
                if (next === "all") updateUrlParam("maxPrice", null);
              }}
              className={cn(
                "w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded-sm transition-colors",
                selectedPriceId === range.id
                  ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                  : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
              )}
            >
              <span>{range.label}</span>
              <span className="opacity-75">{range.count}</span>
            </button>
          ))}
        </div>
      </FilterAccordion>

      {/* 3. Colour */}
      <FilterAccordion
        title="Colour"
        activeCount={urlColor !== "all" ? 1 : 0}
        defaultOpen
      >
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => updateUrlParam("color", null)}
            className={cn(
              "px-2.5 py-1 text-xs rounded-sm border transition-colors",
              urlColor === "all"
                ? "bg-[#500E14] text-[#FFFBF0] border-[#500E14]"
                : "bg-[#FFFBF0] text-[#240F07] border-[#CCA888]/50 hover:border-[#500E14]"
            )}
          >
            All
          </button>
          {colorOptions.map((c) => {
            const active = urlColor.toLowerCase() === c.name.toLowerCase();
            return (
              <button
                key={c.name}
                type="button"
                onClick={() =>
                  updateUrlParam("color", active ? null : c.name)
                }
                className={cn(
                  "flex items-center gap-1.5 px-2 py-1 text-xs rounded-sm border transition-colors",
                  active
                    ? "border-[#500E14] bg-[#FAEAD9] font-semibold text-[#500E14]"
                    : "border-[#CCA888]/50 bg-[#FFFBF0] text-[#240F07] hover:border-[#500E14]"
                )}
              >
                <span
                  className="w-3 h-3 rounded-full border border-[#240F07]/20"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
                <span className="text-[10px] opacity-65">({c.count})</span>
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* 4. Weave */}
      {weaveOptions.length > 0 && (
        <FilterAccordion
          title="Weave"
          activeCount={selectedWeave !== "all" ? 1 : 0}
          defaultOpen={false}
        >
          <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
            {weaveOptions.map((w) => {
              const active = selectedWeave === w.name;
              return (
                <button
                  key={w.name}
                  type="button"
                  onClick={() => setSelectedWeave(active ? "all" : w.name)}
                  className={cn(
                    "w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded-sm transition-colors",
                    active
                      ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                      : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
                  )}
                >
                  <span className="truncate text-left">{w.name}</span>
                  <span className="opacity-75 shrink-0 ml-2">{w.count}</span>
                </button>
              );
            })}
          </div>
        </FilterAccordion>
      )}

      {/* 5. Work */}
      {workOptions.length > 0 && (
        <FilterAccordion
          title="Work & Craft"
          activeCount={selectedWork !== "all" ? 1 : 0}
          defaultOpen={false}
        >
          <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
            {workOptions.map((w) => {
              const active = selectedWork === w.name;
              return (
                <button
                  key={w.name}
                  type="button"
                  onClick={() => setSelectedWork(active ? "all" : w.name)}
                  className={cn(
                    "w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded-sm transition-colors",
                    active
                      ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                      : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
                  )}
                >
                  <span className="truncate text-left">{w.name}</span>
                  <span className="opacity-75 shrink-0 ml-2">{w.count}</span>
                </button>
              );
            })}
          </div>
        </FilterAccordion>
      )}

      {/* 6. Occasion */}
      <FilterAccordion
        title="Occasion"
        activeCount={urlOccasion !== "all" ? 1 : 0}
        defaultOpen={false}
      >
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => updateUrlParam("occasion", null)}
            className={cn(
              "px-2.5 py-1 text-xs rounded-sm border transition-colors",
              urlOccasion === "all"
                ? "bg-[#500E14] text-[#FFFBF0] border-[#500E14]"
                : "bg-[#FFFBF0] text-[#240F07] border-[#CCA888]/50 hover:border-[#500E14]"
            )}
          >
            All
          </button>
          {occasionOptions.map((occ) => {
            const active = urlOccasion === occ.slug;
            return (
              <button
                key={occ.slug}
                type="button"
                onClick={() =>
                  updateUrlParam("occasion", active ? null : occ.slug)
                }
                className={cn(
                  "px-2.5 py-1 text-xs rounded-sm border transition-colors",
                  active
                    ? "bg-[#500E14] text-[#FFFBF0] border-[#500E14]"
                    : "bg-[#FFFBF0] text-[#240F07] border-[#CCA888]/50 hover:border-[#500E14]"
                )}
              >
                {occ.name} ({occ.count})
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* 7. Availability */}
      <FilterAccordion
        title="Availability"
        activeCount={selectedAvailability !== "all" ? 1 : 0}
        defaultOpen={false}
      >
        <div className="space-y-1">
          {[
            { id: "all", label: "All Sarees", count: availabilityCounts.all },
            {
              id: "in-stock",
              label: "In Stock Only",
              count: availabilityCounts.inStock,
            },
            {
              id: "low-stock",
              label: "Limited Edition (≤ 7 left)",
              count: availabilityCounts.lowStock,
            },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() =>
                setSelectedAvailability(opt.id as AvailabilityOption)
              }
              className={cn(
                "w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded-sm transition-colors",
                selectedAvailability === opt.id
                  ? "bg-[#500E14] text-[#FFFBF0] font-medium"
                  : "text-[#240F07]/80 hover:bg-[#FAEAD9]"
              )}
            >
              <span>{opt.label}</span>
              <span className="opacity-75">{opt.count}</span>
            </button>
          ))}
        </div>
      </FilterAccordion>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* 3. Collection Header */}
      <div className="pb-5 border-b border-[#CCA888]/40">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#240F07]/65 mb-3 flex-wrap"
        >
          <Link href="/" className="hover:text-[#500E14] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#CCA888]" />
          <Link
            href="/collections"
            className="hover:text-[#500E14] transition-colors"
          >
            Collections
          </Link>
          {urlCategory !== "all" && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-[#CCA888]" />
              <span className="text-[#500E14] font-medium">
                {activeCategoryName}
              </span>
            </>
          )}
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A57554] font-medium">
              Pariivartan Handloom Archive
            </p>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07] leading-tight">
              {activeCategoryName}
            </h1>
            <p className="mt-1 text-sm text-[#240F07]/70">
              Showing{" "}
              <strong className="text-[#240F07]">
                {filteredProducts.length}
              </strong>{" "}
              {filteredProducts.length === 1 ? "saree" : "sarees"}
              {urlSearch.trim() ? ` for “${urlSearch.trim()}”` : ""}
            </p>
          </div>

          {/* Desktop Sorting Dropdown (right-aligned) */}
          <div className="hidden lg:flex items-center gap-2.5">
            <label
              htmlFor="sort-select-desktop"
              className="text-xs uppercase tracking-wider text-[#240F07]/70"
            >
              Sort By:
            </label>
            <select
              id="sort-select-desktop"
              value={urlSort}
              onChange={(e) => updateUrlParam("sort", e.target.value)}
              className="bg-[#FFFBF0] border border-[#CCA888]/70 text-sm text-[#240F07] px-3.5 py-2 rounded-sm focus:outline-none focus:border-[#500E14]"
            >
              <option value="popularity">Popularity</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount-desc">Discount: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* 7. Sticky Mobile Filter & Sort Controls */}
      <div className="lg:hidden sticky top-16 z-30 -mx-4 px-4 py-2.5 bg-[#FBF4E8]/95 backdrop-blur-sm border-b border-[#CCA888]/35 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FFFBF0] border border-[#CCA888] text-xs font-medium text-[#240F07] rounded-sm"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#500E14]" />
          <span>Filters</span>
          {sidebarActiveCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-[#500E14] text-[#FFFBF0] text-[10px] font-semibold">
              {sidebarActiveCount}
            </span>
          )}
        </button>

        <div className="flex items-center gap-2 flex-1 justify-end">
          <label htmlFor="sort-select-mobile" className="text-[11px] text-[#240F07]/70">
            Sort:
          </label>
          <select
            id="sort-select-mobile"
            value={urlSort}
            onChange={(e) => updateUrlParam("sort", e.target.value)}
            className="bg-[#FFFBF0] border border-[#CCA888]/70 text-xs text-[#240F07] px-2.5 py-2 rounded-sm focus:outline-none focus:border-[#500E14]"
          >
            <option value="popularity">Popularity</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount-desc">Highest Discount</option>
          </select>
        </div>
      </div>

      {/* Selected Filter Chips */}
      {activeChips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAEAD9] hover:bg-[#F2E0CC] border border-[#CCA888]/70 text-xs text-[#240F07] rounded-full transition-colors"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3 text-[#500E14]" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-semibold text-[#500E14] hover:underline ml-1"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Desktop Collapsible Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-[#FFFBF0] border border-[#CCA888]/45 rounded-sm p-5 h-fit">
          {FilterPanel}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-[#FFFBF0] border border-[#CCA888]/45 rounded-sm p-10 text-center">
              <p className="font-serif text-2xl font-semibold text-[#240F07]">
                No sarees match your selected filters
              </p>
              <p className="mt-2 text-sm text-[#240F07]/70 max-w-md mx-auto">
                Remove a filter chip or reset all filters to browse the full Pariivartan collection.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm hover:bg-[#3B090E] transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
                {visibleProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="px-8 py-2.5 border border-[#500E14] text-[#500E14] hover:bg-[#500E14] hover:text-[#FFFBF0] text-sm font-medium rounded-sm transition-colors"
                  >
                    Load More Sarees ({filteredProducts.length - visibleCount}{" "}
                    remaining)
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
              className="fixed inset-y-0 left-0 w-[86%] max-w-xs bg-[#FBF4E8] border-r border-[#CCA888]/60 z-50 flex flex-col lg:hidden"
            >
              <div className="px-5 py-4 bg-[#FAEAD9] border-b border-[#CCA888]/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                    Filter Sarees
                  </h2>
                  {sidebarActiveCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#500E14] text-[#FFFBF0] text-[10px] font-semibold">
                      {sidebarActiveCount}
                    </span>
                  )}
                </div>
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
              <div className="p-4 border-t border-[#CCA888]/40 bg-[#FFFBF0] flex gap-2">
                {activeChips.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-4 py-2.5 border border-[#CCA888] text-xs font-medium text-[#240F07] rounded-sm"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm"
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
