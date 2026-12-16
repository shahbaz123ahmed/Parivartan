import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CollectionsClient } from "@/components/catalog/CollectionsClient";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Parivartan's luxury collection of Banarasi, Kanjivaram, Bridal, Designer Organza, Party Wear, and Daily Wear sarees.",
};

export default async function CollectionsPage() {
  const { products } = await getProducts({ pageSize: 100 });

  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-center text-sm text-[#240F07]/70">
          Loading curated saree collections...
        </div>
      }
    >
      <CollectionsClient allProducts={products} />
    </Suspense>
  );
}
