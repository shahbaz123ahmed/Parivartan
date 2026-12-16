import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient, getIntegrationDiagnostics } from "@/lib/supabase/admin";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const diagnostics = getIntegrationDiagnostics();
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    const categoryBreakdown = CATEGORIES.map((cat) => {
      const catProducts = PRODUCTS.filter((p) => p.categorySlug === cat.slug);
      return {
        name: cat.name,
        slug: cat.slug,
        productCount: catProducts.length,
        stockUnits: catProducts.reduce((s, p) => s + p.stock, 0),
      };
    });

    const lowStockProducts = PRODUCTS.filter((p) => p.stock <= 7).map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      stock: p.stock,
      price: p.price,
      categoryName: p.categoryName,
    }));

    return NextResponse.json({
      databaseConnected: false,
      diagnostics,
      kpis: {
        totalRevenue: 0,
        totalOrders: 0,
        averageOrderValue: 0,
        pendingOrders: 0,
        totalProducts: PRODUCTS.length,
        lowStockCount: lowStockProducts.length,
        subscriberCount: 0,
        customerCount: 0,
      },
      revenueSeries: [],
      categoryBreakdown,
      lowStockProducts,
      recentOrders: [],
    });
  }

  const [
    ordersRes,
    productsRes,
    categoriesRes,
    subscribersRes,
    profilesRes,
  ] = await Promise.all([
    supabase
      .from("orders")
      .select("id, order_number, customer_email, total_amount, order_status, payment_status, payment_method, created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("products")
      .select("id, slug, name, stock, price, is_active, category_id"),
    supabase
      .from("categories")
      .select("id, name, slug")
      .order("display_order", { ascending: true }),
    supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
  ]);

  const orders = ordersRes.data ?? [];
  const products = productsRes.data ?? [];
  const categories = categoriesRes.data ?? [];

  const nonCancelledOrders = orders.filter((o) => o.order_status !== "cancelled");
  const totalRevenue = nonCancelledOrders.reduce(
    (sum, o) => sum + Number(o.total_amount || 0),
    0
  );
  const totalOrders = orders.length;
  const averageOrderValue =
    nonCancelledOrders.length > 0
      ? Math.round(totalRevenue / nonCancelledOrders.length)
      : 0;
  const pendingOrders = orders.filter(
    (o) =>
      o.order_status === "pending_payment" ||
      o.order_status === "confirmed" ||
      o.order_status === "weaving_qc"
  ).length;

  // Build last 7 days revenue & order count series
  const daysMap = new Map<string, { label: string; revenue: number; orders: number }>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
    daysMap.set(key, { label, revenue: 0, orders: 0 });
  }
  for (const ord of nonCancelledOrders) {
    const key = new Date(ord.created_at).toISOString().slice(0, 10);
    const bucket = daysMap.get(key);
    if (bucket) {
      bucket.revenue += Number(ord.total_amount || 0);
      bucket.orders += 1;
    }
  }

  const categoryBreakdown = categories.map((cat) => {
    const catProducts = products.filter((p) => p.category_id === cat.id);
    return {
      name: cat.name,
      slug: cat.slug,
      productCount: catProducts.length,
      stockUnits: catProducts.reduce((s, p) => s + Number(p.stock || 0), 0),
    };
  });

  const catLookup = new Map(categories.map((c) => [c.id, c.name]));
  const lowStockProducts = products
    .filter((p) => Number(p.stock) <= 7)
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      stock: p.stock,
      price: Number(p.price),
      categoryName: (p.category_id && catLookup.get(p.category_id)) || "Uncategorized",
    }));

  return NextResponse.json({
    databaseConnected: true,
    diagnostics,
    kpis: {
      totalRevenue,
      totalOrders,
      averageOrderValue,
      pendingOrders,
      totalProducts: products.length,
      lowStockCount: lowStockProducts.length,
      subscriberCount: subscribersRes.count ?? 0,
      customerCount: profilesRes.count ?? 0,
    },
    revenueSeries: Array.from(daysMap.values()),
    categoryBreakdown,
    lowStockProducts,
    recentOrders: orders.slice(0, 6),
  });
}
