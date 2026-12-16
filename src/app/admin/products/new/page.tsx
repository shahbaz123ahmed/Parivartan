"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductForm } from "@/components/admin/ProductForm";

export default function AdminNewProductPage() {
  return (
    <AdminShell
      title="Add New Saree"
      subtitle="Upload saree photography to Cloudinary and publish to your storefront"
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
      <ProductForm mode="create" />
    </AdminShell>
  );
}
