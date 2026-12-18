"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Category } from "@/types";

function CategoryBadgeImage({
  src,
  alt,
  name,
}: {
  src?: string;
  alt: string;
  name: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className="relative w-full aspect-[1027/1531] overflow-visible">
        <Image
          src={src}
          alt={alt}
          fill
          onError={() => setHasError(true)}
          sizes="(max-width: 640px) 186px, (max-width: 1024px) 220px, 210px"
          className="object-contain object-bottom origin-bottom drop-shadow-[0_12px_22px_rgba(36,15,7,0.14)] scale-100 transition-transform duration-500 ease-out group-hover:scale-[1.06] will-change-transform"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[1027/1531] rounded-t-[110px] rounded-b-[24px] border-2 border-[#CCA888]/80 bg-[#FAEAD9]/60 flex items-center justify-center px-4 text-center">
      <span className="font-serif text-lg font-semibold text-[#500E14]">
        {name}
      </span>
    </div>
  );
}

export function CategoryCarousel({ categories }: { categories: Category[] }) {
  const marqueeCategories = [...categories, ...categories];

  return (
    <section
      aria-label="Shop by Category"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FBF4E8] via-[#FDF7EE] to-[#F6EBDC] pt-5 pb-7 sm:pt-7 sm:pb-9"
    >
      {/* Subtle Heritage Palace Arch & Mandala Corner Ornaments */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        className="hidden md:block pointer-events-none absolute -top-6 -left-6 w-56 h-56 text-[#CCA888] opacity-25"
        aria-hidden="true"
      >
        <circle cx="40" cy="40" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="40" cy="40" r="105" stroke="currentColor" strokeWidth="1" />
        <circle cx="40" cy="40" r="70" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 4" />
      </svg>
      <svg
        viewBox="0 0 260 260"
        fill="none"
        className="hidden md:block pointer-events-none absolute -top-6 -right-6 w-56 h-56 text-[#CCA888] opacity-25"
        aria-hidden="true"
      >
        <circle cx="220" cy="40" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="220" cy="40" r="105" stroke="currentColor" strokeWidth="1" />
        <circle cx="220" cy="40" r="70" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 4" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Luxury Ornamental Header */}
        <div className="text-center mb-4 sm:mb-6">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <div className="hidden sm:flex items-center flex-1 max-w-[150px]">
              <span className="h-[1px] w-full bg-gradient-to-r from-transparent to-[#CCA888]" />
              <span className="w-2 h-2 rotate-45 border border-[#CCA888] bg-[#FBF4E8] shrink-0 mx-1" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#A57554] shrink-0" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-tight text-[#240F07]">
              Shop by <span className="text-[#500E14]">Category</span>
            </h2>

            <div className="hidden sm:flex items-center flex-1 max-w-[150px]">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#A57554] shrink-0" />
              <span className="w-2 h-2 rotate-45 border border-[#CCA888] bg-[#FBF4E8] shrink-0 mx-1" />
              <span className="h-[1px] w-full bg-gradient-to-l from-transparent to-[#CCA888]" />
            </div>
          </div>

          <div className="mt-1.5 flex items-center justify-center gap-3">
            <span className="hidden sm:block h-[1px] w-12 bg-[#CCA888]/65" />
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#240F07]/75 font-medium">
              Explore Our Exclusive Saree Collection
            </p>
            <span className="hidden sm:block h-[1px] w-12 bg-[#CCA888]/65" />
          </div>

          {/* Delicate Gold Floral Flourish */}
          <svg
            viewBox="0 0 80 20"
            fill="none"
            className="w-16 h-5 mx-auto mt-2 text-[#A57554]"
            aria-hidden="true"
          >
            <path
              d="M40 2C37 7 37 12 40 16C43 12 43 7 40 2Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="currentColor"
              fillOpacity="0.22"
            />
            <path
              d="M40 16C33 14 30 9 31 5C34 7 38 11 40 16Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M40 16C47 14 50 9 49 5C46 7 42 11 40 16Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path d="M8 15H24M56 15H72" stroke="#CCA888" strokeWidth="1" />
          </svg>
        </div>

        {/* Mobile View: Right-to-Left Continuous Floating Marquee (no top clipping) */}
        <div className="md:hidden -mx-4 overflow-x-clip pt-6 pb-3">
          <div className="flex w-max gap-4 pr-4 animate-marquee-rtl hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {marqueeCategories.map((category, idx) => (
              <div
                key={`${category.id}-${idx}`}
                className="shrink-0 w-[184px] sm:w-[200px]"
                aria-hidden={idx >= categories.length ? true : undefined}
              >
                <Link
                  href={`/collections?category=${category.slug}`}
                  aria-label={`${category.name} — Shop Now`}
                  tabIndex={idx >= categories.length ? -1 : undefined}
                  className="group block"
                >
                  <CategoryBadgeImage
                    src={category.image.localSrc || category.image.url}
                    alt={category.image.alt}
                    name={category.name}
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop Grid: Generous top room so upward zoom never clips */}
        <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-6 gap-5 pt-7 pb-2 overflow-visible">
          {categories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="overflow-visible"
            >
              <Link
                href={`/collections?category=${category.slug}`}
                aria-label={`${category.name} — Shop Now`}
                className="group block overflow-visible"
              >
                <CategoryBadgeImage
                  src={category.image.localSrc || category.image.url}
                  alt={category.image.alt}
                  name={category.name}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
