import { Quote, Star } from "lucide-react";
import { OrnamentalDivider } from "@/components/ui/BrandEmblem";
import { TESTIMONIALS } from "@/data/catalog";

export function TestimonialsSection() {
  return (
    <section className="py-10 sm:py-14 bg-[#FBF4E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <OrnamentalDivider
          title="Stories of Grace"
          subtitle="Words from women who draped Pariivartan for life's cherished milestones"
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#CCA888] text-[#CCA888]"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#CCA888]/70" />
                </div>
                <p className="font-serif text-lg text-[#240F07] leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F2E0CC]">
                <p className="text-sm font-semibold text-[#240F07]">{item.name}</p>
                <p className="text-xs text-[#A57554] mt-0.5">
                  {item.city} · {item.saree}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
