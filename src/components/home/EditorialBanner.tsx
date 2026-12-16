import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { EDITORIAL_BANNERS } from "@/config/media";

export function EditorialBanner() {
  return (
    <section className="py-6 sm:py-10 bg-[#FBF4E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-sm border border-[#CCA888]/60 bg-[#FAEAD9]">
          {/* Left Photography */}
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px]">
            <LuxuryImage
              asset={EDITORIAL_BANNERS.atelierBanner}
              fill
              className="w-full h-full"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-5 bg-[#500E14] text-[#FFFBF0] p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#CCA888] font-medium">
              The Royal Atelier Edit
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#FFFBF0]">
              Woven by Master Karigars, Treasured for Generations
            </h2>
            <p className="mt-3.5 text-sm text-[#FAEAD9]/90 leading-relaxed">
              From hand-dyed Katan silk warps in Varanasi to three-ply korvai borders in Kanchipuram, every Parivartan saree honours centuries of unhurried Indian textile heritage.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/collections?category=bridal-sarees"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#CCA888] hover:bg-[#b9926f] text-[#240F07] text-sm font-semibold tracking-wide rounded-sm transition-colors"
              >
                Explore Bridal Edit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center px-5 py-2.5 border border-[#CCA888]/70 text-[#FFFBF0] hover:bg-[#3B090E] text-sm font-medium rounded-sm transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
