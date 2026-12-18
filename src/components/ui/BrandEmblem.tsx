import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandLotusIcon({
  className = "w-10 h-10",
  badge = false,
}: {
  className?: string;
  badge?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center shrink-0 overflow-hidden",
        badge && "bg-[#FFFBF0] rounded-sm p-1 border border-[#CCA888]/50",
        className
      )}
    >
      <Image
        src="/images/brand/pariivartan-logo.png"
        alt="Pariivartan logo"
        fill
        sizes="64px"
        className={cn("object-contain", badge && "p-0.5")}
      />
    </span>
  );
}

export function OrnamentalDivider({
  title,
  subtitle,
  className = "",
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        <div className="hidden sm:flex items-center flex-1 max-w-[160px]">
          <span className="h-[1px] w-full bg-gradient-to-r from-transparent to-[#CCA888]" />
          <span className="w-2 h-2 rotate-45 border border-[#CCA888] bg-[#FBF4E8] shrink-0" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-wide text-[#240F07]">
          {title}
        </h2>
        <div className="hidden sm:flex items-center flex-1 max-w-[160px]">
          <span className="w-2 h-2 rotate-45 border border-[#CCA888] bg-[#FBF4E8] shrink-0" />
          <span className="h-[1px] w-full bg-gradient-to-l from-transparent to-[#CCA888]" />
        </div>
      </div>
      {subtitle && (
        <p className="mt-1.5 text-sm sm:text-[15px] text-[#240F07]/70 max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function FloralCornerMotif({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 110C10 60 60 10 110 10"
        stroke="#CCA888"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <path
        d="M28 92C28 58 58 28 92 28"
        stroke="#CCA888"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <circle cx="38" cy="38" r="10" stroke="#CCA888" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="62" cy="22" r="6" stroke="#CCA888" strokeOpacity="0.3" strokeWidth="1" />
      <circle cx="22" cy="62" r="6" stroke="#CCA888" strokeOpacity="0.3" strokeWidth="1" />
    </svg>
  );
}
