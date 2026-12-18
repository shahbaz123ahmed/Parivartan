import Link from "next/link";
import { Instagram } from "lucide-react";
import { OrnamentalDivider } from "@/components/ui/BrandEmblem";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { INSTAGRAM_GALLERY } from "@/config/media";

export function InstagramGallery() {
  return (
    <section className="py-10 sm:py-14 bg-[#F2E0CC]/55 border-t border-[#CCA888]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <OrnamentalDivider
          title="Draped in Tradition"
          subtitle="Follow @pariivartansarees for bridal trousseau styling and weave stories"
        />

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_GALLERY.map((post) => (
            <Link
              key={post.id}
              href={`/products/${post.productSlug}`}
              className="group relative aspect-square overflow-hidden rounded-sm border border-[#CCA888]/40 bg-[#FFFBF0]"
            >
              <LuxuryImage
                asset={post.image}
                className="w-full h-full"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
                compactPlaceholder
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
              <div className="absolute inset-0 bg-[#500E14]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex flex-col items-center justify-center p-3 text-center text-[#FFFBF0]">
                <Instagram className="w-5 h-5 text-[#CCA888] mb-1.5" />
                <p className="font-serif text-sm font-medium leading-snug">
                  {post.caption}
                </p>
                <span className="mt-1 text-[10px] uppercase tracking-widest text-[#CCA888]">
                  Shop Look
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
