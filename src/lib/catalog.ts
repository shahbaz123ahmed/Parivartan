import {
  CATEGORIES,
  INITIAL_REVIEWS,
  OCCASIONS,
  PRODUCTS,
} from "@/data/catalog";
import { CATEGORY_MEDIA, PRODUCT_MEDIA_MAP } from "@/config/media";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  Category,
  Occasion,
  Product,
  ProductFilterParams,
  ProductReview,
} from "@/types";

/**
 * Reusable data-access layer.
 * Reads from Supabase when configured and populated; falls back gracefully
 * to the curated catalog dataset so all pages render cleanly out-of-the-box.
 */

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((row) => {
          const localMedia = CATEGORY_MEDIA[row.slug];
          return {
            id: row.id,
            slug: row.slug,
            name: row.name,
            shortName: row.short_name || row.name,
            description: row.description || "",
            displayOrder: row.display_order,
            image: localMedia
              ? {
                  ...localMedia,
                  alt: localMedia.alt || `${row.name} collection`,
                }
              : {
                  publicId: row.cloudinary_public_id || `parivartan/categories/${row.slug}`,
                  url: row.cloudinary_url || undefined,
                  alt: `${row.name} collection`,
                  width: 1027,
                  height: 1531,
                  placeholderTitle: row.short_name || row.name,
                  placeholderSubtitle: "1027×1531",
                  placeholderTone: "burgundy",
                },
          };
        });
      }
    }
  } catch {
    // Fall back to curated catalog data if Supabase is not configured yet
  }

  return CATEGORIES;
}

export function getOccasions(): Occasion[] {
  return OCCASIONS;
}

export async function getProducts(filters: ProductFilterParams = {}): Promise<{
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}> {
  let sourceProducts = [...PRODUCTS];

  // Try fetching from Supabase when configured
  try {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .select(
          `
          *,
          category:categories(slug, name),
          images:product_images(cloudinary_public_id, cloudinary_url, alt_text, display_order, is_primary),
          variants:product_variants(id, sku, color_name, color_hex, price, original_price, stock, cloudinary_public_id, cloudinary_url)
        `
        )
        .eq("is_active", true);

      if (!error && data && data.length > 0) {
        sourceProducts = data.map((row) => {
          const fallbackImages = PRODUCT_MEDIA_MAP[row.slug] || [
            {
              publicId: `parivartan/products/${row.slug}-1`,
              alt: row.name,
              width: 800,
              height: 960,
              placeholderTitle: row.name,
              placeholderTone: "burgundy" as const,
            },
          ];

          const dbImages = Array.isArray(row.images) && row.images.length > 0
            ? [...row.images]
                .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
                .map((img) => ({
                  publicId: img.cloudinary_public_id,
                  url: img.cloudinary_url || undefined,
                  alt: img.alt_text || row.name,
                  width: 800,
                  height: 960,
                  placeholderTitle: row.name,
                  placeholderTone: "burgundy" as const,
                }))
            : fallbackImages;

          return {
            id: row.id,
            slug: row.slug,
            name: row.name,
            subtitle: row.subtitle || "",
            description: row.description,
            categorySlug: row.category?.slug || "silk-sarees",
            categoryName: row.category?.name || "Silk Sarees",
            fabric: row.fabric,
            weave: row.weave || undefined,
            work: row.work || undefined,
            occasions: row.occasions || [],
            price: Number(row.price),
            originalPrice: Number(row.original_price),
            discountPercent: Number(row.discount_percent ?? 0),
            badge: row.badge || undefined,
            sareeLength: row.saree_length,
            blouseDetails: row.blouse_details,
            colorName: row.color_name,
            colorHex: row.color_hex,
            careInstructions: row.care_instructions,
            stock: row.stock,
            rating: 4.9,
            reviewCount: 40,
            isFeatured: Boolean(row.is_featured),
            isBestSeller: Boolean(row.is_best_seller),
            isNewArrival: Boolean(row.is_new_arrival),
            images: dbImages,
            variants: Array.isArray(row.variants)
              ? row.variants.map(
                  (v: {
                    id: string;
                    sku: string;
                    color_name: string;
                    color_hex: string;
                    price: number | string;
                    original_price: number | string;
                    stock: number;
                  }) => ({
                    id: v.id,
                    sku: v.sku,
                    colorName: v.color_name,
                    colorHex: v.color_hex,
                    price: Number(v.price),
                    originalPrice: Number(v.original_price),
                    stock: v.stock,
                  })
                )
              : undefined,
            createdAt: row.created_at,
          };
        });
      }
    }
  } catch {
    // Use static catalog when Supabase isn't connected
  }

  let filtered = sourceProducts;

  if (filters.category && filters.category !== "all") {
    filtered = filtered.filter((p) => p.categorySlug === filters.category);
  }
  if (filters.fabric && filters.fabric !== "all") {
    filtered = filtered.filter(
      (p) => p.fabric.toLowerCase() === filters.fabric!.toLowerCase()
    );
  }
  if (filters.weave && filters.weave !== "all") {
    filtered = filtered.filter(
      (p) => (p.weave || "").toLowerCase() === filters.weave!.toLowerCase()
    );
  }
  if (filters.work && filters.work !== "all") {
    filtered = filtered.filter(
      (p) => (p.work || "").toLowerCase() === filters.work!.toLowerCase()
    );
  }
  if (filters.occasion && filters.occasion !== "all") {
    filtered = filtered.filter((p) =>
      p.occasions.includes(filters.occasion!.toLowerCase())
    );
  }
  if (filters.color && filters.color !== "all") {
    filtered = filtered.filter((p) =>
      p.colorName.toLowerCase().includes(filters.color!.toLowerCase())
    );
  }
  if (filters.availability === "in-stock") {
    filtered = filtered.filter((p) => p.stock > 0);
  } else if (filters.availability === "low-stock") {
    filtered = filtered.filter((p) => p.stock > 0 && p.stock <= 7);
  }
  if (typeof filters.minPrice === "number") {
    filtered = filtered.filter((p) => p.price >= filters.minPrice!);
  }
  if (typeof filters.maxPrice === "number") {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
  }
  if (filters.search && filters.search.trim().length > 0) {
    const q = filters.search.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q)
    );
  }

  switch (filters.sort) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "discount-desc":
      filtered.sort((a, b) => b.discountPercent - a.discountPercent);
      break;
    case "newest":
      filtered.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "popularity":
    default:
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
  }

  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.max(1, filters.pageSize ?? 12);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return {
    products: paginated,
    total,
    page,
    pageSize,
    totalPages,
  };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { products } = await getProducts({ pageSize: 100 });
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const { products } = await getProducts({ pageSize: 100 });
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.categorySlug === product.categorySlug ||
          p.occasions.some((occ) => product.occasions.includes(occ)))
    )
    .slice(0, limit);
}

export async function getBestSellers(limit = 4): Promise<Product[]> {
  const { products } = await getProducts({ pageSize: 100 });
  return products.filter((p) => p.isBestSeller).slice(0, limit);
}

export async function getNewArrivals(limit = 4): Promise<Product[]> {
  const { products } = await getProducts({ pageSize: 100 });
  return products.filter((p) => p.isNewArrival).slice(0, limit);
}

export function getReviewsForProduct(productId: string): ProductReview[] {
  return INITIAL_REVIEWS.filter((r) => r.productId === productId);
}
