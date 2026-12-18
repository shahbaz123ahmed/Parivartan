"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PackageSearch, Truck } from "lucide-react";
import { formatINR } from "@/lib/utils";

const trackSchema = z.object({
  orderNumber: z.string().min(4, "Enter a valid Order Number (e.g. PRV-1234567)"),
  email: z.string().email("Enter the email used during checkout"),
});

type TrackValues = z.infer<typeof trackSchema>;

interface TrackedOrder {
  order_number: string;
  order_status: string;
  payment_status: string;
  payment_method: string;
  total_amount: number;
  created_at: string;
}

export default function TrackOrderPage() {
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TrackValues>({
    resolver: zodResolver(trackSchema),
  });

  const onSubmit = async (values: TrackValues) => {
    setErrorMsg(null);
    setOrder(null);
    try {
      const res = await fetch(
        `/api/orders/track?orderNumber=${encodeURIComponent(
          values.orderNumber.trim()
        )}&email=${encodeURIComponent(values.email.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Order not found.");
        return;
      }
      setOrder(data.order);
    } catch {
      setErrorMsg("Unable to check order status right now.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="text-center mb-8">
        <PackageSearch className="w-10 h-10 text-[#500E14] mx-auto mb-2 stroke-[1.4]" />
        <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
          Concierge Tracking
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
          Track Your Order
        </h1>
        <p className="mt-2 text-sm text-[#240F07]/75">
          Enter your Pariivartan order number and checkout email to view real-time weaving QC and dispatch status.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-[#FFFBF0] border border-[#CCA888]/60 rounded-sm p-6 sm:p-8 space-y-4"
      >
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
            Order Number
          </label>
          <input
            type="text"
            placeholder="e.g. PRV-8492014"
            {...register("orderNumber")}
            className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
          />
          {errors.orderNumber && (
            <p className="mt-1 text-xs text-[#500E14]">
              {errors.orderNumber.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#500E14]">{errors.email.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-sm font-medium rounded-sm transition-colors disabled:opacity-60"
        >
          {isSubmitting ? "Checking..." : "Track Order"}
        </button>
      </form>

      {errorMsg && (
        <div className="mt-5 p-4 bg-[#500E14]/10 border border-[#500E14]/35 rounded-sm text-sm text-[#500E14]">
          {errorMsg}
        </div>
      )}

      {order && (
        <div className="mt-6 bg-[#FFFBF0] border border-[#CCA888] rounded-sm p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-[#F2E0CC] pb-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#A57554]">
                Order Reference
              </p>
              <p className="font-serif text-2xl font-semibold text-[#240F07]">
                {order.order_number}
              </p>
            </div>
            <Truck className="w-6 h-6 text-[#500E14]" />
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-[#240F07]/65">Order Status</p>
              <p className="font-semibold text-[#500E14] uppercase">
                {order.order_status.replace("_", " ")}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#240F07]/65">Payment</p>
              <p className="font-semibold text-[#240F07] capitalize">
                {order.payment_status.replace("_", " ")} ({order.payment_method.toUpperCase()})
              </p>
            </div>
            <div>
              <p className="text-xs text-[#240F07]/65">Total Amount</p>
              <p className="font-semibold text-[#240F07]">
                {formatINR(Number(order.total_amount))}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#240F07]/65">Order Date</p>
              <p className="font-semibold text-[#240F07]">
                {new Date(order.created_at).toLocaleDateString("en-IN")}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
