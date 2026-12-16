"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Heart, ShoppingBag, Sparkles, X } from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { useStore } from "@/context/StoreContext";
import { cn, formatINR } from "@/lib/utils";

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();
  const [variantChoice, setVariantChoice] = useState<{
    productId: string;
    variantId: string;
  } | null>(null);

  if (!quickViewProduct) return null;

  const selectedVariantId =
    variantChoice?.productId === quickViewProduct.id
      ? variantChoice.variantId
      : quickViewProduct.variants?.[0]?.id;

  const activeVariant = quickViewProduct.variants?.find(
    (v) => v.id === selectedVariantId
  );
  const price = activeVariant?.price ?? quickViewProduct.price;
  const originalPrice =
    activeVariant?.originalPrice ?? quickViewProduct.originalPrice;
  const colorName = activeVariant?.colorName ?? quickViewProduct.colorName;
  const wishlisted = isWishlisted(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
          className="fixed inset-0 bg-[#240F07]/55"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name}
          className="relative z-10 w-full max-w-3xl bg-[#FBF4E8] border border-[#CCA888] rounded-sm overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close quick view"
            className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-[#FFFBF0] border border-[#CCA888]/60 flex items-center justify-center text-[#240F07] hover:text-[#500E14]"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image */}
            <div className="aspect-[4/4.6] bg-[#F2E0CC]">
              <LuxuryImage
                asset={quickViewProduct.images[0]}
                className="w-full h-full"
                sizes="(max-width: 768px) 100vw, 380px"
              />
            </div>

            {/* Info */}
            <div className="p-6 flex flex-col justify-between bg-[#FFFBF0]">
              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#A57554] font-semibold">
                  {quickViewProduct.categoryName}
                </span>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#240F07]">
                  {quickViewProduct.name}
                </h2>
                <p className="mt-1 text-sm text-[#240F07]/75">
                  {quickViewProduct.subtitle}
                </p>

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold text-[#240F07]">
                    {formatINR(price)}
                  </span>
                  {originalPrice > price && (
                    <>
                      <span className="text-sm text-[#240F07]/45 line-through">
                        {formatINR(originalPrice)}
                      </span>
                      <span className="text-xs font-semibold text-[#3C6A36]">
                        {quickViewProduct.discountPercent}% OFF
                      </span>
                    </>
                  )}
                </div>

                <p className="mt-4 text-sm text-[#240F07]/80 leading-relaxed">
                  {quickViewProduct.description}
                </p>

                {/* Variants if any */}
                {quickViewProduct.variants && quickViewProduct.variants.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs uppercase tracking-wider text-[#240F07]/70 mb-2">
                      Shade: <strong className="text-[#240F07]">{colorName}</strong>
                    </p>
                    <div className="flex items-center gap-2.5">
                      {quickViewProduct.variants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() =>
                            setVariantChoice({
                              productId: quickViewProduct.id,
                              variantId: variant.id,
                            })
                          }
                          aria-label={variant.colorName}
                          className={cn(
                            "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-transform",
                            selectedVariantId === variant.id
                              ? "border-[#500E14] scale-110"
                              : "border-[#CCA888]/60"
                          )}
                          style={{ backgroundColor: variant.colorHex }}
                        >
                          {selectedVariantId === variant.id && (
                            <Check className="w-3.5 h-3.5 text-[#FFFBF0]" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-[#F2E0CC] space-y-1.5 text-xs text-[#240F07]/75">
                  <p>
                    <strong className="text-[#240F07]">Fabric:</strong>{" "}
                    {quickViewProduct.fabric}
                  </p>
                  <p>
                    <strong className="text-[#240F07]">Length:</strong>{" "}
                    {quickViewProduct.sareeLength}
                  </p>
                  <p className="flex items-center gap-1.5 text-[#500E14]">
                    <Sparkles className="w-3.5 h-3.5 text-[#CCA888]" />
                    Includes complimentary muslin saree storage pouch
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickViewProduct, 1, selectedVariantId);
                      closeQuickView();
                    }}
                    className="flex-1 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] py-2.5 px-4 text-sm font-medium rounded-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    aria-label="Toggle wishlist"
                    className="px-3.5 border border-[#CCA888] hover:border-[#500E14] rounded-sm flex items-center justify-center text-[#240F07]"
                  >
                    <Heart
                      className={cn(
                        "w-4 h-4",
                        wishlisted && "fill-[#500E14] text-[#500E14]"
                      )}
                    />
                  </button>
                </div>
                <Link
                  href={`/products/${quickViewProduct.slug}`}
                  onClick={closeQuickView}
                  className="w-full py-2 text-xs font-medium text-[#500E14] hover:underline flex items-center justify-center gap-1"
                >
                  View Full Saree Details &amp; PIN Check
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
