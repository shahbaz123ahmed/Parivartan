"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { BrandLotusIcon } from "@/components/ui/BrandEmblem";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import {
  FABRIC_MEGA_MENU_FEATURED,
  FABRIC_MEGA_MENU_ITEMS,
} from "@/config/media";
import { CATEGORIES, FABRICS, OCCASIONS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

type DropdownKey = "collections" | "occasion" | "fabric" | null;

const DROPDOWN_TRANSITION = { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const };

interface NavPreviewAsset {
  src: string;
  label: string;
  caption: string;
}

const ALL_HERO_IMAGES = [
  "/images/hero/Regal Maroon Saree in a Palace Setting.png",
  "/images/hero/Ivory Saree by the Palace Arches.png",
  "/images/hero/Regal Maroon Saree Portrait (1).png",
  "/images/hero/Every Shade of Celebration.jpg",
  "/images/hero/Handwoven Banarasi Legacy.jpg",
] as const;

const HERO_PREVIEWS = {
  palaceMaroon: ALL_HERO_IMAGES[0],
  ivoryArches: ALL_HERO_IMAGES[1],
  bridalPortrait: ALL_HERO_IMAGES[2],
  everyShade: ALL_HERO_IMAGES[3],
  banarasiLoom: ALL_HERO_IMAGES[4],
} as const;

const CATEGORY_PREVIEW_MAP: Record<string, NavPreviewAsset> = {
  "bridal-sarees": {
    src: HERO_PREVIEWS.bridalPortrait,
    label: "Bridal Sarees",
    caption: "Royal Trousseau & Katan Zari",
  },
  "silk-sarees": {
    src: HERO_PREVIEWS.ivoryArches,
    label: "Silk Sarees",
    caption: "Ivory & Temple Gold Brocades",
  },
  "banarasi-sarees": {
    src: HERO_PREVIEWS.banarasiLoom,
    label: "Banarasi Sarees",
    caption: "Varanasi Kadhua Handloom",
  },
  "designer-sarees": {
    src: HERO_PREVIEWS.everyShade,
    label: "Designer Sarees",
    caption: "Curated Jewel & Festive Tones",
  },
  "party-wear-sarees": {
    src: HERO_PREVIEWS.palaceMaroon,
    label: "Party Wear Sarees",
    caption: "Evening Palace Elegance",
  },
  "daily-wear-sarees": {
    src: HERO_PREVIEWS.ivoryArches,
    label: "Daily Wear Sarees",
    caption: "Chanderi & Featherlight Silks",
  },
  "new-arrivals": {
    src: HERO_PREVIEWS.everyShade,
    label: "New Arrivals",
    caption: "Fresh From Master Looms",
  },
  "best-sellers": {
    src: HERO_PREVIEWS.banarasiLoom,
    label: "Best Sellers",
    caption: "Most-Admired Drapes",
  },
  "under-3500": {
    src: HERO_PREVIEWS.palaceMaroon,
    label: "Under ₹3,500",
    caption: "Accessible Handloom Grace",
  },
  "all-sarees": {
    src: HERO_PREVIEWS.bridalPortrait,
    label: "All Sarees",
    caption: "Complete Pariivartan Archive",
  },
};

const OCCASION_PREVIEW_MAP: Record<string, NavPreviewAsset> = {
  wedding: {
    src: HERO_PREVIEWS.bridalPortrait,
    label: "Wedding",
    caption: "Grand Trousseau & Pheras",
  },
  festive: {
    src: HERO_PREVIEWS.everyShade,
    label: "Festive",
    caption: "Diwali, Puja & Celebrations",
  },
  party: {
    src: HERO_PREVIEWS.palaceMaroon,
    label: "Party",
    caption: "Receptions & Evening Soirées",
  },
  traditional: {
    src: HERO_PREVIEWS.banarasiLoom,
    label: "Traditional",
    caption: "Temple & Heritage Rituals",
  },
  everyday: {
    src: HERO_PREVIEWS.ivoryArches,
    label: "Everyday",
    caption: "Workwear & Daytime Poise",
  },
};

const FABRIC_PREVIEW_CYCLE: NavPreviewAsset[] = [
  {
    src: HERO_PREVIEWS.banarasiLoom,
    label: "Banarasi Katan Silk",
    caption: "Pure Mulberry Zari Weave",
  },
  {
    src: HERO_PREVIEWS.bridalPortrait,
    label: "Kanjivaram Silk",
    caption: "Korvai Temple Borders",
  },
  {
    src: HERO_PREVIEWS.everyShade,
    label: "Silk Organza",
    caption: "Sheer Festive Couture",
  },
  {
    src: HERO_PREVIEWS.palaceMaroon,
    label: "Georgette",
    caption: "Fluid Evening Drape",
  },
  {
    src: HERO_PREVIEWS.ivoryArches,
    label: "Chanderi & Handloom",
    caption: "Luminous Featherlight Weaves",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const { cartCount, wishlistIds, openCartDrawer, openSearch, hydrated } = useStore();
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [hoveredPreview, setHoveredPreview] = useState<NavPreviewAsset>(
    CATEGORY_PREVIEW_MAP["bridal-sarees"]
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);

  const openMenu = (key: DropdownKey) => {
    setActiveDropdown(key);
    if (key === "collections") {
      setHoveredPreview(CATEGORY_PREVIEW_MAP["bridal-sarees"]);
    } else if (key === "occasion") {
      setHoveredPreview(OCCASION_PREVIEW_MAP.wedding);
    } else if (key === "fabric") {
      setHoveredPreview(FABRIC_PREVIEW_CYCLE[0]);
    }
  };

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!activeDropdown) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDropdown]);

  const navLinkClass = (href: string) =>
    cn(
      "relative py-1 text-[14px] tracking-wide transition-colors hover:text-[#500E14]",
      pathname === href
        ? "text-[#500E14] font-semibold after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#500E14]"
        : "text-[#240F07] font-normal"
    );

  const triggerClass = (key: DropdownKey, activePathMatch = false) =>
    cn(
      "relative flex items-center gap-1 py-1 text-[14px] tracking-wide transition-colors",
      activeDropdown === key || activePathMatch
        ? "text-[#500E14] font-semibold"
        : "text-[#240F07] hover:text-[#500E14]"
    );

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveDropdown(null)}
      className="sticky top-0 z-40 bg-[#FBF4E8]/95 backdrop-blur-sm border-b border-[#CCA888]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">
        {/* Mobile Left: Hamburger */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="p-1.5 -ml-1.5 text-[#240F07] hover:text-[#500E14]"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Brand Logo (Left on Desktop, Centered on Mobile) */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Pariivartan Home"
        >
          <BrandLotusIcon className="w-10 h-10 md:w-12 md:h-12 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl md:text-2xl font-semibold tracking-wide text-[#240F07]">
              Pariivartan
            </span>
            <span className="hidden sm:block text-[10px] tracking-[0.14em] text-[#A57554] mt-0.5">
              Elegance in Every Drape
            </span>
          </div>
        </Link>

        {/* Desktop Center Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Primary navigation">
          <Link
            href="/"
            onMouseEnter={() => setActiveDropdown(null)}
            className={navLinkClass("/")}
          >
            Home
          </Link>

          {/* Collections Trigger */}
          <button
            type="button"
            aria-expanded={activeDropdown === "collections"}
            onMouseEnter={() => openMenu("collections")}
            onClick={() =>
              activeDropdown === "collections"
                ? setActiveDropdown(null)
                : openMenu("collections")
            }
            className={triggerClass(
              "collections",
              pathname.startsWith("/collections")
            )}
          >
            <span>Collections</span>
            <ChevronDown
              className={cn(
                "w-3.5 h-3.5 text-[#A57554] transition-transform duration-200",
                activeDropdown === "collections" && "rotate-180 text-[#500E14]"
              )}
            />
          </button>

          {/* Occasion Trigger */}
          <button
            type="button"
            aria-expanded={activeDropdown === "occasion"}
            onMouseEnter={() => openMenu("occasion")}
            onClick={() =>
              activeDropdown === "occasion"
                ? setActiveDropdown(null)
                : openMenu("occasion")
            }
            className={triggerClass("occasion")}
          >
            <span>Occasion</span>
            <ChevronDown
              className={cn(
                "w-3.5 h-3.5 text-[#A57554] transition-transform duration-200",
                activeDropdown === "occasion" && "rotate-180 text-[#500E14]"
              )}
            />
          </button>

          {/* Sarees by Fabric Trigger */}
          <button
            type="button"
            aria-expanded={activeDropdown === "fabric"}
            onMouseEnter={() => openMenu("fabric")}
            onClick={() =>
              activeDropdown === "fabric"
                ? setActiveDropdown(null)
                : openMenu("fabric")
            }
            className={triggerClass("fabric")}
          >
            <span>Sarees by Fabric</span>
            <ChevronDown
              className={cn(
                "w-3.5 h-3.5 text-[#A57554] transition-transform duration-200",
                activeDropdown === "fabric" && "rotate-180 text-[#500E14]"
              )}
            />
          </button>

          <Link
            href="/about"
            onMouseEnter={() => setActiveDropdown(null)}
            className={navLinkClass("/about")}
          >
            About Us
          </Link>
          <Link
            href="/contact"
            onMouseEnter={() => setActiveDropdown(null)}
            className={navLinkClass("/contact")}
          >
            Contact
          </Link>
        </nav>

        {/* Right Utility Icons */}
        <div
          onMouseEnter={() => setActiveDropdown(null)}
          className="flex items-center gap-2.5 sm:gap-4"
        >
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search sarees"
            className="p-1.5 text-[#240F07] hover:text-[#500E14] transition-colors"
          >
            <Search className="w-5 h-5 stroke-[1.6]" />
          </button>

          <Link
            href="/account"
            aria-label="My Account"
            className="p-1.5 text-[#240F07] hover:text-[#500E14] transition-colors"
          >
            <User className="w-5 h-5 stroke-[1.6]" />
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="hidden sm:inline-flex relative p-1.5 text-[#240F07] hover:text-[#500E14] transition-colors"
          >
            <Heart className="w-5 h-5 stroke-[1.6]" />
            {hydrated && wishlistIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#A57554] text-[#FFFBF0] text-[10px] font-semibold flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label="Shopping Cart"
            className="relative p-1.5 text-[#240F07] hover:text-[#500E14] transition-colors"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#500E14] text-[#FFFBF0] text-[10px] font-semibold flex items-center justify-center">
              {hydrated ? cartCount : 0}
            </span>
          </button>
        </div>
      </div>

      {/* Centered Desktop Mega-Dropdowns (equal left & right gap across viewport) */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            key={activeDropdown}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, pointerEvents: "none" }}
            transition={DROPDOWN_TRANSITION}
            className="hidden lg:block absolute inset-x-0 top-full z-50 pointer-events-none"
          >
            <div className="max-w-7xl mx-auto px-6 pt-2">
              {activeDropdown === "fabric" ? (
                /* SAREES BY FABRIC LUXURY MEGA-MENU (30% / 70%) */
                <div className="max-w-[1120px] mx-auto pointer-events-auto bg-[#FBF4E8] border border-[#CCA888]/65 rounded-lg p-6 shadow-lg flex flex-col lg:flex-row gap-6 items-stretch">
                  {/* Left Column (30%): Editorial Emerald Banarasi Portrait (Cloudinary) */}
                  <Link
                    href={`/collections?fabric=${encodeURIComponent(
                      "Banarasi Katan Silk"
                    )}`}
                    onClick={() => setActiveDropdown(null)}
                    className="group/feat relative w-full lg:w-[30%] shrink-0 min-h-[275px] rounded-md overflow-hidden border border-[#CCA888]/50 bg-[#174034]"
                  >
                    <LuxuryImage
                      asset={FABRIC_MEGA_MENU_FEATURED.image}
                      fill
                      sizes="340px"
                      className="w-full h-full"
                      imgClassName="object-cover object-top transition-transform duration-500 ease-out group-hover/feat:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#240F07]/85 via-[#240F07]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFFBF0]">
                      <p className="font-serif text-2xl font-medium leading-tight tracking-wide">
                        {FABRIC_MEGA_MENU_FEATURED.title}
                      </p>
                      <p className="font-serif italic text-sm text-[#FAEAD9]/90 mt-0.5">
                        {FABRIC_MEGA_MENU_FEATURED.subtitle}
                      </p>
                      <span className="mt-2.5 block w-10 h-[1.5px] bg-[#CCA888]" />
                    </div>
                  </Link>

                  {/* Right Column (70%): Explore Handloom Fabrics + 8 Texture Cards + Bottom CTA */}
                  <div className="w-full lg:w-[70%] lg:border-l lg:border-[#CCA888]/30 lg:pl-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#A57554] font-semibold">
                          Explore by Fabric
                        </span>
                        <span className="h-[1px] w-16 bg-[#CCA888]/70" />
                      </div>
                      <h3 className="mt-1 font-serif text-3xl font-medium text-[#240F07] tracking-tight">
                        Explore Handloom Fabrics
                      </h3>

                      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
                        {FABRIC_MEGA_MENU_ITEMS.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="group/card bg-[#FFFBF0] border border-[#CCA888]/45 rounded-md px-3 py-2.5 flex items-center justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#500E14]/55 hover:bg-[#FAEAD9]/55 hover:shadow-sm"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#CCA888]/65 bg-[#F2E0CC] shrink-0">
                                <LuxuryImage
                                  asset={item.image}
                                  fill
                                  compactPlaceholder
                                  sizes="40px"
                                  className="w-full h-full"
                                  imgClassName="object-cover"
                                />
                              </div>
                              <span className="text-[13px] font-medium text-[#240F07] leading-snug group-hover/card:text-[#500E14] transition-colors">
                                {item.name}
                              </span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#240F07]/55 group-hover/card:text-[#500E14] group-hover/card:translate-x-0.5 transition-all shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA + Decorative Text */}
                    <div className="mt-5 pt-4 border-t border-[#CCA888]/25 flex flex-wrap items-center justify-between gap-4">
                      <Link
                        href="/collections"
                        onClick={() => setActiveDropdown(null)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-xs sm:text-sm font-medium tracking-wide transition-colors"
                      >
                        <span>Browse All Fabrics</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#CCA888]" />
                      </Link>

                      <div className="flex items-center gap-3 text-[#240F07]/70">
                        <span className="hidden xl:block h-[1px] w-20 bg-[#CCA888]/50" />
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="w-4 h-4 text-[#CCA888] shrink-0"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 3L21 12L12 21L3 12L12 3Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                          />
                          <path
                            d="M7.5 7.5L16.5 16.5M16.5 7.5L7.5 16.5"
                            stroke="currentColor"
                            strokeWidth="1.1"
                          />
                        </svg>
                        <span className="font-serif italic text-xs sm:text-sm tracking-wide">
                          Handloom • Premium Silks • Timeless Textures
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="max-w-[960px] mx-auto pointer-events-auto bg-[#FBF4E8] border border-[#CCA888]/65 rounded-lg p-5 shadow-lg grid grid-cols-12 gap-6 items-stretch">
                  {/* Left Dynamic Preview Stage: all 5 images pre-mounted for instant zero-flicker crossfade */}
                  <div className="col-span-4 relative rounded-md overflow-hidden border border-[#CCA888]/45 bg-[#2A0B0E] min-h-[245px]">
                    {ALL_HERO_IMAGES.map((imgSrc) => {
                      const isActive = hoveredPreview.src === imgSrc;
                      return (
                        <div
                          key={imgSrc}
                          className={cn(
                            "absolute inset-0 transition-all duration-300 ease-out",
                            isActive
                              ? "opacity-100 scale-100 z-10"
                              : "opacity-0 scale-[1.03] z-0 pointer-events-none"
                          )}
                        >
                          <Image
                            src={imgSrc}
                            alt={hoveredPreview.label}
                            fill
                            sizes="300px"
                            priority
                            className="object-cover object-[72%_top]"
                          />
                        </div>
                      );
                    })}
                    <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#240F07]/90 via-[#240F07]/50 to-transparent p-3.5 text-[#FFFBF0]">
                      <p className="font-serif text-lg font-semibold leading-tight">
                        {hoveredPreview.label}
                      </p>
                      <p className="text-[11px] text-[#FAEAD9]/90 mt-0.5">
                        {hoveredPreview.caption}
                      </p>
                    </div>
                  </div>

                  {/* Collections Mega Content */}
                  {activeDropdown === "collections" && (
                    <>
                      <div className="col-span-5 border-r border-[#CCA888]/30 pr-4 flex flex-col justify-center">
                        <p className="font-serif text-base font-semibold text-[#500E14] mb-3">
                          Shop Sarees by Category
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {CATEGORIES.map((cat) => {
                            const preview =
                              CATEGORY_PREVIEW_MAP[cat.slug] ||
                              CATEGORY_PREVIEW_MAP["bridal-sarees"];
                            return (
                              <Link
                                key={cat.id}
                                href={`/collections?category=${cat.slug}`}
                                onMouseEnter={() => setHoveredPreview(preview)}
                                onFocus={() => setHoveredPreview(preview)}
                                onClick={() => setActiveDropdown(null)}
                                className="group/item flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13px] text-[#240F07] bg-[#FFFBF0]/80 border border-[#CCA888]/35 hover:border-[#500E14]/45 hover:bg-[#FAEAD9] hover:text-[#500E14] transition-all whitespace-nowrap"
                              >
                                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#CCA888]/70 shrink-0 bg-[#F2E0CC]">
                                  <Image
                                    src={preview.src}
                                    alt={cat.name}
                                    fill
                                    sizes="36px"
                                    className="object-cover object-[72%_top]"
                                  />
                                </div>
                                <span className="font-medium">{cat.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div className="col-span-3 flex flex-col justify-between py-0.5">
                        <div>
                          <p className="font-serif text-base font-semibold text-[#500E14] mb-2.5">
                            Explore More
                          </p>
                          <ul className="space-y-1 text-sm">
                            <li>
                              <Link
                                href="/collections?sort=newest"
                                onMouseEnter={() =>
                                  setHoveredPreview(
                                    CATEGORY_PREVIEW_MAP["new-arrivals"]
                                  )
                                }
                                onClick={() => setActiveDropdown(null)}
                                className="block px-2.5 py-1.5 rounded-sm text-[#240F07]/85 hover:bg-[#FAEAD9] hover:text-[#500E14] transition-colors"
                              >
                                New Arrivals
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/collections?sort=popularity"
                                onMouseEnter={() =>
                                  setHoveredPreview(
                                    CATEGORY_PREVIEW_MAP["best-sellers"]
                                  )
                                }
                                onClick={() => setActiveDropdown(null)}
                                className="block px-2.5 py-1.5 rounded-sm text-[#240F07]/85 hover:bg-[#FAEAD9] hover:text-[#500E14] transition-colors"
                              >
                                Best Sellers
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/collections?maxPrice=3500"
                                onMouseEnter={() =>
                                  setHoveredPreview(
                                    CATEGORY_PREVIEW_MAP["under-3500"]
                                  )
                                }
                                onClick={() => setActiveDropdown(null)}
                                className="block px-2.5 py-1.5 rounded-sm text-[#240F07]/85 hover:bg-[#FAEAD9] hover:text-[#500E14] transition-colors"
                              >
                                Under ₹3,500
                              </Link>
                            </li>
                          </ul>
                        </div>

                        <Link
                          href="/collections"
                          onMouseEnter={() =>
                            setHoveredPreview(
                              CATEGORY_PREVIEW_MAP["all-sarees"]
                            )
                          }
                          onClick={() => setActiveDropdown(null)}
                          className="mt-3 inline-flex items-center gap-1.5 px-2.5 text-xs font-semibold text-[#500E14] hover:underline"
                        >
                          All Sarees
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </>
                  )}

                  {/* Occasion Mega Content */}
                  {activeDropdown === "occasion" && (
                    <div className="col-span-8 flex flex-col justify-between">
                      <div>
                        <p className="font-serif text-base font-semibold text-[#500E14] mb-3">
                          Shop Sarees by Occasion
                        </p>
                        <div className="grid grid-cols-2 gap-2.5">
                          {OCCASIONS.map((occ) => {
                            const preview =
                              OCCASION_PREVIEW_MAP[occ.slug] ||
                              OCCASION_PREVIEW_MAP.wedding;
                            return (
                              <Link
                                key={occ.id}
                                href={`/collections?occasion=${occ.slug}`}
                                onMouseEnter={() => setHoveredPreview(preview)}
                                onFocus={() => setHoveredPreview(preview)}
                                onClick={() => setActiveDropdown(null)}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-md bg-[#FFFBF0]/80 border border-[#CCA888]/35 hover:border-[#500E14]/45 hover:bg-[#FAEAD9] transition-all group/occ"
                              >
                                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#CCA888]/70 shrink-0 bg-[#F2E0CC]">
                                  <Image
                                    src={preview.src}
                                    alt={occ.name}
                                    fill
                                    sizes="40px"
                                    className="object-cover object-[72%_top]"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold text-[#240F07] group-hover/occ:text-[#500E14]">
                                    {occ.name}
                                  </div>
                                  <div className="text-[11px] text-[#A57554] truncate">
                                    {occ.tagline}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                      <Link
                        href="/collections"
                        onMouseEnter={() =>
                          setHoveredPreview({
                            src: HERO_PREVIEWS.everyShade,
                            label: "All Occasions",
                            caption: "Explore Every Festive & Bridal Edit",
                          })
                        }
                        onClick={() => setActiveDropdown(null)}
                        className="mt-3 inline-flex items-center gap-1.5 px-3 text-xs font-semibold text-[#500E14] hover:underline"
                      >
                        Explore All Occasions
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#240F07]/45 z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 left-0 w-[84%] max-w-xs bg-[#FBF4E8] border-r border-[#CCA888]/50 z-50 flex flex-col lg:hidden"
            >
              <div className="px-5 py-4 border-b border-[#CCA888]/40 flex items-center justify-between bg-[#FAEAD9]">
                <div className="flex items-center gap-2">
                  <BrandLotusIcon className="w-8 h-8" />
                  <span className="font-serif text-xl font-semibold text-[#240F07]">
                    Pariivartan
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1 text-[#240F07]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-base font-medium text-[#240F07] border-b border-[#F2E0CC]"
                >
                  Home
                </Link>

                {/* Mobile Collections Accordion */}
                <div className="border-b border-[#F2E0CC]">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(
                        mobileAccordion === "collections" ? null : "collections"
                      )
                    }
                    className="w-full py-2.5 flex items-center justify-between text-base font-medium text-[#240F07]"
                  >
                    <span>Collections</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-[#A57554] transition-transform",
                        mobileAccordion === "collections" && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileAccordion === "collections" && (
                    <div className="pb-2 pl-3 space-y-1.5">
                      <Link
                        href="/collections"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1 text-sm font-semibold text-[#500E14]"
                      >
                        View All Collections
                      </Link>
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/collections?category=${cat.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 text-sm text-[#240F07]/85"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Occasions Accordion */}
                <div className="border-b border-[#F2E0CC]">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(
                        mobileAccordion === "occasion" ? null : "occasion"
                      )
                    }
                    className="w-full py-2.5 flex items-center justify-between text-base font-medium text-[#240F07]"
                  >
                    <span>Shop by Occasion</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-[#A57554] transition-transform",
                        mobileAccordion === "occasion" && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileAccordion === "occasion" && (
                    <div className="pb-2 pl-3 space-y-1.5">
                      {OCCASIONS.map((occ) => (
                        <Link
                          key={occ.id}
                          href={`/collections?occasion=${occ.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 text-sm text-[#240F07]/85"
                        >
                          {occ.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Fabrics Accordion */}
                <div className="border-b border-[#F2E0CC]">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(
                        mobileAccordion === "fabric" ? null : "fabric"
                      )
                    }
                    className="w-full py-2.5 flex items-center justify-between text-base font-medium text-[#240F07]"
                  >
                    <span>Sarees by Fabric</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-[#A57554] transition-transform",
                        mobileAccordion === "fabric" && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileAccordion === "fabric" && (
                    <div className="pb-2 pl-3 space-y-1.5">
                      {FABRICS.map((fabric) => (
                        <Link
                          key={fabric}
                          href={`/collections?fabric=${encodeURIComponent(fabric)}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 text-sm text-[#240F07]/85"
                        >
                          {fabric}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-base font-medium text-[#240F07] border-b border-[#F2E0CC]"
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-base font-medium text-[#240F07] border-b border-[#F2E0CC]"
                >
                  Contact
                </Link>
                <Link
                  href="/track-order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-base font-medium text-[#240F07] border-b border-[#F2E0CC]"
                >
                  Track Order
                </Link>
                <Link
                  href="/faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-base font-medium text-[#240F07]"
                >
                  Help &amp; FAQs
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
