"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { LuxuryImage } from "@/components/ui/LuxuryImage";
import { HERO_SLIDES } from "@/config/media";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTOPLAY_INTERVAL_MS = 4500;

export function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasSwitchedSlide, setHasSwitchedSlide] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(() => {
      setHasSwitchedSlide(true);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused]);

  const current = HERO_SLIDES[activeIndex];
  const headingWords = current.headline.split(" ");

  const goToSlide = (nextIdx: number) => {
    setHasSwitchedSlide(true);
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    goToSlide((activeIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    goToSlide((activeIndex + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured Saree Collections"
      className="relative w-full bg-[#34070B] overflow-hidden"
    >
      {/* Fixed responsive height container sized to show a crisp cream line below the fold */}
      <div className="relative w-full h-[236px] sm:h-[296px] md:h-[410px] lg:h-[calc(100dvh-114px)] lg:min-h-[428px] lg:max-h-[612px]">
        <AnimatePresence mode="sync" initial={true}>
          <motion.div
            key={current.id}
            initial={{ opacity: hasSwitchedSlide ? 0 : 1 }}
            animate={{
              opacity: 1,
              transition: {
                duration: prefersReducedMotion ? 0.25 : 0.75,
                ease: LUXURY_EASE,
              },
            }}
            exit={{
              opacity: 0,
              transition: {
                duration: prefersReducedMotion ? 0.2 : 0.55,
                ease: LUXURY_EASE,
              },
            }}
            className="absolute inset-0 w-full h-full will-change-[opacity]"
          >
            {/* Ken Burns Hero Image Layer (Desktop & Mobile) */}
            <motion.div
              initial={
                prefersReducedMotion ? { scale: 1 } : { scale: 1.05 }
              }
              animate={{
                scale: 1,
                transition: {
                  duration: prefersReducedMotion ? 0 : 1.2,
                  ease: LUXURY_EASE,
                },
              }}
              className="w-full h-full will-change-transform"
            >
              {/* Desktop: full-width edge-to-edge, anchored at top */}
              <div className="hidden md:block relative w-full h-full">
                <LuxuryImage
                  asset={current.desktopImage}
                  fill
                  priority
                  className="w-full h-full"
                  imgClassName="object-cover object-top"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#240F07]/80 via-[#240F07]/35 to-transparent" />
              </div>

              {/* Mobile: full-width, top-anchored fit */}
              <div className="md:hidden relative w-full h-full">
                <LuxuryImage
                  asset={current.mobileImage}
                  fill
                  priority
                  className="w-full h-full"
                  imgClassName="object-cover object-[80%_top]"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#240F07]/85 via-[#240F07]/45 to-transparent" />
              </div>
            </motion.div>

            {/* Editorial Copy Overlay — exits quickly to prevent overlapping text during crossfade */}
            <motion.div
              exit={{
                opacity: 0,
                transition: { duration: 0.18, ease: "easeOut" },
              }}
              className="absolute inset-0 flex items-center"
            >
              <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-14">
                <div
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className="max-w-[235px] sm:max-w-sm md:max-w-md text-[#FFFBF0]"
                >
                  {/* 2. Eyebrow Text (+ Gold Filigree Accent): Y 18 -> 0, 600ms, delay 150ms */}
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 18 }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: prefersReducedMotion ? 0.2 : 0.6,
                        delay: prefersReducedMotion ? 0 : 0.15,
                        ease: LUXURY_EASE,
                      },
                    }}
                    className="will-change-transform"
                  >
                    <div className="hidden md:flex items-center gap-2 mb-2">
                      <span className="h-[1px] w-10 bg-[#CCA888]/70" />
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#CCA888]" />
                      <span className="h-[1px] w-10 bg-[#CCA888]/70" />
                    </div>

                    <p className="font-serif italic text-sm sm:text-lg md:text-xl text-[#FAEAD9] tracking-wide">
                      {current.eyebrow}
                    </p>
                  </motion.div>

                  {/* 3. Main Heading: Word-by-word masked reveal, Y 35 -> 0, 850ms, delay 300ms */}
                  <h1 className="mt-0.5 sm:mt-1 font-serif text-2xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.08] tracking-tight text-[#FFFBF0]">
                    {headingWords.map((word, wordIdx) => (
                      <span
                        key={`${current.id}-word-${wordIdx}`}
                        className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em] last:mr-0"
                      >
                        <motion.span
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 35 }
                          }
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: prefersReducedMotion ? 0.2 : 0.85,
                              delay: prefersReducedMotion
                                ? 0
                                : 0.3 + wordIdx * 0.055,
                              ease: LUXURY_EASE,
                            },
                          }}
                          className="inline-block will-change-transform"
                        >
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </h1>

                  {/* 4. Subheading: Y 15 -> 0, 600ms, delay 550ms */}
                  <motion.p
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 15 }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: prefersReducedMotion ? 0.2 : 0.6,
                        delay: prefersReducedMotion ? 0 : 0.55,
                        ease: LUXURY_EASE,
                      },
                    }}
                    className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm tracking-[0.06em] md:tracking-[0.12em] text-[#CCA888] font-light leading-relaxed will-change-transform"
                  >
                    {current.tagline}
                  </motion.p>

                  {/* 5. CTA Button: scale 0.96 -> 1, 500ms, delay 750ms + smooth hover & arrow slide */}
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96 }
                    }
                    animate={{
                      opacity: 1,
                      scale: 1,
                      transition: {
                        duration: prefersReducedMotion ? 0.2 : 0.5,
                        delay: prefersReducedMotion ? 0 : 0.75,
                        ease: LUXURY_EASE,
                      },
                    }}
                    className="mt-3.5 sm:mt-5 md:mt-6 will-change-transform"
                  >
                    <Link
                      href={current.ctaHref}
                      className="group inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full bg-[#240F07]/80 md:bg-[#500E14]/90 hover:bg-[#500E14] border border-[#CCA888] text-[#FFFBF0] text-xs sm:text-sm font-medium tracking-wide transition-colors duration-300 ease-out"
                    >
                      <span className="hidden md:inline">{current.ctaLabel}</span>
                      <span className="md:hidden">Shop Now</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#CCA888] transition-transform duration-300 ease-out group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* 6. Slider Controls: Desktop Carousel Arrows */}
        <motion.button
          type="button"
          onClick={handlePrev}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Previous hero slide"
          whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.2, ease: LUXURY_EASE }}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#240F07]/50 hover:bg-[#500E14]/90 border border-[#CCA888]/60 hover:border-[#CCA888] items-center justify-center text-[#FFFBF0] opacity-85 hover:opacity-100 transition-[background-color,border-color,opacity] duration-300"
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.button>
        <motion.button
          type="button"
          onClick={handleNext}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Next hero slide"
          whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.2, ease: LUXURY_EASE }}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#240F07]/50 hover:bg-[#500E14]/90 border border-[#CCA888]/60 hover:border-[#CCA888] items-center justify-center text-[#FFFBF0] opacity-85 hover:opacity-100 transition-[background-color,border-color,opacity] duration-300"
        >
          <ChevronRight className="w-4 h-4" />
        </motion.button>

        {/* Pagination Dots with animated active width */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="absolute bottom-3 left-5 md:left-14 z-20 flex items-center gap-2"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="py-1 flex items-center focus:outline-none"
              >
                <motion.span
                  initial={false}
                  animate={{
                    width: isActive ? 24 : 6,
                    opacity: isActive ? 1 : 0.55,
                    backgroundColor: isActive ? "#CCA888" : "#FFFBF0",
                  }}
                  whileHover={{ opacity: 0.95 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.4,
                    ease: LUXURY_EASE,
                  }}
                  className="block h-1.5 rounded-full"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
