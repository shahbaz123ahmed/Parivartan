"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 999;

export default function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, hydrated } =
    useStore();

  const shippingFee = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : 99;
  const total = cartSubtotal + shippingFee;

  if (!hydrated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-[#240F07]/70">
        Loading your saree bag...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#240F07] border-b border-[#CCA888]/40 pb-4">
        Shopping Bag
      </h1>

      {cart.length === 0 ? (
        <div className="mt-10 bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-12 text-center">
          <ShoppingBag className="w-12 h-12 text-[#A57554] mx-auto mb-3 stroke-[1.4]" />
          <h2 className="font-serif text-2xl font-semibold text-[#240F07]">
            Your Saree Bag is Empty
          </h2>
          <p className="mt-2 text-sm text-[#240F07]/70 max-w-md mx-auto">
            Discover heirloom Banarasi, Kanjivaram, and Designer Organza sarees woven for weddings and timeless celebrations.
          </p>
          <Link
            href="/collections"
            className="mt-6 inline-flex items-center gap-2 px-7 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm hover:bg-[#3B090E]"
          >
            Browse Collections
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Items */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId ?? "default"}`}
                className="flex gap-4 p-4 bg-[#FFFBF0] border border-[#CCA888]/45 rounded-sm"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-sm overflow-hidden bg-[#F2E0CC]"
                >
                  <LuxuryImage
                    asset={item.image}
                    className="w-full h-full"
                    compactPlaceholder
                    sizes="120px"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-serif text-lg sm:text-xl font-semibold text-[#240F07] hover:text-[#500E14]"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs sm:text-sm text-[#240F07]/70 mt-0.5">
                        {item.fabric} · Shade: {item.colorName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#240F07]/50 hover:text-[#500E14] p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between flex-wrap gap-3">
                    <div className="inline-flex items-center border border-[#CCA888]/70 rounded-sm bg-[#FBF4E8]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1, item.variantId)
                        }
                        className="p-2 text-[#240F07] hover:text-[#500E14]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-sm font-semibold text-[#240F07]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1, item.variantId)
                        }
                        className="p-2 text-[#240F07] hover:text-[#500E14]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-base sm:text-lg font-bold text-[#240F07]">
                        {formatINR(item.price * item.quantity)}
                      </p>
                      {item.originalPrice > item.price && (
                        <p className="text-xs text-[#240F07]/45 line-through">
                          {formatINR(item.originalPrice * item.quantity)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4 bg-[#FFFBF0] border border-[#CCA888]/60 rounded-sm p-6 h-fit space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-3">
              Order Summary
            </h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#240F07]/75">Subtotal</span>
                <span className="font-semibold text-[#240F07]">
                  {formatINR(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#240F07]/75">Insured Shipping</span>
                <span className="font-semibold text-[#3C6A36]">
                  {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                </span>
              </div>
              <div className="pt-3 border-t border-[#CCA888]/40 flex justify-between items-baseline">
                <span className="font-semibold text-[#240F07]">Total</span>
                <span className="font-serif text-2xl font-bold text-[#500E14]">
                  {formatINR(total)}
                </span>
              </div>
            </div>

            <div className="p-3 bg-[#FAEAD9] rounded-sm text-xs text-[#240F07]/85 flex items-start gap-2">
              <Truck className="w-4 h-4 text-[#500E14] shrink-0 mt-0.5" />
              <span>
                Free shipping on orders above ₹999. Complimentary muslin saree pouch included.
              </span>
            </div>

            <Link
              href="/checkout"
              className="w-full py-3 px-4 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-sm font-medium tracking-wide rounded-sm flex items-center justify-center gap-2 transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/collections"
              className="block text-center text-xs text-[#500E14] hover:underline"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
