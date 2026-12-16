import Link from "next/link";
import { Package } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatINR } from "@/lib/utils";

export const metadata = {
  title: "My Orders",
};

export default async function MyOrdersPage() {
  const supabase = await createSupabaseServerClient();
  let orders: Array<{
    id: string;
    order_number: string;
    total_amount: number;
    order_status: string;
    payment_status: string;
    created_at: string;
  }> = [];
  let isAuthenticated = false;

  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      isAuthenticated = true;
      const { data } = await supabase
        .from("orders")
        .select(
          "id, order_number, total_amount, order_status, payment_status, created_at"
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      orders = data ?? [];
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="border-b border-[#CCA888]/40 pb-4 mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
            Order Archive
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
            My Orders
          </h1>
        </div>
        <Link
          href="/track-order"
          className="text-xs font-medium text-[#500E14] hover:underline"
        >
          Track by Order ID
        </Link>
      </div>

      {!isAuthenticated ? (
        <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-8 text-center">
          <Package className="w-10 h-10 text-[#A57554] mx-auto mb-3 stroke-[1.4]" />
          <p className="font-serif text-2xl font-semibold text-[#240F07]">
            Sign in to view your orders
          </p>
          <p className="mt-2 text-sm text-[#240F07]/70">
            Or use our guest Order Tracker with your order number and email.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              href="/login"
              className="px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm"
            >
              Sign In
            </Link>
            <Link
              href="/track-order"
              className="px-6 py-2.5 border border-[#CCA888] text-[#240F07] text-sm font-medium rounded-sm"
            >
              Track Order
            </Link>
          </div>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-[#240F07]">
            No Orders Placed Yet
          </p>
          <Link
            href="/collections"
            className="mt-5 inline-block px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm"
          >
            Explore Saree Collections
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="p-5 bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-serif text-xl font-semibold text-[#240F07]">
                  Order {order.order_number}
                </p>
                <p className="text-xs text-[#240F07]/70 mt-0.5">
                  Placed on {new Date(order.created_at).toLocaleDateString("en-IN")} · Status:{" "}
                  <strong className="text-[#500E14] uppercase">
                    {order.order_status.replace("_", " ")}
                  </strong>
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-lg font-bold text-[#240F07]">
                  {formatINR(Number(order.total_amount))}
                </p>
                <p className="text-xs text-[#A57554] capitalize">
                  Payment: {order.payment_status.replace("_", " ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
