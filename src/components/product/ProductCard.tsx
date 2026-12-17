"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { useStore } from "@/context/StoreContext";
import { cn, formatINR } from "@/lib/utils";
import type { Product, ProductBadge } from "@/types";

const BADGE_CLASSES: Record<ProductBadge, string> = {
  "Best Seller": "bg-[#A57554] text-[#FFFBF0]",
  New: "bg-[#4A6B44] text-[#FFFBF0]",
  Trending: "bg-[#9E4438] text-[#FFFBF0]",
  Bridal: "bg-[#500E14] text-[#FFFBF0]",
};

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex flex-col bg-[#FFFBF0] border border-[#CCA888]/35 rounded-sm overflow-hidden transition-colors duration-300 hover:border-[#CCA888]"
    >
      {/* Image area (consistent 3:4 luxury saree proportion) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2E0CC]">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <LuxuryImage
            asset={product.images[0]}
            fill
            className="w-full h-full"
            imgClassName="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>

        {/* Top-left badge */}
        {product.badge && (
          <span
            className={cn(
              "absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 text-[11px] font-medium tracking-wide rounded-sm",
              BADGE_CLASSES[product.badge]
            )}
          >
            {product.badge}
          </span>
        )}

        {/* Top-right wishlist icon */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-[#FFFBF0]/95 border border-[#CCA888]/40 flex items-center justify-center text-[#240F07] hover:border-[#500E14] transition-colors"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors",
              wishlisted ? "fill-[#500E14] text-[#500E14]" : "text-[#240F07]"
            )}
          />
        </button>

        {/* Hover Quick Actions (Desktop) */}
        <div className="hidden md:flex absolute inset-x-2.5 bottom-2.5 z-10 gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex-1 bg-[#FFFBF0]/95 hover:bg-[#FFFBF0] text-[#240F07] border border-[#CCA888] py-1.5 px-2 text-xs font-medium tracking-wide rounded-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
            className="flex-1 bg-[#500E14] hover:bg-[#3B090E] disabled:opacity-50 text-[#FFFBF0] py-1.5 px-2 text-xs font-medium tracking-wide rounded-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {product.stock === 0 ? "Sold Out" : "Add to Bag"}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="block font-serif text-[15px] sm:text-[17px] font-semibold text-[#240F07] leading-snug line-clamp-1 hover:text-[#500E14] transition-colors"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-[11px] sm:text-xs text-[#240F07]/65 line-clamp-1">
            {product.fabric} · {product.colorName}
          </p>
        </div>

        <div className="mt-2 flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
          <span className="text-sm sm:text-base font-bold text-[#240F07]">
            {formatINR(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <>
              <span className="text-xs text-[#240F07]/45 line-through">
                {formatINR(product.originalPrice)}
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-[#3C6A36]">
                {product.discountPercent}% OFF
              </span>
            </>
          )}
        </div>

        {/* Mobile quick add */}
        <div className="mt-2.5 flex md:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
            className="flex-1 bg-[#500E14] text-[#FFFBF0] py-1.5 px-2 text-[11px] font-medium tracking-wide rounded-sm flex items-center justify-center gap-1"
          >
            <ShoppingBag className="w-3 h-3" />
            Add
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="p-1.5 border border-[#CCA888]/60 text-[#240F07] rounded-sm"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
