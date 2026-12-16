"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Edit3, ExternalLink, Plus, Search, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { CATEGORIES } from "@/data/catalog";
import { formatINR } from "@/lib/utils";
import type { CloudinaryMediaAsset } from "@/types";

interface AdminProductRow {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  fabric: string;
  price: number;
  originalPrice: number;
  stock: number;
  badge: string | null;
  isActive: boolean;
  images: CloudinaryMediaAsset[];
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProductRow[]>([]);
  const [databaseConnected, setDatabaseConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [notice, setNotice] = useState<string | null>(null);

  const loadProducts = () => {
    setLoading(true);
    fetch("/api/admin/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products ?? []);
        setDatabaseConnected(Boolean(data.databaseConnected));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/products")
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setProducts(data.products ?? []);
        setDatabaseConnected(Boolean(data.databaseConnected));
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (categoryFilter !== "all" && p.categorySlug !== categoryFilter) {
        return false;
      }
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, search, categoryFilter]);

  const handleDelete = async (id: string, name: string) => {
    if (!databaseConnected) {
      setNotice("Connect Supabase Service Role key in .env.local to delete live database products.");
      return;
    }
    if (!window.confirm(`Delete "${name}" from your saree catalog?`)) return;

    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setNotice(`Deleted "${name}".`);
      loadProducts();
    } else {
      const data = await res.json();
      setNotice(data.error || "Unable to delete product.");
    }
  };

  return (
    <AdminShell
      title="Products Catalog"
      subtitle="Manage sarees, stock counts, pricing, and Cloudinary galleries"
      actions={
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-xs sm:text-sm font-medium rounded-sm transition-colors"
        >
          <Plus className="w-4 h-4 text-[#CCA888]" />
          Add New Saree
        </Link>
      }
    >
      <div className="space-y-5">
        {notice && (
          <div className="p-3.5 bg-[#FAEAD9] border border-[#CCA888] rounded-sm text-xs text-[#240F07]">
            {notice}
          </div>
        )}

        {/* Search & Filter Toolbar */}
        <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A57554] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search saree name, fabric, or slug..."
              className="w-full bg-[#FBF4E8] border border-[#CCA888]/60 pl-9 pr-3 py-2 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-[#FBF4E8] border border-[#CCA888]/60 px-3 py-2 text-sm rounded-sm"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Products Table */}
        <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm overflow-x-auto">
          {loading ? (
            <div className="p-10 text-center text-sm text-[#240F07]/70">
              Loading products...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#240F07]/70">
              No sarees match your search.
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-[#FAEAD9] border-b border-[#CCA888]/45 text-[11px] uppercase tracking-wider text-[#240F07]/75">
                  <th className="py-3 px-4">Saree</th>
                  <th className="py-3 px-4">Category &amp; Fabric</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2E0CC] text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FBF4E8]/70">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-14 shrink-0 rounded-sm overflow-hidden bg-[#F2E0CC]">
                          {item.images[0] && (
                            <LuxuryImage
                              asset={item.images[0]}
                              compactPlaceholder
                              className="w-full h-full"
                              sizes="44px"
                            />
                          )}
                        </div>
                        <div>
                          <Link
                            href={`/admin/products/${item.id}`}
                            className="font-serif text-base font-semibold text-[#240F07] hover:text-[#500E14] transition-colors"
                          >
                            {item.name}
                          </Link>
                          <p className="text-[11px] text-[#240F07]/60">
                            /{item.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <p className="font-medium text-[#240F07]">
                        {item.categoryName}
                      </p>
                      <p className="text-[#240F07]/65">{item.fabric}</p>
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <p className="font-bold text-[#240F07]">
                        {formatINR(item.price)}
                      </p>
                      {item.originalPrice > item.price && (
                        <p className="text-[#240F07]/45 line-through">
                          {formatINR(item.originalPrice)}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-sm font-medium ${
                          item.stock > 7
                            ? "bg-[#3C6A36]/10 text-[#3C6A36]"
                            : item.stock > 0
                            ? "bg-[#A57554]/15 text-[#A57554]"
                            : "bg-[#500E14]/15 text-[#500E14]"
                        }`}
                      >
                        {item.stock} units
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-sm ${
                          item.isActive
                            ? "bg-[#500E14] text-[#FFFBF0]"
                            : "bg-[#F2E0CC] text-[#240F07]/70"
                        }`}
                      >
                        {item.isActive ? "Live" : "Draft"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          target="_blank"
                          title="Preview on storefront"
                          className="p-1.5 border border-[#CCA888]/60 rounded-sm text-[#240F07] hover:border-[#500E14]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/admin/products/${item.id}`}
                          title="Edit saree"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#CCA888] rounded-sm text-xs font-medium text-[#240F07] hover:bg-[#500E14] hover:text-[#FFFBF0] hover:border-[#500E14] transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id, item.name)}
                          title="Delete saree"
                          className="p-1.5 border border-[#CCA888]/60 rounded-sm text-[#500E14] hover:bg-[#500E14] hover:text-[#FFFBF0]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
