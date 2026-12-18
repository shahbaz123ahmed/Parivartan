import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Award, HeartHandshake, Sparkles } from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { OrnamentalDivider } from "@/components/ui/BrandEmblem";
import { EDITORIAL_BANNERS } from "@/config/media";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the Pariivartan heritage—partnering directly with master handloom weavers across Varanasi, Kanchipuram, Yeola, and Chanderi.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 aspect-[4/4.6] rounded-sm overflow-hidden border border-[#CCA888]/60 bg-[#F2E0CC]">
          <LuxuryImage
            asset={EDITORIAL_BANNERS.aboutHeritage}
            priority
            className="w-full h-full"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A57554] font-semibold">
            Our Heritage &amp; Craft
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#240F07] leading-tight">
            Elegance Woven with Reverence for the Loom
          </h1>
          <p className="text-sm sm:text-base text-[#240F07]/85 leading-relaxed">
            Pariivartan was born from a simple conviction: a truly memorable saree carries the unhurried devotion of the hands that wove it. Working directly with generational karigar families in Varanasi, Kanchipuram, Yeola, Chanderi, and Maheshwar, we curate small-batch heirloom drapes crafted in pure mulberry silk, handspun linen, and authentic zari.
          </p>
          <p className="text-sm sm:text-base text-[#240F07]/85 leading-relaxed">
            Each Pariivartan saree passes a 14-point loom inspection, is finished with hand-knotted pallu tassels, and arrives nestled in unbleached cotton muslin so it remains luminous for decades.
          </p>

          <div className="pt-2">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 px-7 py-3 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-sm font-medium tracking-wide rounded-sm transition-colors"
            >
              Explore Our Weaves
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Three Pillars */}
      <section className="mt-16 pt-12 border-t border-[#CCA888]/40">
        <OrnamentalDivider title="The Pariivartan Promise" />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Award,
              title: "Pure Handloom Provenance",
              text: "Direct partnerships with master weaving guilds ensure authentic pure silk warps, crisp korvai joins, and certified craftsmanship.",
            },
            {
              icon: HeartHandshake,
              title: "Fair Artisan Stewardship",
              text: "Every loom commission provides fair, consistent livelihoods and preserves rare kadhua and tapestry techniques for the next generation.",
            },
            {
              icon: Sparkles,
              title: "Heirloom Presentation",
              text: "Delivered with complimentary breathable muslin storage pouches, silk care cards, and concierge bridal trousseau assistance.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6"
              >
                <Icon className="w-7 h-7 text-[#500E14] mb-3 stroke-[1.5]" />
                <h2 className="font-serif text-2xl font-semibold text-[#240F07]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm text-[#240F07]/80 leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
