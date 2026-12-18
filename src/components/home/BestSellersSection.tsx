import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  BrandLotusIcon,
  FloralCornerMotif,
  OrnamentalDivider,
} from "@/components/ui/BrandEmblem";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { ProductCard } from "@/components/product/ProductCard";
import { EDITORIAL_BANNERS } from "@/config/media";
import type { Product } from "@/types";

export function BestSellersSection({ products }: { products: Product[] }) {
  return (
    <section className="py-10 sm:py-14 bg-[#FBF4E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <OrnamentalDivider
          title="Our Best Sellers"
          subtitle="Most-admired handloom weaves and signature drapes chosen by patrons across India"
        />

        {/* Desktop: 4 Product Cards + Vertical Burgundy "Step into Tradition" Feature Card */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-5 items-stretch">
          {products.slice(0, 4).map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}

          {/* Promotional Feature Card matching reference screenshot */}
          <div className="col-span-2 lg:col-span-1 relative overflow-hidden rounded-sm bg-[#500E14] text-[#FFFBF0] border border-[#CCA888]/50 flex flex-col justify-between p-5 min-h-[260px]">
            <FloralCornerMotif className="absolute -right-6 -top-6 w-28 h-28 rotate-180 opacity-65 pointer-events-none" />
            <FloralCornerMotif className="absolute -left-6 -bottom-6 w-28 h-28 opacity-55 pointer-events-none" />

            <div className="relative z-10">
              <BrandLotusIcon badge className="w-10 h-10 mb-3" />
              <h3 className="font-serif text-2xl sm:text-[26px] font-semibold leading-tight text-[#FFFBF0]">
                Step into Tradition
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#FAEAD9]/90 leading-relaxed">
                Discover the perfect saree for every occasion.
              </p>
              <Link
                href="/collections"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#CCA888] hover:bg-[#b9926f] text-[#240F07] text-xs font-semibold tracking-wide rounded-sm transition-colors"
              >
                Explore More
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="relative z-10 mt-5 h-28 lg:h-32 w-full rounded-sm overflow-hidden border border-[#CCA888]/35">
              <LuxuryImage
                asset={EDITORIAL_BANNERS.stepIntoTradition}
                fill
                compactPlaceholder
                className="w-full h-full"
                sizes="(max-width: 1024px) 100vw, 240px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
