import Link from "next/link";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import type { Category } from "@/types";

export function CategoryCarousel({ categories }: { categories: Category[] }) {
  return (
    <section
      aria-label="Shop by Category"
      className="bg-[#FBF4E8] py-7 sm:py-10 border-b border-[#CCA888]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex md:grid md:grid-cols-6 gap-5 sm:gap-6 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/collections?category=${category.slug}`}
              className="group flex flex-col items-center text-center shrink-0 w-[86px] sm:w-[104px] md:w-auto"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full p-1 border border-[#CCA888] bg-[#FFFBF0] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#500E14]">
                <LuxuryImage
                  asset={category.image}
                  compactPlaceholder
                  className="w-full h-full rounded-full"
                  sizes="(max-width: 768px) 84px, 120px"
                />
              </div>
              <span className="mt-2.5 font-serif text-sm sm:text-[15px] font-semibold text-[#240F07] leading-tight group-hover:text-[#500E14] transition-colors">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
