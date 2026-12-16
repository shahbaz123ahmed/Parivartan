import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { PRODUCTS } from "@/data/catalog";

const updateProductSchema = z.object({
  name: z.string().min(2).optional(),
  slug: z.string().min(2).optional(),
  subtitle: z.string().optional(),
  description: z.string().min(10).optional(),
  categorySlug: z.string().optional(),
  fabric: z.string().optional(),
  occasions: z.array(z.string()).optional(),
  price: z.number().positive().optional(),
  originalPrice: z.number().positive().optional(),
  badge: z.enum(["Best Seller", "New", "Trending", "Bridal"]).nullable().optional(),
  sareeLength: z.string().optional(),
  blouseDetails: z.string().optional(),
  colorName: z.string().optional(),
  colorHex: z.string().optional(),
  careInstructions: z.string().optional(),
  stock: z.number().int().min(0).optional(),
  isFeatured: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  isActive: z.boolean().optional(),
  images: z
    .array(
      z.object({
        cloudinaryPublicId: z.string().min(1),
        cloudinaryUrl: z.string().optional(),
        altText: z.string().min(1),
        isPrimary: z.boolean().default(false),
      })
    )
    .optional(),
  variants: z
    .array(
      z.object({
        sku: z.string().min(2),
        colorName: z.string().min(1),
        colorHex: z.string().min(4),
        price: z.number().positive(),
        originalPrice: z.number().positive(),
        stock: z.number().int().min(0),
      })
    )
    .optional(),
});

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    const found = PRODUCTS.find((p) => p.id === id || p.slug === id);
    if (!found) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    return NextResponse.json({
      databaseConnected: false,
      product: {
        ...found,
        badge: found.badge ?? "none",
        isActive: true,
        images: found.images.map((img, idx) => ({
          cloudinaryPublicId: img.publicId || "",
          cloudinaryUrl: img.url || "",
          altText: img.alt,
          isPrimary: idx === 0,
        })),
        variants: found.variants ?? [],
      },
    });
  }

  const { data, error } = await supabase
    .from("products")
    .select(
      `
      *,
      category:categories(slug, name),
      images:product_images(id, cloudinary_public_id, cloudinary_url, alt_text, display_order, is_primary),
      variants:product_variants(id, sku, color_name, color_hex, price, original_price, stock)
    `
    )
    .eq("id", id)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({
    databaseConnected: true,
    product: {
      id: data.id,
      slug: data.slug,
      name: data.name,
      subtitle: data.subtitle ?? "",
      description: data.description,
      categorySlug: data.category?.slug ?? "",
      fabric: data.fabric,
      occasions: data.occasions ?? [],
      price: Number(data.price),
      originalPrice: Number(data.original_price),
      badge: data.badge ?? null,
      sareeLength: data.saree_length,
      blouseDetails: data.blouse_details,
      colorName: data.color_name,
      colorHex: data.color_hex,
      careInstructions: data.care_instructions,
      stock: data.stock,
      isFeatured: data.is_featured,
      isBestSeller: data.is_best_seller,
      isNewArrival: data.is_new_arrival,
      isActive: data.is_active,
      images: (data.images ?? [])
        .sort(
          (a: { display_order?: number }, b: { display_order?: number }) =>
            (a.display_order ?? 0) - (b.display_order ?? 0)
        )
        .map(
          (img: {
            cloudinary_public_id: string;
            cloudinary_url?: string;
            alt_text: string;
            is_primary: boolean;
          }) => ({
            cloudinaryPublicId: img.cloudinary_public_id,
            cloudinaryUrl: img.cloudinary_url ?? "",
            altText: img.alt_text,
            isPrimary: img.is_primary,
          })
        ),
      variants: (data.variants ?? []).map(
        (v: {
          sku: string;
          color_name: string;
          color_hex: string;
          price: number;
          original_price: number;
          stock: number;
        }) => ({
          sku: v.sku,
          colorName: v.color_name,
          colorHex: v.color_hex,
          price: Number(v.price),
          originalPrice: Number(v.original_price),
          stock: v.stock,
        })
      ),
    },
  });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase admin database is not configured." },
      { status: 503 }
    );
  }

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = updateProductSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid update payload." },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const updatePayload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (input.name !== undefined) updatePayload.name = input.name.trim();
  if (input.slug !== undefined) updatePayload.slug = input.slug.trim().toLowerCase();
  if (input.subtitle !== undefined) updatePayload.subtitle = input.subtitle.trim();
  if (input.description !== undefined) updatePayload.description = input.description.trim();
  if (input.fabric !== undefined) updatePayload.fabric = input.fabric;
  if (input.occasions !== undefined) updatePayload.occasions = input.occasions;
  if (input.price !== undefined) updatePayload.price = input.price;
  if (input.originalPrice !== undefined) updatePayload.original_price = input.originalPrice;
  if (input.badge !== undefined) updatePayload.badge = input.badge;
  if (input.sareeLength !== undefined) updatePayload.saree_length = input.sareeLength;
  if (input.blouseDetails !== undefined) updatePayload.blouse_details = input.blouseDetails;
  if (input.colorName !== undefined) updatePayload.color_name = input.colorName;
  if (input.colorHex !== undefined) updatePayload.color_hex = input.colorHex;
  if (input.careInstructions !== undefined) updatePayload.care_instructions = input.careInstructions;
  if (input.stock !== undefined) updatePayload.stock = input.stock;
  if (input.isFeatured !== undefined) updatePayload.is_featured = input.isFeatured;
  if (input.isBestSeller !== undefined) updatePayload.is_best_seller = input.isBestSeller;
  if (input.isNewArrival !== undefined) updatePayload.is_new_arrival = input.isNewArrival;
  if (input.isActive !== undefined) updatePayload.is_active = input.isActive;

  if (input.categorySlug) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", input.categorySlug)
      .single();
    if (cat) updatePayload.category_id = cat.id;
  }

  const { error: updateErr } = await supabase
    .from("products")
    .update(updatePayload)
    .eq("id", id);

  if (updateErr) {
    return NextResponse.json({ error: updateErr.message }, { status: 500 });
  }

  if (input.images) {
    await supabase.from("product_images").delete().eq("product_id", id);
    if (input.images.length > 0) {
      await supabase.from("product_images").insert(
        input.images.map((img, idx) => ({
          product_id: id,
          cloudinary_public_id: img.cloudinaryPublicId,
          cloudinary_url: img.cloudinaryUrl || null,
          alt_text: img.altText,
          display_order: idx,
          is_primary: img.isPrimary || idx === 0,
        }))
      );
    }
  }

  if (input.variants) {
    await supabase.from("product_variants").delete().eq("product_id", id);
    if (input.variants.length > 0) {
      await supabase.from("product_variants").insert(
        input.variants.map((v) => ({
          product_id: id,
          sku: v.sku.trim(),
          color_name: v.colorName,
          color_hex: v.colorHex,
          price: v.price,
          original_price: Math.max(v.originalPrice, v.price),
          stock: v.stock,
        }))
      );
    }
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase admin database is not configured." },
      { status: 503 }
    );
  }

  const { id } = await params;
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
