import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const orderItemSchema = z.object({
  productId: z.string(),
  variantId: z.string().optional(),
  name: z.string(),
  colorName: z.string(),
  price: z.number().positive(),
  quantity: z.number().int().positive(),
  publicId: z.string().optional(),
});

const createOrderBodySchema = z.object({
  customerEmail: z.string().email(),
  customerPhone: z.string().min(10),
  shippingAddress: z.object({
    fullName: z.string().min(2),
    phone: z.string().min(10),
    line1: z.string().min(4),
    line2: z.string().optional(),
    city: z.string().min(2),
    state: z.string().min(2),
    pincode: z.string().regex(/^[1-9][0-9]{5}$/),
  }),
  items: z.array(orderItemSchema).min(1),
  paymentMethod: z.enum(["razorpay", "cod"]),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createOrderBodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid order details." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const subtotal = data.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shippingFee = subtotal >= 999 ? 0 : 99;
    const totalAmount = subtotal + shippingFee;

    // Never pretend online payment succeeded without Razorpay credentials
    if (
      data.paymentMethod === "razorpay" &&
      (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET)
    ) {
      return NextResponse.json(
        {
          error:
            "Razorpay online payment is not configured yet (missing NEXT_PUBLIC_RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET). Please configure Razorpay credentials before accepting online payments.",
        },
        { status: 503 }
      );
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Supabase database is not configured (missing NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY). Orders are not persisted without a live database connection.",
        },
        { status: 503 }
      );
    }

    const orderNumber = `PRV-${Date.now().toString().slice(-7)}`;
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { data: insertedOrder, error: orderError } = await supabase
      .from("orders")
      .insert({
        order_number: orderNumber,
        user_id: user?.id ?? null,
        customer_email: data.customerEmail,
        customer_phone: data.customerPhone,
        shipping_address: data.shippingAddress,
        subtotal,
        shipping_fee: shippingFee,
        total_amount: totalAmount,
        payment_method: data.paymentMethod,
        payment_status: "pending",
        order_status: data.paymentMethod === "cod" ? "confirmed" : "pending_payment",
        notes: data.notes ?? null,
      })
      .select("id, order_number")
      .single();

    if (orderError || !insertedOrder) {
      return NextResponse.json(
        { error: orderError?.message || "Failed to persist order in database." },
        { status: 500 }
      );
    }

    await supabase.from("order_items").insert(
      data.items.map((item) => ({
        order_id: insertedOrder.id,
        product_name: item.name,
        color_name: item.colorName,
        unit_price: item.price,
        quantity: item.quantity,
        cloudinary_public_id: item.publicId ?? null,
      }))
    );

    return NextResponse.json({
      success: true,
      orderNumber: insertedOrder.order_number,
      subtotal,
      shippingFee,
      totalAmount,
    });
  } catch {
    return NextResponse.json({ error: "Invalid order request." }, { status: 400 });
  }
}
