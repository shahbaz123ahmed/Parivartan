"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { BrandLotusIcon } from "@/components/ui/BrandEmblem";
import { CATEGORIES, FABRICS, OCCASIONS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

type DropdownKey = "collections" | "occasion" | "fabric" | null;

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlistIds, openCartDrawer, openSearch, hydrated } = useStore();
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);

  const navLinkClass = (href: string) =>
    cn(
      "relative py-1 text-[14px] tracking-wide transition-colors hover:text-[#500E14]",
      pathname === href
        ? "text-[#500E14] font-semibold after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#500E14]"
        : "text-[#240F07] font-normal"
    );

  return (
    <header className="sticky top-0 z-40 bg-[#FBF4E8]/95 backdrop-blur-sm border-b border-[#CCA888]/35">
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
          aria-label="Parivartan Home"
        >
          <BrandLotusIcon className="w-9 h-7 md:w-11 md:h-8 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl md:text-2xl font-semibold tracking-wide text-[#240F07]">
              Parivartan
            </span>
            <span className="hidden sm:block text-[10px] tracking-[0.14em] text-[#A57554] mt-0.5">
              Elegance in Every Drape
            </span>
          </div>
        </Link>

        {/* Desktop Center Navigation */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-7"
          aria-label="Primary navigation"
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>

          {/* Collections Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("collections")}
          >
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === "collections" ? null : "collections")
              }
              className="flex items-center gap-1 py-1 text-[14px] text-[#240F07] hover:text-[#500E14] transition-colors"
            >
              <span>Collections</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#A57554]" />
            </button>
            <AnimatePresence>
              {activeDropdown === "collections" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-3 w-64 z-50"
                >
                  <div className="bg-[#FFFBF0] border border-[#CCA888]/60 rounded-sm p-2 shadow-sm">
                    <Link
                      href="/collections"
                      onClick={() => setActiveDropdown(null)}
                      className="block px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#500E14] border-b border-[#F2E0CC] mb-1"
                    >
                      All Saree Collections
                    </Link>
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/collections?category=${cat.slug}`}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-2 text-sm text-[#240F07] hover:bg-[#FAEAD9] hover:text-[#500E14] rounded-sm transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Occasion Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("occasion")}
          >
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === "occasion" ? null : "occasion")
              }
              className="flex items-center gap-1 py-1 text-[14px] text-[#240F07] hover:text-[#500E14] transition-colors"
            >
              <span>Occasion</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#A57554]" />
            </button>
            <AnimatePresence>
              {activeDropdown === "occasion" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-3 w-60 z-50"
                >
                  <div className="bg-[#FFFBF0] border border-[#CCA888]/60 rounded-sm p-2 shadow-sm">
                    {OCCASIONS.map((occ) => (
                      <Link
                        key={occ.id}
                        href={`/collections?occasion=${occ.slug}`}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-2 hover:bg-[#FAEAD9] rounded-sm transition-colors"
                      >
                        <div className="text-sm font-medium text-[#240F07]">
                          {occ.name}
                        </div>
                        <div className="text-[11px] text-[#A57554]">{occ.tagline}</div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sarees by Fabric Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("fabric")}
          >
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === "fabric" ? null : "fabric")
              }
              className="flex items-center gap-1 py-1 text-[14px] text-[#240F07] hover:text-[#500E14] transition-colors"
            >
              <span>Sarees by Fabric</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#A57554]" />
            </button>
            <AnimatePresence>
              {activeDropdown === "fabric" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-3 w-64 z-50"
                >
                  <div className="bg-[#FFFBF0] border border-[#CCA888]/60 rounded-sm p-2 shadow-sm">
                    {FABRICS.map((fabric) => (
                      <Link
                        key={fabric}
                        href={`/collections?fabric=${encodeURIComponent(fabric)}`}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-1.5 text-sm text-[#240F07] hover:bg-[#FAEAD9] hover:text-[#500E14] rounded-sm transition-colors"
                      >
                        {fabric}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/about" className={navLinkClass("/about")}>
            About Us
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact
          </Link>
        </nav>

        {/* Right Utility Icons */}
        <div className="flex items-center gap-2.5 sm:gap-4">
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
                  <BrandLotusIcon className="w-7 h-6" />
                  <span className="font-serif text-xl font-semibold text-[#240F07]">
                    Parivartan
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
