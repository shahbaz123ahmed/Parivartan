import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const verifySchema = z.object({
  orderId: z.string().min(1),
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

export async function POST(req: Request) {
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keySecret) {
    return NextResponse.json(
      {
        verified: false,
        error: "RAZORPAY_KEY_SECRET is not configured on the server.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { verified: false, error: "Invalid payment verification payload." },
        { status: 400 }
      );
    }

    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = parsed.data;

    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const isAuthentic = crypto.timingSafeEqual(
      Buffer.from(generatedSignature, "hex"),
      Buffer.from(razorpay_signature, "hex")
    );

    if (!isAuthentic) {
      return NextResponse.json(
        { verified: false, error: "Payment signature verification failed." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    if (supabase) {
      await supabase
        .from("orders")
        .update({
          payment_status: "paid",
          order_status: "confirmed",
          razorpay_order_id,
          razorpay_payment_id,
          razorpay_signature,
          updated_at: new Date().toISOString(),
        })
        .eq("order_number", orderId);
    }

    return NextResponse.json({ verified: true, orderNumber: orderId });
  } catch {
    return NextResponse.json(
      { verified: false, error: "Unable to verify payment signature." },
      { status: 500 }
    );
  }
}
