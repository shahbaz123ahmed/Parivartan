import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const updateOrderSchema = z.object({
  id: z.string().min(1),
  orderStatus: z
    .enum([
      "pending_payment",
      "confirmed",
      "weaving_qc",
      "shipped",
      "delivered",
      "cancelled",
    ])
    .optional(),
  paymentStatus: z
    .enum(["pending", "awaiting_verification", "paid", "failed", "refunded"])
    .optional(),
  courierName: z.string().optional(),
  trackingNumber: z.string().optional(),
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
      orders: [],
    });
  }

  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      items:order_items(id, product_name, color_name, unit_price, quantity, cloudinary_public_id)
    `
    )
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    databaseConnected: true,
    orders: data ?? [],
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
  const parsed = updateOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid order update." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const updatePayload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };
  if (d.orderStatus !== undefined) updatePayload.order_status = d.orderStatus;
  if (d.paymentStatus !== undefined) updatePayload.payment_status = d.paymentStatus;
  if (d.courierName !== undefined) updatePayload.courier_name = d.courierName;
  if (d.trackingNumber !== undefined) updatePayload.tracking_number = d.trackingNumber;

  const { error } = await supabase.from("orders").update(updatePayload).eq("id", d.id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
