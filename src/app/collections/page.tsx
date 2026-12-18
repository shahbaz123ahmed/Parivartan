import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CollectionsClient } from "@/components/catalog/CollectionsClient";
import { getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Pariivartan's luxury collection of Banarasi, Kanjivaram, Bridal, Designer Organza, Party Wear, and Daily Wear sarees.",
};

export default async function CollectionsPage() {
  const { products } = await getProducts({ pageSize: 100 });

  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="h-8 w-56 bg-[#F2E0CC] animate-pulse rounded-sm mb-6" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[3/4] bg-[#F2E0CC] animate-pulse rounded-sm"
              />
            ))}
          </div>
        </div>
      }
    >
      <CollectionsClient allProducts={products} />
    </Suspense>
  );
}
