import React from "react";

export function BrandLotusIcon({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center petal */}
      <path
        d="M32 6C27 14 25 22 32 34C39 22 37 14 32 6Z"
        stroke="#CCA888"
        strokeWidth="1.6"
        fill="#CCA888"
        fillOpacity="0.18"
      />
      {/* Inner left & right petals */}
      <path
        d="M32 34C23 29 19 20 21 12C26 16 29 24 32 34Z"
        stroke="#CCA888"
        strokeWidth="1.5"
        fill="#CCA888"
        fillOpacity="0.12"
      />
      <path
        d="M32 34C41 29 45 20 43 12C38 16 35 24 32 34Z"
        stroke="#CCA888"
        strokeWidth="1.5"
        fill="#CCA888"
        fillOpacity="0.12"
      />
      {/* Outer left & right petals */}
      <path
        d="M32 35C20 34 12 28 11 20C18 21 25 27 32 35Z"
        stroke="#A57554"
        strokeWidth="1.4"
        fill="#CCA888"
        fillOpacity="0.08"
      />
      <path
        d="M32 35C44 34 52 28 53 20C46 21 39 27 32 35Z"
        stroke="#A57554"
        strokeWidth="1.4"
        fill="#CCA888"
        fillOpacity="0.08"
      />
      {/* Base flourish */}
      <path
        d="M16 38C22 41 42 41 48 38"
        stroke="#CCA888"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="40" r="1.5" fill="#CCA888" />
    </svg>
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
