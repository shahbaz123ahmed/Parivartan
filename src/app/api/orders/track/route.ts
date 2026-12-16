import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderNumber = searchParams.get("orderNumber")?.trim();
  const email = searchParams.get("email")?.trim().toLowerCase();

  if (!orderNumber || !email) {
    return NextResponse.json(
      { error: "Please provide both Order Number and Email address." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Order tracking database is not connected yet. Configure Supabase environment variables to track live orders.",
      },
      { status: 503 }
    );
  }

  const { data, error } = await supabase
    .from("orders")
    .select(
      "order_number, order_status, payment_status, payment_method, total_amount, created_at, shipping_address"
    )
    .eq("order_number", orderNumber)
    .ilike("customer_email", email)
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "No matching order found for those details." },
      { status: 404 }
    );
  }

  return NextResponse.json({ order: data });
}
