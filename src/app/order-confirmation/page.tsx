import Link from "next/link";
import { CheckCircle2, ArrowRight, Package } from "lucide-react";

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ orderNumber?: string; method?: string }>;
}) {
  const { orderNumber, method } = await searchParams;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="bg-[#FFFBF0] border border-[#CCA888] rounded-sm p-8 sm:p-10">
        {orderNumber ? (
          <>
            <CheckCircle2 className="w-12 h-12 text-[#3C6A36] mx-auto mb-3" />
            <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
              Pariivartan Atelier Confirmation
            </p>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
              Thank You for Your Order
            </h1>
            <p className="mt-3 text-sm text-[#240F07]/80 leading-relaxed">
              Your saree order{" "}
              <strong className="text-[#500E14]">{orderNumber}</strong> has been{" "}
              {method === "razorpay"
                ? "verified and confirmed."
                : "recorded with Cash on Delivery."}
            </p>
            <div className="mt-6 p-4 bg-[#FAEAD9] rounded-sm text-xs text-[#240F07]/80 flex items-center justify-center gap-2">
              <Package className="w-4 h-4 text-[#500E14]" />
              <span>
                Each saree undergoes artisan quality inspection and muslin folding before dispatch.
              </span>
            </div>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/track-order"
                className="px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm hover:bg-[#3B090E]"
              >
                Track Order
              </Link>
              <Link
                href="/collections"
                className="px-6 py-2.5 border border-[#CCA888] text-[#240F07] text-sm font-medium rounded-sm hover:bg-[#FAEAD9] inline-flex items-center justify-center gap-1.5"
              >
                Continue Exploring
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        ) : (
          <>
            <h1 className="font-serif text-3xl font-semibold text-[#240F07]">
              No Active Order Reference
            </h1>
            <p className="mt-2 text-sm text-[#240F07]/70">
              Complete checkout to view your verified order confirmation.
            </p>
            <Link
              href="/collections"
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm"
            >
              Browse Sarees
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
