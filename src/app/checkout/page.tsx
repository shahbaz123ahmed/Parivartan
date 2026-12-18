"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, ArrowRight, Lock, ShieldCheck, ShoppingBag } from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/utils";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  line1: z.string().min(5, "House / Street address is required"),
  line2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z
    .string()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit PIN code"),
  paymentMethod: z.enum(["razorpay", "cod"]),
  notes: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

async function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (window.Razorpay) return true;
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart, hydrated } = useStore();
  const [serverError, setServerError] = useState<string | null>(null);

  const shippingFee = cartSubtotal >= 999 || cartSubtotal === 0 ? 0 : 99;
  const totalAmount = cartSubtotal + shippingFee;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "razorpay",
    },
  });

  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  const onSubmit = async (values: CheckoutFormValues) => {
    setServerError(null);

    try {
      // Step 1: Create order record on server
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerEmail: values.email,
          customerPhone: values.phone,
          shippingAddress: {
            fullName: values.fullName,
            phone: values.phone,
            line1: values.line1,
            line2: values.line2,
            city: values.city,
            state: values.state,
            pincode: values.pincode,
          },
          items: cart.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            name: item.name,
            colorName: item.colorName,
            price: item.price,
            quantity: item.quantity,
            publicId: item.image.publicId,
          })),
          paymentMethod: values.paymentMethod,
          notes: values.notes,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setServerError(
          orderData.error ||
            "Unable to place order. Please verify your details and server configuration."
        );
        return;
      }

      if (values.paymentMethod === "cod") {
        clearCart();
        router.push(
          `/order-confirmation?orderNumber=${encodeURIComponent(orderData.orderNumber)}&method=cod`
        );
        return;
      }

      // Step 2: Initialize Razorpay order on server
      const rzpRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountInRupees: totalAmount,
          receipt: orderData.orderNumber,
        }),
      });
      const rzpData = await rzpRes.json();
      if (!rzpRes.ok || !rzpData.configured) {
        setServerError(
          rzpData.error ||
            "Razorpay gateway is not configured. No payment has been charged."
        );
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setServerError("Unable to load Razorpay checkout SDK. Please try again.");
        return;
      }

      const rzp = new window.Razorpay({
        key: rzpData.keyId,
        amount: rzpData.amount,
        currency: rzpData.currency,
        name: "Pariivartan Sarees",
        description: `Order ${orderData.orderNumber}`,
        order_id: rzpData.razorpayOrderId,
        prefill: {
          name: values.fullName,
          email: values.email,
          contact: values.phone,
        },
        theme: { color: "#500E14" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: orderData.orderNumber,
              ...response,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.verified) {
            clearCart();
            router.push(
              `/order-confirmation?orderNumber=${encodeURIComponent(orderData.orderNumber)}&method=razorpay`
            );
          } else {
            setServerError(
              verifyData.error || "Payment verification failed. Contact support."
            );
          }
        },
      });
      rzp.open();
    } catch {
      setServerError("Network error while processing checkout.");
    }
  };

  if (!hydrated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-[#240F07]/70">
        Loading checkout...
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <ShoppingBag className="w-12 h-12 text-[#A57554] mx-auto mb-3 stroke-[1.4]" />
        <h1 className="font-serif text-3xl font-semibold text-[#240F07]">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#240F07]/70">
          Add a saree to your bag before proceeding to checkout.
        </p>
        <Link
          href="/collections"
          className="mt-6 inline-flex items-center gap-2 px-7 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm"
        >
          Explore Collections
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="border-b border-[#CCA888]/40 pb-4 mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
            Secure Luxury Checkout
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
            Shipping &amp; Payment
          </h1>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#3C6A36] font-medium">
          <Lock className="w-3.5 h-3.5" />
          256-bit Encrypted Checkout
        </span>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-6 p-4 bg-[#500E14]/10 border border-[#500E14]/40 rounded-sm flex items-start gap-3 text-sm text-[#500E14]"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Checkout Notice</p>
            <p className="mt-0.5 text-xs sm:text-sm">{serverError}</p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        {/* Left: Shipping & Payment Form */}
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-2.5">
              1. Delivery Address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  {...register("fullName")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  {...register("email")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Mobile Number (10 digits) *
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  {...register("phone")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.phone.message}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Address Line 1 *
                </label>
                <input
                  type="text"
                  placeholder="House / Flat No., Building, Street"
                  {...register("line1")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.line1 && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.line1.message}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Landmark / Locality (Optional)
                </label>
                <input
                  type="text"
                  {...register("line2")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  City *
                </label>
                <input
                  type="text"
                  {...register("city")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.city.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  State *
                </label>
                <input
                  type="text"
                  {...register("state")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.state && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.state.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  PIN Code *
                </label>
                <input
                  type="text"
                  maxLength={6}
                  {...register("pincode")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.pincode && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.pincode.message}</p>
                )}
              </div>
            </div>
          </section>

          <section className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-2.5">
              2. Payment Method
            </h2>

            <div className="space-y-3">
              <label className="flex items-start gap-3 p-4 border border-[#CCA888]/70 rounded-sm bg-[#FBF4E8] cursor-pointer">
                <input
                  type="radio"
                  value="razorpay"
                  {...register("paymentMethod")}
                  className="mt-1 accent-[#500E14]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#240F07]">
                    Razorpay Secure Online Payment (UPI, Cards, Netbanking)
                  </p>
                  <p className="text-xs text-[#240F07]/70 mt-0.5">
                    Server-verified payment via Razorpay checkout. Requires live Razorpay API credentials configured on the server.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 p-4 border border-[#CCA888]/70 rounded-sm bg-[#FBF4E8] cursor-pointer">
                <input
                  type="radio"
                  value="cod"
                  {...register("paymentMethod")}
                  className="mt-1 accent-[#500E14]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#240F07]">
                    Cash on Delivery (COD)
                  </p>
                  <p className="text-xs text-[#240F07]/70 mt-0.5">
                    Pay at your doorstep upon delivery. Order is persisted to Supabase when connected.
                  </p>
                </div>
              </label>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Gift Note / Trousseau Instructions (Optional)
              </label>
              <textarea
                rows={2}
                {...register("notes")}
                placeholder="Complimentary handwritten gift card message..."
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
              />
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 bg-[#FFFBF0] border border-[#CCA888]/60 rounded-sm p-6 h-fit space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#240F07] border-b border-[#F2E0CC] pb-3">
            Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} items)
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId ?? "default"}`}
                className="flex gap-3 pb-3 border-b border-[#F2E0CC]"
              >
                <div className="w-14 h-16 shrink-0 rounded-sm overflow-hidden bg-[#F2E0CC]">
                  <LuxuryImage
                    asset={item.image}
                    compactPlaceholder
                    className="w-full h-full"
                    sizes="56px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-sm font-semibold text-[#240F07] truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#240F07]/65">
                    {item.colorName} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-[#240F07]">
                  {formatINR(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm pt-1">
            <div className="flex justify-between">
              <span className="text-[#240F07]/75">Subtotal</span>
              <span className="font-semibold">{formatINR(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#240F07]/75">Insured Delivery</span>
              <span className="font-semibold text-[#3C6A36]">
                {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#CCA888]/40 flex justify-between items-baseline">
              <span className="font-semibold text-[#240F07]">Total Payable</span>
              <span className="font-serif text-2xl font-bold text-[#500E14]">
                {formatINR(totalAmount)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-5 bg-[#500E14] hover:bg-[#3B090E] disabled:opacity-60 text-[#FFFBF0] text-sm font-medium tracking-wide rounded-sm transition-colors"
          >
            {isSubmitting
              ? "Processing..."
              : paymentMethod === "razorpay"
              ? `Proceed to Razorpay (${formatINR(totalAmount)})`
              : `Place COD Order (${formatINR(totalAmount)})`}
          </button>

          <p className="text-[11px] text-[#240F07]/65 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#500E14]" />
            Verified server-side payment &amp; authentic handloom guarantee
          </p>
        </aside>
      </form>
    </div>
  );
}
