import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OrnamentalDivider } from "@/components/ui/BrandEmblem";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";

export function NewArrivalsSection({ products }: { products: Product[] }) {
  return (
    <section className="py-10 sm:py-14 bg-[#FBF4E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <OrnamentalDivider
          title="New Arrivals"
          subtitle="Fresh from the loom — limited-edition weaves and festive organzas"
        />

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {products.slice(0, 4).map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/collections?sort=newest"
            className="inline-flex items-center gap-2 px-7 py-2.5 border border-[#500E14] text-[#500E14] hover:bg-[#500E14] hover:text-[#FFFBF0] text-sm font-medium tracking-wide rounded-sm transition-colors"
          >
            View All New Arrivals
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
