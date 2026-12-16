"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  IndianRupee,
  Mail,
  Package,
  Plus,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatINR } from "@/lib/utils";

interface AnalyticsPayload {
  databaseConnected: boolean;
  diagnostics: {
    cloudinaryConfigured: boolean;
    supabasePublicConfigured: boolean;
    supabaseAdminConfigured: boolean;
    razorpayConfigured: boolean;
    adminGateConfigured: boolean;
  };
  kpis: {
    totalRevenue: number;
    totalOrders: number;
    averageOrderValue: number;
    pendingOrders: number;
    totalProducts: number;
    lowStockCount: number;
    subscriberCount: number;
    customerCount: number;
  };
  revenueSeries: Array<{ label: string; revenue: number; orders: number }>;
  categoryBreakdown: Array<{
    name: string;
    slug: string;
    productCount: number;
    stockUnits: number;
  }>;
  lowStockProducts: Array<{
    id: string;
    slug: string;
    name: string;
    stock: number;
    price: number;
    categoryName: string;
  }>;
  recentOrders: Array<{
    id: string;
    order_number: string;
    customer_email: string;
    total_amount: number;
    order_status: string;
    payment_status: string;
    created_at: string;
  }>;
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then((res) => res.json())
      .then((payload) => {
        setData(payload);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const maxRevenue = Math.max(
    1,
    ...(data?.revenueSeries.map((d) => d.revenue) ?? [0])
  );
  const maxCategoryUnits = Math.max(
    1,
    ...(data?.categoryBreakdown.map((c) => c.stockUnits) ?? [0])
  );

  return (
    <AdminShell
      title="Atelier Overview & Analytics"
      subtitle="Real-time saree catalog, revenue performance, and fulfillment console"
      actions={
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-xs sm:text-sm font-medium rounded-sm transition-colors"
        >
          <Plus className="w-4 h-4 text-[#CCA888]" />
          Add Saree
        </Link>
      }
    >
      {loading || !data ? (
        <div className="py-16 text-center text-sm text-[#240F07]/70">
          Loading store analytics...
        </div>
      ) : (
        <div className="space-y-6">
          {/* Integration Readiness Strip */}
          <div className="bg-[#FFFBF0] border border-[#CCA888]/55 rounded-sm p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {[
                {
                  label: "Cloudinary Upload",
                  ok: data.diagnostics.cloudinaryConfigured,
                },
                {
                  label: "Supabase Admin DB",
                  ok: data.diagnostics.supabaseAdminConfigured,
                },
                {
                  label: "Razorpay Payments",
                  ok: data.diagnostics.razorpayConfigured,
                },
                {
                  label: "Admin Auth Gate",
                  ok: data.diagnostics.adminGateConfigured,
                },
              ].map((item) => (
                <span
                  key={item.label}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border ${
                    item.ok
                      ? "bg-[#3C6A36]/10 border-[#3C6A36]/30 text-[#3C6A36]"
                      : "bg-[#FAEAD9] border-[#CCA888]/60 text-[#A57554]"
                  }`}
                >
                  {item.ok ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  )}
                  {item.label}: {item.ok ? "Connected" : "Setup Needed"}
                </span>
              ))}
            </div>
            <Link
              href="/admin/settings"
              className="text-xs font-semibold text-[#500E14] hover:underline inline-flex items-center gap-1"
            >
              Configure Keys
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {!data.databaseConnected && (
            <div className="p-4 bg-[#FAEAD9] border border-[#CCA888] rounded-sm text-xs sm:text-sm text-[#240F07]">
              <strong>Catalog Preview Mode:</strong> Live orders, revenue, and subscriber metrics will populate once{" "}
              <code className="text-[#500E14]">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code className="text-[#500E14]">SUPABASE_SERVICE_ROLE_KEY</code> are added to{" "}
              <code className="text-[#500E14]">.env.local</code>.
            </div>
          )}

          {/* KPI Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-5">
              <div className="flex items-center justify-between text-[#A57554]">
                <span className="text-xs uppercase tracking-wider">Total Revenue</span>
                <IndianRupee className="w-4 h-4" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[#240F07]">
                {formatINR(data.kpis.totalRevenue)}
              </p>
              <p className="mt-1 text-xs text-[#240F07]/65">
                Avg Order: {formatINR(data.kpis.averageOrderValue)}
              </p>
            </div>

            <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-5">
              <div className="flex items-center justify-between text-[#A57554]">
                <span className="text-xs uppercase tracking-wider">Orders</span>
                <ShoppingBag className="w-4 h-4" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[#240F07]">
                {data.kpis.totalOrders}
              </p>
              <p className="mt-1 text-xs text-[#500E14] font-medium">
                {data.kpis.pendingOrders} awaiting dispatch / QC
              </p>
            </div>

            <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-5">
              <div className="flex items-center justify-between text-[#A57554]">
                <span className="text-xs uppercase tracking-wider">Saree Catalog</span>
                <Package className="w-4 h-4" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[#240F07]">
                {data.kpis.totalProducts}
              </p>
              <p className="mt-1 text-xs text-[#A57554] font-medium">
                {data.kpis.lowStockCount} low-stock weaves (≤ 7 units)
              </p>
            </div>

            <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-5">
              <div className="flex items-center justify-between text-[#A57554]">
                <span className="text-xs uppercase tracking-wider">Patrons &amp; List</span>
                <Mail className="w-4 h-4" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[#240F07]">
                {data.kpis.subscriberCount}
              </p>
              <p className="mt-1 text-xs text-[#240F07]/65">
                {data.kpis.customerCount} registered accounts
              </p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 7-Day Revenue Trend */}
            <div className="lg:col-span-7 bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                    7-Day Revenue Trend
                  </h2>
                  <p className="text-xs text-[#240F07]/65">
                    Daily gross order volume (excluding cancelled orders)
                  </p>
                </div>
                <TrendingUp className="w-5 h-5 text-[#500E14]" />
              </div>

              {data.revenueSeries.length === 0 ? (
                <div className="h-44 flex items-center justify-center border border-dashed border-[#CCA888]/60 rounded-sm text-xs text-[#240F07]/65">
                  Connect Supabase to visualize daily revenue and order trends.
                </div>
              ) : (
                <div className="h-48 flex items-end gap-3 pt-4">
                  {data.revenueSeries.map((day) => {
                    const heightPct = Math.max(
                      6,
                      Math.round((day.revenue / maxRevenue) * 100)
                    );
                    return (
                      <div
                        key={day.label}
                        className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group"
                      >
                        <span className="text-[10px] text-[#500E14] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                          {formatINR(day.revenue)}
                        </span>
                        <div className="w-full max-w-[44px] bg-[#F2E0CC] rounded-t-sm flex items-end h-32 overflow-hidden">
                          <div
                            className="w-full bg-[#500E14] group-hover:bg-[#A57554] transition-all rounded-t-sm"
                            style={{ height: `${day.revenue === 0 ? 4 : heightPct}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-[#240F07]/70">
                          {day.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Category Stock Distribution */}
            <div className="lg:col-span-5 bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6">
              <h2 className="font-serif text-xl font-semibold text-[#240F07] mb-1">
                Inventory by Category
              </h2>
              <p className="text-xs text-[#240F07]/65 mb-4">
                Active weaves and total units available
              </p>

              <div className="space-y-3">
                {data.categoryBreakdown.map((cat) => {
                  const pct = Math.round((cat.stockUnits / maxCategoryUnits) * 100);
                  return (
                    <div key={cat.slug} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#240F07]">{cat.name}</span>
                        <span className="text-[#240F07]/70">
                          {cat.productCount} styles · {cat.stockUnits} units
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#F2E0CC] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#500E14] rounded-full"
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tables Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                  Recent Orders
                </h2>
                <Link
                  href="/admin/orders"
                  className="text-xs font-medium text-[#500E14] hover:underline"
                >
                  Manage All
                </Link>
              </div>

              {data.recentOrders.length === 0 ? (
                <p className="text-xs text-[#240F07]/65 py-6 text-center border border-dashed border-[#CCA888]/50 rounded-sm">
                  No orders recorded yet.
                </p>
              ) : (
                <div className="divide-y divide-[#F2E0CC]">
                  {data.recentOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#240F07]">
                          {ord.order_number}
                        </p>
                        <p className="text-[#240F07]/65">{ord.customer_email}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#500E14]">
                          {formatINR(Number(ord.total_amount))}
                        </p>
                        <p className="uppercase text-[10px] text-[#A57554]">
                          {ord.order_status.replace("_", " ")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Low Stock Alerts */}
            <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                  Low Stock Alerts
                </h2>
                <Link
                  href="/admin/products"
                  className="text-xs font-medium text-[#500E14] hover:underline"
                >
                  View Catalog
                </Link>
              </div>

              {data.lowStockProducts.length === 0 ? (
                <p className="text-xs text-[#3C6A36] py-6 text-center">
                  All sarees have healthy inventory levels.
                </p>
              ) : (
                <div className="divide-y divide-[#F2E0CC]">
                  {data.lowStockProducts.map((item) => (
                    <div
                      key={item.id}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#240F07]">
                          {item.name}
                        </p>
                        <p className="text-[#240F07]/65">
                          {item.categoryName} · {formatINR(item.price)}
                        </p>
                      </div>
                      <span className="px-2 py-0.5 bg-[#500E14]/10 text-[#500E14] font-semibold rounded-sm">
                        {item.stock} left
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
