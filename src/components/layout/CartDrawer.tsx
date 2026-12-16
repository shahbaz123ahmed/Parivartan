"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 999;

export function CartDrawer() {
  const {
    cart,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
  } = useStore();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPercent = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCartDrawer}
            className="fixed inset-0 bg-[#240F07]/50 z-50"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            aria-label="Shopping Bag"
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#FBF4E8] border-l border-[#CCA888]/60 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#FAEAD9] border-b border-[#CCA888]/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#500E14]" />
                <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                  Your Saree Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCartDrawer}
                aria-label="Close shopping bag"
                className="p-1 text-[#240F07] hover:text-[#500E14]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free shipping indicator */}
            <div className="px-5 py-3 bg-[#F2E0CC]/70 border-b border-[#CCA888]/30">
              <div className="flex items-center gap-2 text-xs text-[#240F07]">
                <Truck className="w-4 h-4 text-[#500E14] shrink-0" />
                {remainingForFreeShipping === 0 && cartSubtotal > 0 ? (
                  <span>
                    Complimentary insured shipping across India unlocked!
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="text-[#500E14]">
                      {formatINR(remainingForFreeShipping)}
                    </strong>{" "}
                    more for complimentary shipping across India
                  </span>
                )}
              </div>
              <div className="mt-2 h-1 w-full bg-[#CCA888]/30 overflow-hidden rounded-full">
                <div
                  className="h-full bg-[#500E14] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#FAEAD9] border border-[#CCA888]/50 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#A57554]" />
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#240F07]">
                    Your bag is currently empty
                  </p>
                  <p className="mt-1.5 text-sm text-[#240F07]/70 max-w-xs">
                    Explore our handloom Banarasi, Kanjivaram, and Designer collections.
                  </p>
                  <Link
                    href="/collections"
                    onClick={closeCartDrawer}
                    className="mt-5 inline-flex items-center justify-center px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium tracking-wide rounded-sm hover:bg-[#3B090E] transition-colors"
                  >
                    Explore Sarees
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId ?? "default"}`}
                    className="flex gap-3.5 p-3 bg-[#FFFBF0] border border-[#CCA888]/40 rounded-sm"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCartDrawer}
                      className="w-20 h-24 shrink-0 overflow-hidden rounded-sm bg-[#F2E0CC]"
                    >
                      <LuxuryImage
                        asset={item.image}
                        className="w-full h-full"
                        compactPlaceholder
                        sizes="80px"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeCartDrawer}
                            className="font-serif text-base font-semibold text-[#240F07] leading-tight line-clamp-1 hover:text-[#500E14]"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.productId, item.variantId)
                            }
                            aria-label={`Remove ${item.name}`}
                            className="text-[#240F07]/50 hover:text-[#500E14] p-0.5"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-[#240F07]/65">
                          {item.fabric} · {item.colorName}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#CCA888]/60 rounded-sm bg-[#FBF4E8]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.quantity - 1,
                                item.variantId
                              )
                            }
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#240F07] hover:text-[#500E14]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-[#240F07]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.quantity + 1,
                                item.variantId
                              )
                            }
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#240F07] hover:text-[#500E14]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-bold text-[#240F07]">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-5 bg-[#FFFBF0] border-t border-[#CCA888]/50 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#240F07]/75">Subtotal</span>
                  <span className="font-serif text-xl font-bold text-[#240F07]">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-[#240F07]/60">
                  Complimentary muslin storage pouch included with every order. Taxes included.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    href="/cart"
                    onClick={closeCartDrawer}
                    className="py-2.5 px-4 text-center border border-[#500E14] text-[#500E14] text-sm font-medium rounded-sm hover:bg-[#FAEAD9] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCartDrawer}
                    className="py-2.5 px-4 text-center bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm hover:bg-[#3B090E] transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
