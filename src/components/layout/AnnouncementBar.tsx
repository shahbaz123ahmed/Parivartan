import Link from "next/link";
import { Truck } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-[#500E14] text-[#FFFBF0] text-xs border-b border-[#CCA888]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-center md:justify-between">
        {/* Left / Mobile centered */}
        <div className="flex items-center gap-2 font-normal tracking-wide">
          <Truck className="w-3.5 h-3.5 text-[#CCA888] shrink-0" />
          <span className="hidden md:inline">Free Shipping on Orders Above ₹999</span>
          <span className="md:hidden">Free Shipping Above ₹999</span>
        </div>

        {/* Center Desktop */}
        <p className="hidden md:block text-[#FAEAD9] tracking-wide font-light">
          Welcome to our Saree Collection
        </p>

        {/* Right Desktop */}
        <div className="hidden md:flex items-center gap-2.5 text-[#FAEAD9]">
          <Link
            href="/track-order"
            className="hover:text-[#CCA888] transition-colors"
          >
            Track Order
          </Link>
          <span className="text-[#CCA888]/50">|</span>
          <Link
            href="/faq"
            className="hover:text-[#CCA888] transition-colors"
          >
            Help
          </Link>
        </div>
      </div>
    </div>
  );
}
