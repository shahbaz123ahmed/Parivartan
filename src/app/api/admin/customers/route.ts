import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { INITIAL_REVIEWS } from "@/data/catalog";

const reviewActionSchema = z.object({
  type: z.enum(["review_toggle", "review_delete", "subscriber_delete"]),
  id: z.string().min(1),
  isApproved: z.boolean().optional(),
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
      profiles: [],
      reviews: INITIAL_REVIEWS.map((r) => ({
        id: r.id,
        customer_name: r.customerName,
        city: r.city,
        rating: r.rating,
        title: r.title,
        comment: r.comment,
        verified_purchase: r.verifiedPurchase,
        is_approved: true,
        created_at: r.createdAt,
      })),
      subscribers: [],
    });
  }

  const [profilesRes, reviewsRes, subscribersRes] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, full_name, phone, role, created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("product_reviews")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return NextResponse.json({
    databaseConnected: true,
    profiles: profilesRes.data ?? [],
    reviews: reviewsRes.data ?? [],
    subscribers: subscribersRes.data ?? [],
  });
}

export async function PATCH(req: Request) {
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
  const parsed = reviewActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { type, id, isApproved } = parsed.data;

  if (type === "review_toggle") {
    const { error } = await supabase
      .from("product_reviews")
      .update({ is_approved: Boolean(isApproved) })
      .eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else if (type === "review_delete") {
    const { error } = await supabase.from("product_reviews").delete().eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else if (type === "subscriber_delete") {
    const { error } = await supabase
      .from("newsletter_subscribers")
      .delete()
      .eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
