"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, Leaf, Play, Users, X } from "lucide-react";
import { EDITORIAL_BANNERS } from "@/config/media";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT_OPTS = { once: true, amount: 0.2 } as const;

function HandloomWeaveIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 12L14 3M9 16L18 7M13 20L22 11M17 24L25 16"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M3 16L12 25M7 12L16 21M11 8L20 17M15 4L24 13"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ART_FEATURES = [
  { label: "Heritage Weaves", type: "weave" as const },
  { label: "Pure & Natural Fibres", type: "leaf" as const },
  { label: "Artisan Crafted", type: "users" as const },
  { label: "Timeless Quality", type: "award" as const },
];

export function EditorialBanner() {
  const [craftOpen, setCraftOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0, distance = 18) => ({
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: distance },
    whileInView: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.2 : 0.72,
        delay: prefersReducedMotion ? 0 : delay,
        ease: LUXURY_EASE,
      },
    },
    viewport: VIEWPORT_OPTS,
  });

  useEffect(() => {
    if (!craftOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCraftOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [craftOpen]);

  return (
    <section
      aria-label="Handloom Heritage Atelier"
      className="relative w-full bg-[#FBF4E8] py-3 sm:py-5 overflow-x-clip"
    >
      <div className="w-full space-y-2 sm:space-y-2.5">
        {/* ================================================================
            BAND 1: 55% Loom & Silk Spools (Left) | 45% Burgundy Story (Right)
           ================================================================ */}
        <div className="group/band1 relative w-full overflow-hidden border-y border-[#CCA888]/30 bg-[#4A0D13]">
          <div className="grid grid-cols-1 md:grid-cols-12 md:h-[325px] lg:h-[355px] xl:h-[380px]">
            {/* Left Photography with slow Ken Burns scroll reveal */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -24, scale: 1.07 }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
                transition: {
                  duration: prefersReducedMotion ? 0.2 : 1.15,
                  ease: LUXURY_EASE,
                },
              }}
              viewport={VIEWPORT_OPTS}
              className="md:col-span-7 relative h-[215px] sm:h-[260px] md:h-full overflow-hidden will-change-transform"
            >
              <Image
                src={EDITORIAL_BANNERS.atelierSpools.localSrc!}
                alt={EDITORIAL_BANNERS.atelierSpools.alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover/band1:scale-[1.03]"
              />
              <div className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent to-[#4A0D13]" />
            </motion.div>

            {/* Right Deep Burgundy Panel with staggered editorial entrance */}
            <div className="md:col-span-5 relative bg-gradient-to-br from-[#520F17] via-[#4A0D13] to-[#3B090E] text-[#FFFBF0] px-6 py-8 sm:px-9 md:px-8 lg:px-12 flex flex-col justify-center overflow-hidden">
              {/* Breathing Etched Gold Lotus Watermark */}
              <motion.svg
                viewBox="0 0 180 180"
                fill="none"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: [0.1, 0.22, 0.1],
                        scale: [1, 1.05, 1],
                      }
                }
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none hidden sm:block absolute -right-8 top-1/2 -translate-y-1/2 w-44 h-44 text-[#CCA888] opacity-[0.14]"
                aria-hidden="true"
              >
                <path
                  d="M90 25C74 56 74 96 90 130C106 96 106 56 90 25Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M90 130C52 118 32 82 36 52C58 68 78 96 90 130Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M90 130C128 118 148 82 144 52C122 68 102 96 90 130Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M90 130C44 134 18 112 14 88C40 94 68 108 90 130Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M90 130C136 134 162 112 166 88C140 94 112 108 90 130Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </motion.svg>

              <div className="relative z-10 max-w-md">
                <motion.div {...fadeUp(0.08, 14)} className="flex items-center gap-3">
                  <motion.span
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={VIEWPORT_OPTS}
                    transition={{ duration: 0.6, delay: 0.15, ease: LUXURY_EASE }}
                    className="h-[1px] w-7 bg-[#CCA888]/65 origin-right"
                  />
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#FAEAD9]/90 font-medium">
                    Handloom Heritage Atelier
                  </span>
                  <motion.span
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={VIEWPORT_OPTS}
                    transition={{ duration: 0.6, delay: 0.15, ease: LUXURY_EASE }}
                    className="h-[1px] w-7 bg-[#CCA888]/65 origin-left"
                  />
                </motion.div>

                <motion.h2
                  {...fadeUp(0.18, 22)}
                  className="mt-2.5 font-serif text-3xl lg:text-[38px] xl:text-[42px] font-medium leading-[1.1] text-[#FFFBF0]"
                >
                  Woven by Master Karigars,
                  <br />
                  Treasured for Generations
                </motion.h2>

                <motion.p
                  {...fadeUp(0.28, 16)}
                  className="mt-3 text-xs sm:text-sm text-[#FAEAD9]/88 leading-relaxed"
                >
                  Exquisite handloom sarees from the looms of Varanasi, crafted
                  with centuries-old techniques and unparalleled artistry.
                </motion.p>

                <motion.div
                  {...fadeUp(0.38, 14)}
                  className="mt-5 flex flex-wrap items-center gap-3"
                >
                  <Link
                    href="/collections?fabric=Banarasi%20Katan%20Silk"
                    className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F6E6D0] hover:bg-[#FFFBF0] text-[#240F07] text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span>Explore Handloom Edit</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#CCA888]/60 hover:border-[#CCA888] bg-[#3B090E]/45 hover:bg-[#3B090E]/85 text-[#FFFBF0] text-xs sm:text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span className="w-5 h-5 rounded-full border border-[#CCA888]/80 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-2.5 h-2.5 fill-current ml-0.5 text-[#FAEAD9]" />
                    </span>
                    <span>Our Story</span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            BAND 2: Karigar Portrait (Left) | Ivory Hub (Center) | Folded Sarees (Right)
           ================================================================ */}
        <div className="group/band2 relative w-full overflow-hidden border-y border-[#CCA888]/35 bg-[#F8EDE0]">
          <div className="flex flex-col md:flex-row w-full md:h-[330px] lg:h-[355px] xl:h-[375px]">
            {/* Left Image slides in gently from left */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -30, scale: 1.05 }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
                transition: {
                  duration: prefersReducedMotion ? 0.2 : 1.05,
                  ease: LUXURY_EASE,
                },
              }}
              viewport={VIEWPORT_OPTS}
              className="relative w-full md:w-[26.5%] h-[210px] sm:h-[240px] md:h-full overflow-hidden shrink-0 will-change-transform"
            >
              <Image
                src={EDITORIAL_BANNERS.atelierMasterWeaver.localSrc!}
                alt={EDITORIAL_BANNERS.atelierMasterWeaver.alt}
                fill
                sizes="(max-width: 768px) 100vw, 27vw"
                className="object-cover object-[42%_center] transition-transform duration-1000 ease-out group-hover/band2:scale-[1.04]"
              />
              <div className="hidden md:block absolute inset-y-0 right-0 w-10 bg-gradient-to-r from-transparent to-[#F8EDE0]" />
            </motion.div>

            {/* Center Editorial Hub: Staggered typography + cascading feature icons */}
            <div className="relative w-full md:w-[47%] bg-gradient-to-r from-[#F8EDE0] via-[#FCF6EC] to-[#F7EAD8] px-5 py-7 sm:px-8 md:px-6 lg:px-10 flex flex-col items-center justify-center text-center">
              <motion.div
                {...fadeUp(0.06, 12)}
                className="flex items-center justify-center gap-3"
              >
                <motion.span
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ duration: 0.6, delay: 0.14, ease: LUXURY_EASE }}
                  className="h-[1px] w-7 sm:w-9 bg-[#A57554]/60 origin-right"
                />
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#500E14]/90 font-semibold">
                  Handloom Heritage Atelier
                </span>
                <motion.span
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ duration: 0.6, delay: 0.14, ease: LUXURY_EASE }}
                  className="h-[1px] w-7 sm:w-9 bg-[#A57554]/60 origin-left"
                />
              </motion.div>

              <motion.h2
                {...fadeUp(0.14, 18)}
                className="mt-2 font-serif text-3xl lg:text-[38px] xl:text-[42px] font-semibold leading-tight text-[#240F07]"
              >
                The Art of Indian Handloom
              </motion.h2>

              <motion.p
                {...fadeUp(0.22, 14)}
                className="mt-2 text-xs sm:text-[13px] text-[#240F07]/80 leading-relaxed max-w-md"
              >
                A celebration of India&apos;s rich weaving legacy, where skilled
                karigars bring timeless traditions to life.
              </motion.p>

              {/* 4 Cascading Feature Icon Pillars */}
              <div className="mt-5 w-full max-w-xl grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:gap-y-0 sm:divide-x divide-[#CCA888]/45">
                {ART_FEATURES.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 16, scale: 0.96 }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: prefersReducedMotion ? 0.2 : 0.55,
                        delay: prefersReducedMotion ? 0 : 0.26 + idx * 0.09,
                        ease: LUXURY_EASE,
                      },
                    }}
                    viewport={VIEWPORT_OPTS}
                    className="group/pillar flex flex-col items-center justify-start px-2 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="w-8 h-8 flex items-center justify-center text-[#4A1812] transition-colors duration-300 group-hover/pillar:text-[#500E14] group-hover/pillar:scale-110">
                      {item.type === "weave" && (
                        <HandloomWeaveIcon className="w-6 h-6" />
                      )}
                      {item.type === "leaf" && (
                        <Leaf className="w-6 h-6 stroke-[1.35]" />
                      )}
                      {item.type === "users" && (
                        <Users className="w-6 h-6 stroke-[1.35]" />
                      )}
                      {item.type === "award" && (
                        <Award className="w-6 h-6 stroke-[1.35]" />
                      )}
                    </div>
                    <span className="mt-1.5 text-[11px] font-medium text-[#240F07]/85 leading-tight">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div {...fadeUp(0.46, 12)}>
                <Link
                  href="/collections"
                  className="group mt-5 inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 shadow-xs hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span>Discover the Heritage</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            {/* Right Image slides in gently from right */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 30, scale: 1.05 }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
                transition: {
                  duration: prefersReducedMotion ? 0.2 : 1.05,
                  ease: LUXURY_EASE,
                },
              }}
              viewport={VIEWPORT_OPTS}
              className="relative w-full md:w-[26.5%] h-[210px] sm:h-[240px] md:h-full overflow-hidden shrink-0 will-change-transform"
            >
              <Image
                src={EDITORIAL_BANNERS.atelierShowcase.localSrc!}
                alt={EDITORIAL_BANNERS.atelierShowcase.alt}
                fill
                sizes="(max-width: 768px) 100vw, 27vw"
                className="object-cover object-[28%_center] transition-transform duration-1000 ease-out group-hover/band2:scale-[1.04]"
              />
              <div className="hidden md:block absolute inset-y-0 left-0 w-10 bg-gradient-to-l from-transparent to-[#F7EAD8]" />
            </motion.div>
          </div>
        </div>

        {/* ================================================================
            BAND 3: 30% Varanasi Ghats (Left) + 70% Weaving Loom (Right)
           ================================================================ */}
        <div className="group/band3 relative w-full overflow-hidden border-y border-[#CCA888]/30 bg-[#240F07]">
          {/* Desktop & Tablet (md+) 30/70 Split */}
          <div className="relative hidden md:flex w-full h-[330px] lg:h-[360px] xl:h-[385px]">
            {/* LEFT SIDE — 30% WIDTH: Varanasi Ghats with subtle ambient Ken Burns */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06 }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
                transition: {
                  duration: prefersReducedMotion ? 0.2 : 1.15,
                  ease: LUXURY_EASE,
                },
              }}
              viewport={VIEWPORT_OPTS}
              className="relative w-[30%] h-full overflow-hidden shrink-0 will-change-transform"
            >
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { scale: [1, 1.04, 1] }
                }
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={EDITORIAL_BANNERS.atelierVaranasi.localSrc!}
                  alt={EDITORIAL_BANNERS.atelierVaranasi.alt}
                  fill
                  sizes="30vw"
                  className="object-cover object-[18%_center] brightness-[0.82] sepia-[0.18] transition-transform duration-1000 ease-out group-hover/band3:scale-[1.03]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#240F07]/40 via-[#240F07]/30 to-[#2B1209]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#240F07]/50 via-transparent to-[#240F07]/20" />
            </motion.div>

            {/* RIGHT SIDE — 70% WIDTH: Artisan Weaving Banarasi Silk */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06 }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
                transition: {
                  duration: prefersReducedMotion ? 0.2 : 1.25,
                  ease: LUXURY_EASE,
                },
              }}
              viewport={VIEWPORT_OPTS}
              className="relative w-[70%] h-full overflow-hidden shrink-0 will-change-transform"
            >
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { scale: [1.03, 1, 1.03] }
                }
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={EDITORIAL_BANNERS.atelierBanner.localSrc!}
                  alt={EDITORIAL_BANNERS.atelierBanner.alt}
                  fill
                  sizes="70vw"
                  className="object-cover object-[72%_center] transition-transform duration-1000 ease-out group-hover/band3:scale-[1.03]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2B1209] via-[#2B1209]/75 via-[22%] to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#240F07]/35 via-transparent to-[#240F07]/15" />
            </motion.div>

            {/* Seamless Espresso Blend Across 30/70 Boundary */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[21%] w-[24%] bg-gradient-to-r from-transparent via-[#2B1209]/95 to-transparent"
            />

            {/* Text Overlay on Left + Transition Zone */}
            <div className="absolute inset-0 z-10 flex items-center pointer-events-none">
              <div className="max-w-7xl w-full mx-auto px-8 lg:px-14">
                <div className="max-w-[440px] lg:max-w-[490px] pointer-events-auto">
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.85, y: 8 }
                    }
                    whileInView={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      transition: {
                        duration: prefersReducedMotion ? 0.2 : 0.6,
                        ease: LUXURY_EASE,
                      },
                    }}
                    viewport={VIEWPORT_OPTS}
                  >
                    <svg
                      viewBox="0 0 44 20"
                      fill="none"
                      className="w-7 h-4 text-[#CCA888] mb-2"
                      aria-hidden="true"
                    >
                      <path
                        d="M22 2C19.5 6.5 19.5 12 22 16.5C24.5 12 24.5 6.5 22 2Z"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M22 16.5C15.5 14.5 12 9.5 13 5C16.5 7.5 20 11.5 22 16.5Z"
                        stroke="currentColor"
                        strokeWidth="1.1"
                      />
                      <path
                        d="M22 16.5C28.5 14.5 32 9.5 31 5C27.5 7.5 24 11.5 22 16.5Z"
                        stroke="currentColor"
                        strokeWidth="1.1"
                      />
                    </svg>
                  </motion.div>

                  <motion.div
                    {...fadeUp(0.1, 14)}
                    className="flex items-center gap-3"
                  >
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#CCA888] font-medium">
                      Handloom Heritage Atelier
                    </span>
                    <motion.span
                      initial={prefersReducedMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={VIEWPORT_OPTS}
                      transition={{
                        duration: 0.65,
                        delay: 0.2,
                        ease: LUXURY_EASE,
                      }}
                      className="h-[1px] w-7 bg-[#CCA888]/60 origin-left"
                    />
                  </motion.div>

                  <motion.h2
                    {...fadeUp(0.2, 22)}
                    className="mt-2 font-serif text-4xl lg:text-[46px] xl:text-[50px] font-medium leading-[1.08] tracking-tight text-[#FFFBF0]"
                  >
                    From Loom to Legacy
                  </motion.h2>

                  <motion.p
                    {...fadeUp(0.3, 16)}
                    className="mt-2.5 text-xs sm:text-sm lg:text-[15px] text-[#FAEAD9]/90 leading-relaxed max-w-md"
                  >
                    Handwoven sarees that carry the soul of India&apos;s timeless
                    textile heritage.
                  </motion.p>

                  <motion.div
                    {...fadeUp(0.4, 14)}
                    className="mt-5 flex flex-wrap items-center gap-4"
                  >
                    <Link
                      href="/collections?category=banarasi-sarees"
                      className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-sm bg-[#FAEAD9] hover:bg-[#FFFBF0] text-[#240F07] text-xs lg:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <span>Explore the Collection</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setCraftOpen(true)}
                      className="group inline-flex items-center gap-2.5 text-xs lg:text-sm font-medium text-[#FFFBF0] hover:text-[#CCA888] transition-colors py-1.5"
                    >
                      <span className="w-8 h-8 rounded-full border border-[#CCA888]/80 group-hover:border-[#CCA888] group-hover:bg-[#500E14]/60 group-hover:scale-110 flex items-center justify-center transition-all duration-300">
                        <Play className="w-3 h-3 fill-current ml-0.5 text-[#FAEAD9]" />
                      </span>
                      <span>Watch the Craft</span>
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile (< md) Stacked Split Image + Animated Readable Editorial Card */}
          <div className="md:hidden">
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
                transition: { duration: 0.85, ease: LUXURY_EASE },
              }}
              viewport={VIEWPORT_OPTS}
              className="grid grid-cols-12 h-[215px] w-full overflow-hidden"
            >
              <div className="col-span-4 relative h-full">
                <Image
                  src={EDITORIAL_BANNERS.atelierVaranasi.localSrc!}
                  alt={EDITORIAL_BANNERS.atelierVaranasi.alt}
                  fill
                  sizes="34vw"
                  className="object-cover object-[20%_center] brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#281108]/80" />
              </div>
              <div className="col-span-8 relative h-full">
                <Image
                  src={EDITORIAL_BANNERS.atelierBanner.localSrc!}
                  alt={EDITORIAL_BANNERS.atelierBanner.alt}
                  fill
                  sizes="66vw"
                  className="object-cover object-[70%_center]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#281108]/75 via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div
              {...fadeUp(0.12, 16)}
              className="px-5 py-6 bg-gradient-to-b from-[#281108] to-[#240F07] text-[#FFFBF0]"
            >
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#CCA888] font-medium">
                Handloom Heritage Atelier
              </span>
              <h2 className="mt-1.5 font-serif text-3xl font-medium leading-tight text-[#FFFBF0]">
                From Loom to Legacy
              </h2>
              <p className="mt-2 text-xs text-[#FAEAD9]/90 leading-relaxed">
                Handwoven sarees that carry the soul of India&apos;s timeless
                textile heritage.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/collections?category=banarasi-sarees"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-[#FAEAD9] active:bg-[#FFFBF0] text-[#240F07] text-xs font-semibold tracking-wide"
                >
                  <span>Explore the Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setCraftOpen(true)}
                  className="inline-flex items-center gap-2 px-3 py-2.5 min-h-[44px] text-xs font-medium text-[#FFFBF0]"
                >
                  <span className="w-8 h-8 rounded-full border border-[#CCA888]/80 flex items-center justify-center">
                    <Play className="w-3 h-3 fill-current ml-0.5 text-[#FAEAD9]" />
                  </span>
                  <span>Watch the Craft</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Craft Story Modal triggered by "Watch the Craft" */}
      <AnimatePresence>
        {craftOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Varanasi Handloom Craftsmanship"
            onClick={() => setCraftOpen(false)}
            className="fixed inset-0 z-50 bg-[#240F07]/80 flex items-center justify-center p-4"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.98 }
              }
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-sm bg-[#FBF4E8] border border-[#CCA888] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setCraftOpen(false)}
                aria-label="Close craft story"
                className="absolute right-3.5 top-3.5 z-20 w-9 h-9 rounded-full bg-[#240F07]/75 hover:bg-[#500E14] text-[#FFFBF0] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-56 sm:h-72 w-full">
                <Image
                  src={EDITORIAL_BANNERS.atelierBanner.localSrc!}
                  alt={EDITORIAL_BANNERS.atelierBanner.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#240F07]/80 via-[#240F07]/20 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-[#FFFBF0]">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#CCA888]">
                    Varanasi Pit-Loom Heritage
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5">
                    320 Hours of Unhurried Handcraft
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                  <div className="p-3.5 rounded-sm bg-[#FAEAD9]/70 border border-[#CCA888]/40">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#500E14] font-semibold">
                      01 · Warp Dyeing
                    </p>
                    <p className="mt-1 text-xs text-[#240F07]/85 leading-relaxed">
                      Twisted mulberry silk skeins are hand-dyed in rich jewel
                      baths along the banks of Varanasi.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-sm bg-[#FAEAD9]/70 border border-[#CCA888]/40">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#500E14] font-semibold">
                      02 · Kadhua Weave
                    </p>
                    <p className="mt-1 text-xs text-[#240F07]/85 leading-relaxed">
                      Each floral buti is interlocked by hand with individual
                      gold zari bobbins—leaving no loose floats behind.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-sm bg-[#FAEAD9]/70 border border-[#CCA888]/40">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#500E14] font-semibold">
                      03 · Heirloom Finish
                    </p>
                    <p className="mt-1 text-xs text-[#240F07]/85 leading-relaxed">
                      Finished with hand-knotted tassels and Silk Mark
                      certification before entering our atelier.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/about"
                    onClick={() => setCraftOpen(false)}
                    className="text-xs font-semibold text-[#500E14] hover:underline"
                  >
                    Read Full Atelier Story →
                  </Link>
                  <Link
                    href="/collections?category=banarasi-sarees"
                    onClick={() => setCraftOpen(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-xs font-semibold tracking-wide transition-colors"
                  >
                    <span>Explore Banarasi Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
