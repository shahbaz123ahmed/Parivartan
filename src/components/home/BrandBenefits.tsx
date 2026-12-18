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
      className="relative overflow-hidden bg-gradient-to-b from-[#F6EBDC] to-[#EFE1CF] pt-1 pb-8 sm:pb-10 border-b border-[#CCA888]/35"
    >
      {/* Subtle Burgundy & Gold Zari Corner Flourishes matching luxury drape accent */}
      <svg
        viewBox="0 0 220 90"
        fill="none"
        className="hidden lg:block pointer-events-none absolute left-0 bottom-0 w-52 h-20 opacity-90"
        aria-hidden="true"
      >
        <path d="M0 15C65 40 130 68 210 90H0V15Z" fill="#500E14" />
        <path
          d="M0 15C65 40 130 68 210 90"
          stroke="#CCA888"
          strokeWidth="2.5"
        />
        <path
          d="M0 24C58 46 115 70 185 90"
          stroke="#CCA888"
          strokeOpacity="0.6"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>
      <svg
        viewBox="0 0 220 90"
        fill="none"
        className="hidden lg:block pointer-events-none absolute right-0 bottom-0 w-52 h-20 opacity-90"
        aria-hidden="true"
      >
        <path d="M220 15C155 40 90 68 10 90H220V15Z" fill="#500E14" />
        <path
          d="M220 15C155 40 90 68 10 90"
          stroke="#CCA888"
          strokeWidth="2.5"
        />
        <path
          d="M220 24C162 46 105 70 35 90"
          stroke="#CCA888"
          strokeOpacity="0.6"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Metallic Champagne-Gold Rimmed Capsule Bar */}
        <div className="rounded-2xl md:rounded-full p-[2px] bg-gradient-to-r from-[#B8895C] via-[#F2DEC0] via-50% to-[#B8895C] shadow-[0_10px_28px_rgba(36,15,7,0.08),0_2px_10px_rgba(165,117,84,0.2)]">
          <div className="rounded-[14px] md:rounded-full bg-gradient-to-b from-[#FFFDF8] via-[#FBF3E6] to-[#F5E6D2] px-2 sm:px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(204,168,136,0.45)]">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="relative flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 py-3.5 px-3 sm:py-4 sm:px-5 text-center sm:text-left"
                  >
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-9 w-[1px] bg-gradient-to-b from-transparent via-[#A57554]/55 to-transparent"
                      />
                    )}
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full p-[2px] bg-gradient-to-br from-[#F5E2C4] via-[#CCA888] to-[#9E6E47] shadow-sm shrink-0">
                      <div className="w-full h-full rounded-full bg-gradient-to-b from-[#601119] to-[#430A0F] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#F8E7CE] stroke-[1.6]" />
                      </div>
                    </div>
                    <div>
                      <p className="font-serif text-sm sm:text-[15px] font-semibold text-[#240F07] leading-tight">
                        {item.title}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#240F07]/75 mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center Gold Lotus Divider below pill bar */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="h-[1px] w-20 sm:w-28 bg-gradient-to-r from-transparent to-[#CCA888]" />
          <svg
            viewBox="0 0 40 16"
            fill="none"
            className="w-8 h-3.5 text-[#A57554]"
            aria-hidden="true"
          >
            <path
              d="M20 2C18 6 18 10 20 14C22 10 22 6 20 2Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="currentColor"
              fillOpacity="0.25"
            />
            <path
              d="M20 14C15 12 13 8 14 5C16 7 18 10 20 14Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M20 14C25 12 27 8 26 5C24 7 22 10 20 14Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
          </svg>
          <span className="h-[1px] w-20 sm:w-28 bg-gradient-to-l from-transparent to-[#CCA888]" />
        </div>
      </div>
    </section>
  );
}
