import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { PRODUCTS } from "@/data/catalog";

const imageSchema = z.object({
  cloudinaryPublicId: z.string().min(1),
  cloudinaryUrl: z.string().url().optional().or(z.literal("")),
  altText: z.string().min(1),
  isPrimary: z.boolean().default(false),
});

const variantSchema = z.object({
  sku: z.string().min(2),
  colorName: z.string().min(1),
  colorHex: z.string().min(4),
  price: z.number().positive(),
  originalPrice: z.number().positive(),
  stock: z.number().int().min(0),
});

const createProductSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  slug: z.string().min(2, "Slug is required"),
  subtitle: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  categorySlug: z.string().min(1, "Category is required"),
  fabric: z.string().min(1, "Fabric is required"),
  occasions: z.array(z.string()).default([]),
  price: z.number().positive(),
  originalPrice: z.number().positive(),
  badge: z.enum(["Best Seller", "New", "Trending", "Bridal"]).nullable().optional(),
  sareeLength: z.string().min(2),
  blouseDetails: z.string().min(2),
  colorName: z.string().min(1),
  colorHex: z.string().min(4),
  careInstructions: z.string().min(4),
  stock: z.number().int().min(0),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isNewArrival: z.boolean().default(true),
  isActive: z.boolean().default(true),
  images: z.array(imageSchema).min(1, "Upload at least one Cloudinary product image"),
  variants: z.array(variantSchema).optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({
      databaseConnected: false,
      products: PRODUCTS.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle,
        categorySlug: p.categorySlug,
        categoryName: p.categoryName,
        fabric: p.fabric,
        price: p.price,
        originalPrice: p.originalPrice,
        discountPercent: p.discountPercent,
        badge: p.badge ?? null,
        stock: p.stock,
        colorName: p.colorName,
        colorHex: p.colorHex,
        isActive: true,
        isBestSeller: p.isBestSeller,
        isNewArrival: p.isNewArrival,
        images: p.images,
      })),
    });
  }

  const { data, error } = await supabase
    .from("products")
    .select(
      `
      *,
      category:categories(id, slug, name),
      images:product_images(id, cloudinary_public_id, cloudinary_url, alt_text, display_order, is_primary),
      variants:product_variants(id, sku, color_name, color_hex, price, original_price, stock)
    `
    )
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    databaseConnected: true,
    products: (data ?? []).map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      subtitle: row.subtitle ?? "",
      description: row.description,
      categorySlug: row.category?.slug ?? "",
      categoryName: row.category?.name ?? "Uncategorized",
      fabric: row.fabric,
      occasions: row.occasions ?? [],
      price: Number(row.price),
      originalPrice: Number(row.original_price),
      discountPercent: Number(row.discount_percent ?? 0),
      badge: row.badge ?? null,
      stock: row.stock,
      colorName: row.color_name,
      colorHex: row.color_hex,
      isActive: row.is_active,
      isFeatured: row.is_featured,
      isBestSeller: row.is_best_seller,
      isNewArrival: row.is_new_arrival,
      images: (row.images ?? [])
        .sort(
          (a: { display_order?: number }, b: { display_order?: number }) =>
            (a.display_order ?? 0) - (b.display_order ?? 0)
        )
        .map(
          (img: {
            cloudinary_public_id: string;
            cloudinary_url?: string;
            alt_text: string;
            is_primary?: boolean;
          }) => ({
            publicId: img.cloudinary_public_id,
            url: img.cloudinary_url || undefined,
            alt: img.alt_text,
            isPrimary: img.is_primary,
            width: 800,
            height: 960,
          })
        ),
      variants: row.variants ?? [],
    })),
  });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Supabase admin database is not configured (missing NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY). Add your keys to .env.local to save products.",
      },
      { status: 503 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = createProductSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid product data." },
      { status: 400 }
    );
  }

  const input = parsed.data;

  // Resolve or auto-create category row in Supabase
  let categoryId: string | null = null;
  const { data: existingCat } = await supabase
    .from("categories")
    .select("id")
    .eq("slug", input.categorySlug)
    .single();

  if (existingCat) {
    categoryId = existingCat.id;
  } else {
    const label = input.categorySlug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    const { data: createdCat } = await supabase
      .from("categories")
      .insert({
        slug: input.categorySlug,
        name: label,
        short_name: label,
        display_order: 10,
      })
      .select("id")
      .single();
    categoryId = createdCat?.id ?? null;
  }

  const { data: createdProduct, error: productError } = await supabase
    .from("products")
    .insert({
      slug: input.slug.trim().toLowerCase(),
      name: input.name.trim(),
      subtitle: input.subtitle?.trim() || null,
      description: input.description.trim(),
      category_id: categoryId,
      fabric: input.fabric,
      occasions: input.occasions,
      price: input.price,
      original_price: Math.max(input.originalPrice, input.price),
      badge: input.badge ?? null,
      saree_length: input.sareeLength,
      blouse_details: input.blouseDetails,
      color_name: input.colorName,
      color_hex: input.colorHex,
      care_instructions: input.careInstructions,
      stock: input.stock,
      is_featured: input.isFeatured,
      is_best_seller: input.isBestSeller,
      is_new_arrival: input.isNewArrival,
      is_active: input.isActive,
    })
    .select("id, slug")
    .single();

  if (productError || !createdProduct) {
    return NextResponse.json(
      { error: productError?.message || "Failed to create product." },
      { status: 500 }
    );
  }

  // Persist Cloudinary image URLs and public IDs
  const imageRows = input.images.map((img, idx) => ({
    product_id: createdProduct.id,
    cloudinary_public_id: img.cloudinaryPublicId,
    cloudinary_url: img.cloudinaryUrl || null,
    alt_text: img.altText,
    display_order: idx,
    is_primary: img.isPrimary || idx === 0,
  }));

  const { error: imgError } = await supabase.from("product_images").insert(imageRows);
  if (imgError) {
    return NextResponse.json({ error: imgError.message }, { status: 500 });
  }

  if (input.variants && input.variants.length > 0) {
    const { error: varError } = await supabase.from("product_variants").insert(
      input.variants.map((v) => ({
        product_id: createdProduct.id,
        sku: v.sku.trim(),
        color_name: v.colorName,
        color_hex: v.colorHex,
        price: v.price,
        original_price: Math.max(v.originalPrice, v.price),
        stock: v.stock,
      }))
    );
    if (varError) {
      return NextResponse.json({ error: varError.message }, { status: 500 });
    }
  }

  return NextResponse.json({ success: true, product: createdProduct }, { status: 201 });
}
