import { Gem, Headphones, ShieldCheck, Truck } from "lucide-react";

const BENEFITS = [
  {
    icon: Gem,
    title: "Premium Quality",
    subtitle: "Guaranteed",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    subtitle: "Across India",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    subtitle: "100% Safe",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    subtitle: "Always Here",
  },
];

export function BrandBenefits() {
  return (
    <section
      aria-label="Brand Benefits"
      className="bg-[#F2E0CC] border-y border-[#CCA888]/45"
    >
      <div className="max-w-7xl mx-auto px-0 md:px-6">
        {/* Desktop 4-column bar, Mobile 2x2 grid with hairline dividers */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#CCA888]/40">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3.5 py-4 px-3 md:py-5 text-center md:text-left"
              >
                <Icon className="w-6 h-6 md:w-7 md:h-7 text-[#240F07] stroke-[1.4] shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-[#240F07] leading-tight">
                    {item.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#240F07]/70 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
