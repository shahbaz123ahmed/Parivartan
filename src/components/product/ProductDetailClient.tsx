"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { OrnamentalDivider } from "@/components/ui/BrandEmblem";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/context/StoreContext";
import { cn, formatINR } from "@/lib/utils";
import type { Product, ProductReview } from "@/types";

export function ProductDetailClient({
  product,
  relatedProducts,
  allProducts,
  reviews,
}: {
  product: Product;
  relatedProducts: Product[];
  allProducts: Product[];
  reviews: ProductReview[];
}) {
  const router = useRouter();
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    recentlyViewedSlugs,
    recordRecentlyViewed,
    hydrated,
  } = useStore();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id
  );
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<"details" | "care" | "shipping">(
    "details"
  );

  useEffect(() => {
    recordRecentlyViewed(product.slug);
  }, [product.slug, recordRecentlyViewed]);

  const activeVariant = product.variants?.find(
    (v) => v.id === selectedVariantId
  );
  const currentPrice = activeVariant?.price ?? product.price;
  const currentOriginalPrice =
    activeVariant?.originalPrice ?? product.originalPrice;
  const currentStock = activeVariant?.stock ?? product.stock;
  const currentColorName = activeVariant?.colorName ?? product.colorName;
  const currentColorHex = activeVariant?.colorHex ?? product.colorHex;
  const wishlisted = isWishlisted(product.id);

  const recentlyViewedProducts = useMemo(() => {
    if (!hydrated) return [];
    return recentlyViewedSlugs
      .filter((slug) => slug !== product.slug)
      .map((slug) => allProducts.find((p) => p.slug === slug))
      .filter((p): p is Product => Boolean(p))
      .slice(0, 4);
  }, [hydrated, recentlyViewedSlugs, product.slug, allProducts]);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
      setPincodeResult({
        valid: false,
        message: "Please enter a valid 6-digit Indian PIN code (e.g. 400001).",
      });
      return;
    }

    const metroPrefix = ["1", "4", "5", "6"].includes(cleaned[0]);
    setPincodeResult({
      valid: true,
      message: metroPrefix
        ? `Express insured delivery available to ${cleaned}. Estimated arrival in 2–4 business days. Free shipping above ₹999.`
        : `Standard insured delivery available to ${cleaned}. Estimated arrival in 4–6 business days. Free shipping above ₹999.`,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariantId);
    router.push("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-[#240F07]/65 mb-6 flex-wrap"
      >
        <Link href="/" className="hover:text-[#500E14]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#CCA888]" />
        <Link
          href={`/collections?category=${product.categorySlug}`}
          className="hover:text-[#500E14]"
        >
          {product.categoryName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#CCA888]" />
        <span className="text-[#240F07] font-medium truncate">
          {product.name}
        </span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Gallery */}
        <div className="lg:col-span-6">
          <div className="flex flex-col-reverse sm:flex-row gap-3.5">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={img.publicId}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={cn(
                    "w-16 h-20 sm:w-20 sm:h-24 shrink-0 rounded-sm overflow-hidden border-2 transition-all bg-[#F2E0CC]",
                    selectedImageIdx === idx
                      ? "border-[#500E14]"
                      : "border-[#CCA888]/40 opacity-80 hover:opacity-100"
                  )}
                >
                  <LuxuryImage
                    asset={img}
                    compactPlaceholder
                    className="w-full h-full"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>

            {/* Main Hero Image */}
            <motion.div
              key={selectedImageIdx}
              initial={{ opacity: 0.75 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="flex-1 aspect-[4/4.8] rounded-sm overflow-hidden border border-[#CCA888]/50 bg-[#F2E0CC]"
            >
              <LuxuryImage
                asset={product.images[selectedImageIdx] || product.images[0]}
                priority
                className="w-full h-full"
                sizes="(max-width: 1024px) 100vw, 560px"
              />
            </motion.div>
          </div>
        </div>

        {/* Right: Product Details & Purchase Controls */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs uppercase tracking-[0.18em] text-[#A57554] font-semibold">
              {product.categoryName} · {product.fabric}
            </span>
            <div className="flex items-center gap-1 text-xs text-[#240F07]">
              <Star className="w-3.5 h-3.5 fill-[#CCA888] text-[#CCA888]" />
              <span className="font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-[#240F07]/60">
                ({product.reviewCount} reviews)
              </span>
            </div>
          </div>

          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07] leading-tight">
            {product.name}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#240F07]/75">
            {product.subtitle}
          </p>

          {/* Price */}
          <div className="mt-5 pb-5 border-b border-[#CCA888]/40">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#240F07]">
                {formatINR(currentPrice)}
              </span>
              {currentOriginalPrice > currentPrice && (
                <>
                  <span className="text-lg text-[#240F07]/45 line-through">
                    {formatINR(currentOriginalPrice)}
                  </span>
                  <span className="px-2 py-0.5 bg-[#3C6A36]/10 text-[#3C6A36] text-xs font-semibold rounded-sm">
                    {product.discountPercent}% OFF
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-[#240F07]/60">
              Inclusive of all taxes · Complimentary muslin storage pouch included
            </p>
          </div>

          {/* Colour & Variant Selector */}
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-wider text-[#240F07]/70">
                Shade: <strong className="text-[#240F07]">{currentColorName}</strong>
              </span>
              <span
                className={cn(
                  "font-medium",
                  currentStock > 5
                    ? "text-[#3C6A36]"
                    : currentStock > 0
                    ? "text-[#A57554]"
                    : "text-[#500E14]"
                )}
              >
                {currentStock > 5
                  ? "In Stock — Ready to Dispatch"
                  : currentStock > 0
                  ? `Only ${currentStock} left in atelier`
                  : "Currently Sold Out"}
              </span>
            </div>

            {product.variants && product.variants.length > 0 ? (
              <div className="mt-2.5 flex items-center gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-label={variant.colorName}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs transition-colors",
                      selectedVariantId === variant.id
                        ? "border-[#500E14] bg-[#FAEAD9] font-semibold text-[#240F07]"
                        : "border-[#CCA888]/60 bg-[#FFFBF0] text-[#240F07]/80"
                    )}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-[#240F07]/20 flex items-center justify-center"
                      style={{ backgroundColor: variant.colorHex }}
                    >
                      {selectedVariantId === variant.id && (
                        <Check className="w-2.5 h-2.5 text-[#FFFBF0]" />
                      )}
                    </span>
                    {variant.colorName}
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-[#CCA888]/50 bg-[#FFFBF0] text-xs">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-[#240F07]/20"
                  style={{ backgroundColor: currentColorHex }}
                />
                <span>{currentColorName}</span>
              </div>
            )}
          </div>

          {/* Quantity & Primary CTAs */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              {/* Quantity selector */}
              <div className="inline-flex items-center border border-[#CCA888] rounded-sm bg-[#FFFBF0] h-11">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 h-full text-[#240F07] hover:text-[#500E14]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-semibold text-[#240F07]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(currentStock || 10, q + 1))
                  }
                  aria-label="Increase quantity"
                  className="px-3 h-full text-[#240F07] hover:text-[#500E14]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={currentStock === 0}
                onClick={() => addToCart(product, quantity, selectedVariantId)}
                className="flex-1 h-11 bg-[#500E14] hover:bg-[#3B090E] disabled:opacity-50 text-[#FFFBF0] text-sm font-medium tracking-wide rounded-sm flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className="h-11 w-11 border border-[#CCA888] hover:border-[#500E14] bg-[#FFFBF0] rounded-sm flex items-center justify-center text-[#240F07]"
              >
                <Heart
                  className={cn(
                    "w-5 h-5",
                    wishlisted && "fill-[#500E14] text-[#500E14]"
                  )}
                />
              </button>
            </div>

            <button
              type="button"
              disabled={currentStock === 0}
              onClick={handleBuyNow}
              className="w-full h-11 bg-[#CCA888] hover:bg-[#b9926f] disabled:opacity-50 text-[#240F07] text-sm font-semibold tracking-wide rounded-sm transition-colors"
            >
              Buy Now
            </button>
          </div>

          {/* Delivery PIN code checker */}
          <div className="mt-6 p-4 bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#240F07] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#500E14]" />
              Check Delivery Availability
            </p>
            <form onSubmit={handlePincodeCheck} className="mt-2.5 flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit PIN code"
                className="flex-1 bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm text-[#240F07] rounded-sm focus:outline-none focus:border-[#500E14]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#240F07] text-[#FFFBF0] text-xs font-medium tracking-wide rounded-sm hover:bg-[#500E14] transition-colors"
              >
                Check
              </button>
            </form>
            {pincodeResult && (
              <p
                className={cn(
                  "mt-2 text-xs leading-relaxed",
                  pincodeResult.valid ? "text-[#3C6A36]" : "text-[#500E14]"
                )}
              >
                {pincodeResult.message}
              </p>
            )}
          </div>

          {/* Luxury Specifications Tabs */}
          <div className="mt-6 border border-[#CCA888]/50 rounded-sm bg-[#FFFBF0]">
            <div className="flex border-b border-[#CCA888]/40 bg-[#FAEAD9]/60">
              {(
                [
                  { id: "details", label: "Saree Details" },
                  { id: "care", label: "Silk & Care" },
                  { id: "shipping", label: "Shipping & Returns" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex-1 py-2.5 px-3 text-xs sm:text-sm font-medium transition-colors border-b-2",
                    activeTab === tab.id
                      ? "border-[#500E14] text-[#500E14] bg-[#FFFBF0]"
                      : "border-transparent text-[#240F07]/70 hover:text-[#240F07]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-5 text-sm text-[#240F07]/85 leading-relaxed">
              {activeTab === "details" && (
                <div className="space-y-3">
                  <p>{product.description}</p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#F2E0CC] text-xs">
                    <div>
                      <dt className="text-[#A57554] uppercase tracking-wider">
                        Fabric &amp; Weave
                      </dt>
                      <dd className="font-semibold text-[#240F07] mt-0.5">
                        {product.fabric}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#A57554] uppercase tracking-wider">
                        Saree Length
                      </dt>
                      <dd className="font-semibold text-[#240F07] mt-0.5">
                        {product.sareeLength}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[#A57554] uppercase tracking-wider">
                        Blouse Piece
                      </dt>
                      <dd className="font-semibold text-[#240F07] mt-0.5">
                        {product.blouseDetails}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {activeTab === "care" && (
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <p className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#A57554] shrink-0 mt-0.5" />
                    <span>{product.careInstructions}</span>
                  </p>
                  <p className="text-[#240F07]/70">
                    Handwoven zari and pure silk threads carry gentle natural variations—the authentic signature of loom craftsmanship.
                  </p>
                </div>
              )}

              {activeTab === "shipping" && (
                <div className="space-y-2 text-xs sm:text-sm">
                  <p className="flex items-start gap-2">
                    <Truck className="w-4 h-4 text-[#500E14] shrink-0 mt-0.5" />
                    <span>
                      Free insured shipping across India on orders above ₹999. Dispatched within 24–48 hours in protective heirloom packaging.
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#500E14] shrink-0 mt-0.5" />
                    <span>
                      7-day easy return or exchange for unused sarees with original fold and tags intact.
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <section className="mt-14 pt-10 border-t border-[#CCA888]/40">
        <OrnamentalDivider
          title="Patron Reviews"
          subtitle="Verified impressions from our saree community"
        />

        {reviews.length === 0 ? (
          <p className="mt-6 text-center text-sm text-[#240F07]/70">
            Be the first patron to review this handloom saree after your purchase.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#FFFBF0] border border-[#CCA888]/45 rounded-sm p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#CCA888] text-[#CCA888]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#3C6A36] font-medium">
                    Verified Buyer
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#240F07]">
                  {rev.title}
                </h3>
                <p className="mt-1 text-sm text-[#240F07]/80 leading-relaxed">
                  {rev.comment}
                </p>
                <p className="mt-3 text-xs text-[#A57554]">
                  — {rev.customerName}, {rev.city}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#CCA888]/40">
          <OrnamentalDivider
            title="You May Also Adore"
            subtitle="Complementary drapes curated from similar weaves and occasions"
          />
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {relatedProducts.map((rel, idx) => (
              <ProductCard key={rel.id} product={rel} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewedProducts.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#CCA888]/40">
          <OrnamentalDivider title="Recently Viewed" />
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {recentlyViewedProducts.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
