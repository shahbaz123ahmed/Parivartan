import { NextResponse } from "next/server";
import { z } from "zod";

const createOrderSchema = z.object({
  amountInRupees: z.number().positive(),
  receipt: z.string().min(3),
});

export async function POST(req: Request) {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Razorpay payment gateway credentials (NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET) are not configured on the server. No payment was processed.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payment order request." },
        { status: 400 }
      );
    }

    const amountPaise = Math.round(parsed.data.amountInRupees * 100);
    const authToken = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${authToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: "INR",
        receipt: parsed.data.receipt,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        {
          configured: true,
          error: data.error?.description || "Failed to initialize Razorpay order.",
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      configured: true,
      razorpayOrderId: data.id,
      amount: data.amount,
      currency: data.currency,
      keyId,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to communicate with Razorpay." },
      { status: 500 }
    );
  }
}
