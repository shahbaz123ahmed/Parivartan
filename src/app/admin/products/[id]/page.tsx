"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ProductForm,
  type ProductInitialData,
} from "@/components/admin/ProductForm";

export default function AdminEditProductPage() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductInitialData | null>(null);
  const [databaseConnected, setDatabaseConnected] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!params?.id) return;
    fetch(`/api/admin/products/${params.id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Product not found.");
        setDatabaseConnected(Boolean(data.databaseConnected));
        setProduct(data.product);
      })
      .catch((err) => setError(err.message));
  }, [params?.id]);

  return (
    <AdminShell
      title={product?.name ? `Edit: ${product.name}` : "Edit Saree"}
      subtitle="Update pricing, weave specifications, stock, or Cloudinary images"
      actions={
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#CCA888] text-xs font-medium text-[#240F07] rounded-sm hover:bg-[#FAEAD9]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Catalog
        </Link>
      }
    >
      {error ? (
        <div className="p-6 bg-[#FFFBF0] border border-[#500E14]/40 rounded-sm text-sm text-[#500E14]">
          {error}
        </div>
      ) : !product ? (
        <div className="py-12 text-center text-sm text-[#240F07]/70">
          Loading saree details...
        </div>
      ) : (
        <div className="space-y-4">
          {!databaseConnected && (
            <div className="p-3.5 bg-[#FAEAD9] border border-[#CCA888] rounded-sm text-xs text-[#240F07]">
              <strong>Catalog Preview:</strong> You can inspect and edit all fields and upload Cloudinary previews here. Connect Supabase (`NEXT_PUBLIC_SUPABASE_URL` &amp; `SUPABASE_SERVICE_ROLE_KEY`) in `.env.local` to persist changes to your database.
            </div>
          )}
          <ProductForm mode="edit" initialData={product} />
        </div>
      )}
    </AdminShell>
  );
}
