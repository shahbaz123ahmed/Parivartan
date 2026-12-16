"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Plus, Save, Trash2 } from "lucide-react";
import {
  CloudinaryUploader,
  type UploadedProductImage,
} from "@/components/admin/CloudinaryUploader";
import { CATEGORIES, FABRICS, OCCASIONS } from "@/data/catalog";
import { calculateDiscountPercent } from "@/lib/utils";

const productFormSchema = z.object({
  name: z.string().min(2, "Saree name is required"),
  slug: z
    .string()
    .min(2, "URL slug is required")
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens only"),
  subtitle: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  categorySlug: z.string().min(1, "Select a category"),
  fabric: z.string().min(1, "Select a fabric"),
  occasions: z.array(z.string()),
  price: z.number().positive("Enter a valid selling price"),
  originalPrice: z.number().positive("Enter a valid MRP"),
  badge: z.string().optional(),
  sareeLength: z.string().min(2, "Saree length is required"),
  blouseDetails: z.string().min(2, "Blouse details are required"),
  colorName: z.string().min(1, "Shade name is required"),
  colorHex: z.string().min(4),
  careInstructions: z.string().min(4),
  stock: z.number().int().min(0),
  isFeatured: z.boolean(),
  isBestSeller: z.boolean(),
  isNewArrival: z.boolean(),
  isActive: z.boolean(),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

export interface ProductVariantDraft {
  sku: string;
  colorName: string;
  colorHex: string;
  price: number;
  originalPrice: number;
  stock: number;
}

export interface ProductInitialData extends Partial<ProductFormValues> {
  id?: string;
  images?: UploadedProductImage[];
  variants?: ProductVariantDraft[];
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function ProductForm({
  mode,
  initialData,
}: {
  mode: "create" | "edit";
  initialData?: ProductInitialData;
}) {
  const router = useRouter();
  const [images, setImages] = useState<UploadedProductImage[]>(
    initialData?.images ?? []
  );
  const [variants, setVariants] = useState<ProductVariantDraft[]>(
    initialData?.variants ?? []
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      slug: initialData?.slug ?? "",
      subtitle: initialData?.subtitle ?? "",
      description: initialData?.description ?? "",
      categorySlug: initialData?.categorySlug ?? CATEGORIES[0].slug,
      fabric: initialData?.fabric ?? FABRICS[0],
      occasions: initialData?.occasions ?? ["wedding", "festive"],
      price: initialData?.price ?? 4999,
      originalPrice: initialData?.originalPrice ?? 6999,
      badge: initialData?.badge ?? "New",
      sareeLength:
        initialData?.sareeLength ?? "5.5 meters (plus 0.8m unstitched blouse piece)",
      blouseDetails:
        initialData?.blouseDetails ??
        "Includes 0.8m matching unstitched zari-bordered blouse piece",
      colorName: initialData?.colorName ?? "Royal Burgundy",
      colorHex: initialData?.colorHex ?? "#500E14",
      careInstructions:
        initialData?.careInstructions ??
        "Dry clean only. Store wrapped in pure unbleached muslin cloth away from direct sunlight.",
      stock: initialData?.stock ?? 10,
      isFeatured: initialData?.isFeatured ?? false,
      isBestSeller: initialData?.isBestSeller ?? false,
      isNewArrival: initialData?.isNewArrival ?? true,
      isActive: initialData?.isActive ?? true,
    },
  });

  const watchedName = useWatch({ control, name: "name" });
  const watchedPrice = useWatch({ control, name: "price" });
  const watchedOriginal = useWatch({ control, name: "originalPrice" });
  const watchedOccasions = useWatch({ control, name: "occasions" });
  const watchedColorHex = useWatch({ control, name: "colorHex" });

  const discountPct = calculateDiscountPercent(
    Number(watchedPrice || 0),
    Number(watchedOriginal || 0)
  );

  const toggleOccasion = (slug: string) => {
    const current = watchedOccasions ?? [];
    setValue(
      "occasions",
      current.includes(slug)
        ? current.filter((o) => o !== slug)
        : [...current, slug]
    );
  };

  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      {
        sku: `PRV-${Date.now().toString().slice(-5)}-${prev.length + 1}`,
        colorName: "Antique Gold",
        colorHex: "#CCA888",
        price: Number(watchedPrice || 4999),
        originalPrice: Number(watchedOriginal || 6999),
        stock: 5,
      },
    ]);
  };

  const onSubmit = async (values: ProductFormValues) => {
    setServerError(null);
    setSuccessMsg(null);

    if (images.length === 0) {
      setServerError(
        "Please upload at least one saree image to Cloudinary (or attach a Cloudinary asset)."
      );
      return;
    }

    const payload = {
      ...values,
      badge: values.badge && values.badge !== "none" ? values.badge : null,
      images,
      variants,
    };

    try {
      const endpoint =
        mode === "create"
          ? "/api/admin/products"
          : `/api/admin/products/${initialData?.id}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setServerError(data.error || "Failed to save saree product.");
        return;
      }

      setSuccessMsg(
        mode === "create"
          ? "Saree added to your catalog successfully."
          : "Saree changes saved successfully."
      );
      if (mode === "create") {
        setTimeout(() => {
          router.push("/admin/products");
          router.refresh();
        }, 700);
      } else {
        router.refresh();
      }
    } catch {
      setServerError("Network error while saving saree product.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {serverError && (
        <div className="p-4 bg-[#500E14]/10 border border-[#500E14]/40 rounded-sm flex items-start gap-2.5 text-sm text-[#500E14]">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-[#3C6A36]/10 border border-[#3C6A36]/40 rounded-sm flex items-start gap-2.5 text-sm text-[#3C6A36]">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Columns: Core Details + Cloudinary Uploader */}
        <div className="lg:col-span-8 space-y-6">
          {/* Basic Info */}
          <section className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-2.5">
              1. Saree Identity &amp; Narrative
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Saree Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Royal Katan Banarasi Silk Saree"
                  {...register("name")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.name.message}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs uppercase tracking-wider text-[#240F07]/75">
                    URL Slug *
                  </label>
                  <button
                    type="button"
                    onClick={() => setValue("slug", slugify(watchedName || ""))}
                    className="text-[11px] text-[#500E14] hover:underline"
                  >
                    Auto-generate from Name
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="royal-katan-banarasi-silk-saree"
                  {...register("slug")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.slug && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.slug.message}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Editorial Subtitle
                </label>
                <input
                  type="text"
                  placeholder="Handwoven Katan Silk with Antique Gold Kadhua Zari"
                  {...register("subtitle")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Craftsmanship Description *
                </label>
                <textarea
                  rows={4}
                  {...register("description")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-[#500E14]">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Cloudinary Uploader */}
          <section className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-2.5">
              2. Cloudinary Product Gallery
            </h2>
            <CloudinaryUploader
              images={images}
              productName={watchedName || "Saree"}
              onChange={setImages}
            />
          </section>

          {/* Specifications */}
          <section className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-2.5">
              3. Weave Specifications &amp; Care
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Saree Length *
                </label>
                <input
                  type="text"
                  {...register("sareeLength")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Blouse Piece Details *
                </label>
                <input
                  type="text"
                  {...register("blouseDetails")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Primary Shade Name *
                </label>
                <input
                  type="text"
                  {...register("colorName")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Shade Swatch Hex *
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={watchedColorHex || "#500E14"}
                    onChange={(e) => setValue("colorHex", e.target.value)}
                    className="w-10 h-9 border border-[#CCA888] rounded-sm cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    {...register("colorHex")}
                    className="flex-1 bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Care Instructions *
                </label>
                <input
                  type="text"
                  {...register("careInstructions")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
                />
              </div>
            </div>
          </section>

          {/* Colour Variants */}
          <section className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F2E0CC] pb-2.5">
              <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                4. Colour / Weave Variants (Optional)
              </h2>
              <button
                type="button"
                onClick={addVariant}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#500E14] text-[#500E14] hover:bg-[#500E14] hover:text-[#FFFBF0] text-xs font-medium rounded-sm transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Variant
              </button>
            </div>

            {variants.length === 0 ? (
              <p className="text-xs text-[#240F07]/65">
                No additional colour variants added. The saree will use its primary shade and pricing.
              </p>
            ) : (
              <div className="space-y-3">
                {variants.map((variant, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 p-3 bg-[#FBF4E8] border border-[#CCA888]/50 rounded-sm items-end"
                  >
                    <div>
                      <label className="block text-[10px] uppercase text-[#240F07]/70 mb-1">
                        SKU
                      </label>
                      <input
                        type="text"
                        value={variant.sku}
                        onChange={(e) => {
                          const v = e.target.value;
                          setVariants((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, sku: v } : item))
                          );
                        }}
                        className="w-full bg-[#FFFBF0] border border-[#CCA888]/60 px-2 py-1.5 text-xs rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-[#240F07]/70 mb-1">
                        Shade
                      </label>
                      <input
                        type="text"
                        value={variant.colorName}
                        onChange={(e) => {
                          const v = e.target.value;
                          setVariants((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, colorName: v } : item
                            )
                          );
                        }}
                        className="w-full bg-[#FFFBF0] border border-[#CCA888]/60 px-2 py-1.5 text-xs rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-[#240F07]/70 mb-1">
                        Hex
                      </label>
                      <input
                        type="color"
                        value={variant.colorHex}
                        onChange={(e) => {
                          const v = e.target.value;
                          setVariants((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, colorHex: v } : item
                            )
                          );
                        }}
                        className="w-full h-7 bg-[#FFFBF0] border border-[#CCA888]/60 rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-[#240F07]/70 mb-1">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        value={variant.price}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setVariants((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, price: v } : item
                            )
                          );
                        }}
                        className="w-full bg-[#FFFBF0] border border-[#CCA888]/60 px-2 py-1.5 text-xs rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-[#240F07]/70 mb-1">
                        Stock
                      </label>
                      <input
                        type="number"
                        value={variant.stock}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setVariants((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, stock: v } : item
                            )
                          );
                        }}
                        className="w-full bg-[#FFFBF0] border border-[#CCA888]/60 px-2 py-1.5 text-xs rounded-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setVariants((prev) => prev.filter((_, i) => i !== idx))
                      }
                      aria-label="Remove variant"
                      className="h-7 px-2 border border-[#500E14]/40 text-[#500E14] rounded-sm flex items-center justify-center hover:bg-[#500E14] hover:text-[#FFFBF0]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right 4 Columns: Pricing, Stock, Category, Flags */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-2.5">
              Pricing &amp; Inventory
            </h2>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                {...register("price", { valueAsNumber: true })}
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-[#500E14]">{errors.price.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Original MRP (₹) *
              </label>
              <input
                type="number"
                {...register("originalPrice", { valueAsNumber: true })}
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              />
              {discountPct > 0 && (
                <p className="mt-1 text-xs font-semibold text-[#3C6A36]">
                  Calculated Discount: {discountPct}% OFF
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Atelier Stock Units *
              </label>
              <input
                type="number"
                {...register("stock", { valueAsNumber: true })}
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Merchandising Badge
              </label>
              <select
                {...register("badge")}
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              >
                <option value="none">None</option>
                <option value="Best Seller">Best Seller</option>
                <option value="New">New</option>
                <option value="Trending">Trending</option>
                <option value="Bridal">Bridal</option>
              </select>
            </div>
          </section>

          <section className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-2.5">
              Classification
            </h2>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Category *
              </label>
              <select
                {...register("categorySlug")}
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Fabric *
              </label>
              <select
                {...register("fabric")}
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              >
                {FABRICS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-2">
                Occasions
              </label>
              <div className="flex flex-wrap gap-1.5">
                {OCCASIONS.map((occ) => {
                  const selected = (watchedOccasions ?? []).includes(occ.slug);
                  return (
                    <button
                      key={occ.slug}
                      type="button"
                      onClick={() => toggleOccasion(occ.slug)}
                      className={`px-2.5 py-1 text-xs rounded-sm border transition-colors ${
                        selected
                          ? "bg-[#500E14] text-[#FFFBF0] border-[#500E14]"
                          : "bg-[#FBF4E8] text-[#240F07] border-[#CCA888]/60"
                      }`}
                    >
                      {occ.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-[#F2E0CC] space-y-2 text-xs">
              {[
                { name: "isActive", label: "Published & Visible in Storefront" },
                { name: "isFeatured", label: "Featured on Editorial Highlights" },
                { name: "isBestSeller", label: "Show in Best Sellers Section" },
                { name: "isNewArrival", label: "Show in New Arrivals Section" },
              ].map((flag) => (
                <label
                  key={flag.name}
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    {...register(flag.name as keyof ProductFormValues)}
                    className="accent-[#500E14] w-4 h-4"
                  />
                  <span>{flag.label}</span>
                </label>
              ))}
            </div>
          </section>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-5 bg-[#500E14] hover:bg-[#3B090E] disabled:opacity-60 text-[#FFFBF0] text-sm font-medium tracking-wide rounded-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4 text-[#CCA888]" />
            {isSubmitting
              ? "Saving Saree..."
              : mode === "create"
              ? "Publish Saree to Store"
              : "Save Product Changes"}
          </button>
        </div>
      </div>
    </form>
  );
}
