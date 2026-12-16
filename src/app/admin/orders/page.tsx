"use client";

import React, { useEffect, useMemo, useState } from "react";
import { PackageCheck, Search, Truck } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatINR } from "@/lib/utils";

interface OrderItemRow {
  id: string;
  product_name: string;
  color_name: string;
  unit_price: number;
  quantity: number;
}

interface AdminOrderRow {
  id: string;
  order_number: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: {
    fullName?: string;
    line1?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
  total_amount: number;
  payment_method: string;
  payment_status: string;
  order_status: string;
  courier_name?: string | null;
  tracking_number?: string | null;
  created_at: string;
  items?: OrderItemRow[];
}

const ORDER_STATUSES = [
  "pending_payment",
  "confirmed",
  "weaving_qc",
  "shipped",
  "delivered",
  "cancelled",
] as const;

const PAYMENT_STATUSES = [
  "pending",
  "awaiting_verification",
  "paid",
  "failed",
  "refunded",
] as const;

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrderRow[]>([]);
  const [databaseConnected, setDatabaseConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const loadOrders = () => {
    fetch("/api/admin/orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(data.orders ?? []);
        setDatabaseConnected(Boolean(data.databaseConnected));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter !== "all" && o.order_status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          o.order_number.toLowerCase().includes(q) ||
          o.customer_email.toLowerCase().includes(q) ||
          (o.shipping_address?.fullName || "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, statusFilter, search]);

  const updateOrder = async (
    id: string,
    patch: {
      orderStatus?: string;
      paymentStatus?: string;
      courierName?: string;
      trackingNumber?: string;
    }
  ) => {
    setNotice(null);
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice(data.error || "Unable to update order.");
      return;
    }
    setNotice("Order fulfillment updated.");
    loadOrders();
  };

  return (
    <AdminShell
      title="Orders & Fulfillment"
      subtitle="Track weaving QC, courier dispatch, and Razorpay / COD payments"
    >
      <div className="space-y-5">
        {notice && (
          <div className="p-3 bg-[#3C6A36]/10 border border-[#3C6A36]/30 rounded-sm text-xs text-[#3C6A36]">
            {notice}
          </div>
        )}

        {!databaseConnected && !loading && (
          <div className="p-4 bg-[#FAEAD9] border border-[#CCA888] rounded-sm text-xs sm:text-sm text-[#240F07]">
            Connect Supabase (`NEXT_PUBLIC_SUPABASE_URL` &amp; `SUPABASE_SERVICE_ROLE_KEY`) in `.env.local` to manage live customer orders.
          </div>
        )}

        {/* Toolbar */}
        <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A57554] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order #, patron name, or email..."
              className="w-full bg-[#FBF4E8] border border-[#CCA888]/60 pl-9 pr-3 py-2 text-sm rounded-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#FBF4E8] border border-[#CCA888]/60 px-3 py-2 text-sm rounded-sm"
          >
            <option value="all">All Order Statuses</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace("_", " ").toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Orders List */}
        {loading ? (
          <div className="py-12 text-center text-sm text-[#240F07]/70">
            Loading orders...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-12 text-center">
            <PackageCheck className="w-10 h-10 text-[#A57554] mx-auto mb-2 stroke-[1.4]" />
            <p className="font-serif text-xl font-semibold text-[#240F07]">
              No Orders Found
            </p>
            <p className="mt-1 text-xs text-[#240F07]/65">
              Orders placed through checkout will appear here for QC and dispatch management.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <div
                key={order.id}
                className="bg-[#FFFBF0] border border-[#CCA888]/55 rounded-sm p-5 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#F2E0CC] pb-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                        {order.order_number}
                      </h2>
                      <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-[#FAEAD9] border border-[#CCA888]/60 text-[#500E14] rounded-sm font-semibold">
                        {order.payment_method.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-[#240F07]/70 mt-0.5">
                      {order.shipping_address?.fullName} · {order.customer_email} ·{" "}
                      {order.customer_phone}
                    </p>
                  </div>

                  <div className="text-left md:text-right">
                    <p className="font-serif text-2xl font-bold text-[#500E14]">
                      {formatINR(Number(order.total_amount))}
                    </p>
                    <p className="text-[11px] text-[#240F07]/60">
                      {new Date(order.created_at).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {/* Items & Address */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <p className="uppercase tracking-wider text-[#A57554] font-semibold">
                      Sarees Ordered
                    </p>
                    {(order.items ?? []).map((it) => (
                      <p key={it.id} className="text-[#240F07]">
                        {it.quantity} × <strong>{it.product_name}</strong> ({it.color_name}) —{" "}
                        {formatINR(Number(it.unit_price) * it.quantity)}
                      </p>
                    ))}
                  </div>
                  <div>
                    <p className="uppercase tracking-wider text-[#A57554] font-semibold">
                      Shipping Destination
                    </p>
                    <p className="mt-1 text-[#240F07]/80">
                      {order.shipping_address?.line1},{" "}
                      {order.shipping_address?.city}, {order.shipping_address?.state} –{" "}
                      {order.shipping_address?.pincode}
                    </p>
                  </div>
                </div>

                {/* Fulfillment Controls */}
                <div className="pt-3 border-t border-[#F2E0CC] grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#240F07]/70 mb-1">
                      Order Status
                    </label>
                    <select
                      value={order.order_status}
                      onChange={(e) =>
                        updateOrder(order.id, { orderStatus: e.target.value })
                      }
                      className="w-full bg-[#FBF4E8] border border-[#CCA888]/60 px-2.5 py-1.5 text-xs rounded-sm"
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s.replace("_", " ").toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#240F07]/70 mb-1">
                      Payment Status
                    </label>
                    <select
                      value={order.payment_status}
                      onChange={(e) =>
                        updateOrder(order.id, { paymentStatus: e.target.value })
                      }
                      className="w-full bg-[#FBF4E8] border border-[#CCA888]/60 px-2.5 py-1.5 text-xs rounded-sm"
                    >
                      {PAYMENT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s.replace("_", " ").toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#240F07]/70 mb-1">
                      Courier Partner
                    </label>
                    <input
                      type="text"
                      defaultValue={order.courier_name ?? ""}
                      onBlur={(e) => {
                        if (e.target.value !== (order.courier_name ?? "")) {
                          updateOrder(order.id, { courierName: e.target.value });
                        }
                      }}
                      placeholder="BlueDart / Delhivery"
                      className="w-full bg-[#FBF4E8] border border-[#CCA888]/60 px-2.5 py-1.5 text-xs rounded-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#240F07]/70 mb-1 flex items-center gap-1">
                      <Truck className="w-3 h-3 text-[#500E14]" />
                      AWB / Tracking ID
                    </label>
                    <input
                      type="text"
                      defaultValue={order.tracking_number ?? ""}
                      onBlur={(e) => {
                        if (e.target.value !== (order.tracking_number ?? "")) {
                          updateOrder(order.id, { trackingNumber: e.target.value });
                        }
                      }}
                      placeholder="Enter tracking number"
                      className="w-full bg-[#FBF4E8] border border-[#CCA888]/60 px-2.5 py-1.5 text-xs rounded-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
