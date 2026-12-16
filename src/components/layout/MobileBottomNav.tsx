"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, LayoutGrid, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlistIds, openCartDrawer, hydrated } = useStore();

  const items = [
    { href: "/", label: "Home", icon: Home, active: pathname === "/" },
    {
      href: "/collections",
      label: "Categories",
      icon: LayoutGrid,
      active: pathname.startsWith("/collections"),
    },
    {
      href: "/wishlist",
      label: "Wishlist",
      icon: Heart,
      active: pathname === "/wishlist",
      badge: hydrated && wishlistIds.length > 0 ? wishlistIds.length : undefined,
    },
    {
      href: "/account",
      label: "Account",
      icon: User,
      active: pathname.startsWith("/account") || pathname === "/login",
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFFBF0] border-t border-[#CCA888]/50 px-2 py-1.5 flex items-center justify-around"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 px-3 py-1 text-[10px] tracking-wide transition-colors",
              item.active ? "text-[#500E14] font-semibold" : "text-[#240F07]/75"
            )}
          >
            <div className="relative">
              <Icon className="w-5 h-5 stroke-[1.6]" />
              {item.badge !== undefined && (
                <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-1 rounded-full bg-[#A57554] text-[#FFFBF0] text-[9px] font-semibold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </div>
            <span>{item.label}</span>
          </Link>
        );
      })}

      <button
        type="button"
        onClick={openCartDrawer}
        className="relative flex flex-col items-center justify-center gap-0.5 px-3 py-1 text-[10px] tracking-wide text-[#240F07]/75 hover:text-[#500E14]"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
          <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#500E14] text-[#FFFBF0] text-[9px] font-semibold flex items-center justify-center">
            {hydrated ? cartCount : 0}
          </span>
        </div>
        <span>Cart</span>
      </button>
    </nav>
  );
}
