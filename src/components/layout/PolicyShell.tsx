import React from "react";

export function PolicyShell({
  eyebrow,
  title,
  updatedAt,
  children,
}: {
  eyebrow: string;
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="border-b border-[#CCA888]/45 pb-5 mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
          {eyebrow}
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
          {title}
        </h1>
        <p className="mt-1.5 text-xs text-[#240F07]/60">
          Last updated: {updatedAt}
        </p>
      </div>

      <article className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 sm:p-9 space-y-6 text-sm sm:text-[15px] text-[#240F07]/85 leading-relaxed">
        {children}
      </article>
    </div>
  );
}
