import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { CATEGORIES } from "@/data/catalog";

const categorySchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(2),
  name: z.string().min(2),
  shortName: z.string().min(2),
  description: z.string().optional(),
  displayOrder: z.number().int().min(0).default(1),
  isActive: z.boolean().default(true),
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
      categories: CATEGORIES.map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        shortName: c.shortName,
        description: c.description,
        displayOrder: c.displayOrder,
        isActive: true,
      })),
    });
  }

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    databaseConnected: true,
    categories: (data ?? []).map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      shortName: row.short_name,
      description: row.description ?? "",
      displayOrder: row.display_order,
      isActive: row.is_active,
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
      { error: "Supabase admin database is not configured." },
      { status: 503 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid category payload." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const payload = {
    slug: d.slug.trim().toLowerCase(),
    name: d.name.trim(),
    short_name: d.shortName.trim(),
    description: d.description?.trim() || null,
    display_order: d.displayOrder,
    is_active: d.isActive,
  };

  const { data, error } = d.id
    ? await supabase.from("categories").update(payload).eq("id", d.id).select("*").single()
    : await supabase.from("categories").upsert(payload, { onConflict: "slug" }).select("*").single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, category: data });
}
