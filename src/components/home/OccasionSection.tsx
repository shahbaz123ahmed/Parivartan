import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OrnamentalDivider } from "@/components/ui/BrandEmblem";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import type { Occasion } from "@/types";

export function OccasionSection({ occasions }: { occasions: Occasion[] }) {
  return (
    <section className="py-10 sm:py-14 bg-[#FAEAD9] border-y border-[#CCA888]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <OrnamentalDivider
          title="Shop by Occasion"
          subtitle="Thoughtfully curated silhouettes for every ceremony, celebration, and serene weekday"
        />

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
          {occasions.map((occasion) => (
            <Link
              key={occasion.id}
              href={`/collections?occasion=${occasion.slug}`}
              className="group relative overflow-hidden rounded-sm border border-[#CCA888]/50 bg-[#FFFBF0] flex flex-col"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F2E0CC]">
                <LuxuryImage
                  asset={occasion.image}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 20vw"
                />
              </div>
              <div className="p-3.5 bg-[#FFFBF0] flex items-center justify-between gap-2 border-t border-[#CCA888]/30">
                <div className="min-w-0">
                  <h3 className="font-serif text-lg font-semibold text-[#240F07] group-hover:text-[#500E14] transition-colors">
                    {occasion.name}
                  </h3>
                  <p className="text-[11px] text-[#A57554] truncate">
                    {occasion.tagline}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A57554] group-hover:text-[#500E14] shrink-0 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
