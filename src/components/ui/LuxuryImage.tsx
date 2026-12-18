"use client";

import React, { useState } from "react";
import Image from "next/image";
import { resolveCloudinaryImageUrl } from "@/lib/cloudinary";
import { BrandLotusIcon } from "@/components/ui/BrandEmblem";
import { cn } from "@/lib/utils";
import type { CloudinaryMediaAsset, PlaceholderTone } from "@/types";

const TONE_STYLES: Record<
  PlaceholderTone,
  { bg: string; border: string; accent: string; text: string }
> = {
  burgundy: {
    bg: "from-[#5E1119] via-[#500E14] to-[#34070B]",
    border: "border-[#CCA888]/30",
    accent: "text-[#CCA888]",
    text: "text-[#FFFBF0]",
  },
  gold: {
    bg: "from-[#E8D2B5] via-[#CCA888] to-[#A57554]",
    border: "border-[#500E14]/20",
    accent: "text-[#500E14]",
    text: "text-[#240F07]",
  },
  emerald: {
    bg: "from-[#215948] via-[#174034] to-[#0E2A22]",
    border: "border-[#CCA888]/35",
    accent: "text-[#CCA888]",
    text: "text-[#FFFBF0]",
  },
  rose: {
    bg: "from-[#C87D8B] via-[#A95D6D] to-[#7D3A49]",
    border: "border-[#FFFBF0]/30",
    accent: "text-[#FFFBF0]",
    text: "text-[#FFFBF0]",
  },
  navy: {
    bg: "from-[#202C48] via-[#161F36] to-[#0D1322]",
    border: "border-[#CCA888]/30",
    accent: "text-[#CCA888]",
    text: "text-[#FFFBF0]",
  },
  ivory: {
    bg: "from-[#FFFBF0] via-[#F2E0CC] to-[#E5CCB1]",
    border: "border-[#CCA888]/50",
    accent: "text-[#A57554]",
    text: "text-[#240F07]",
  },
  bronze: {
    bg: "from-[#B48361] via-[#996847] to-[#6E452B]",
    border: "border-[#FFFBF0]/25",
    accent: "text-[#FAEAD9]",
    text: "text-[#FFFBF0]",
  },
};

interface LuxuryImageProps {
  asset: CloudinaryMediaAsset;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  compactPlaceholder?: boolean;
  fill?: boolean;
}

export function LuxuryImage({
  asset,
  className,
  imgClassName,
  sizes = "(max-width: 768px) 50vw, 33vw",
  priority = false,
  compactPlaceholder = false,
  fill = false,
}: LuxuryImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const cloudinaryUrl = resolveCloudinaryImageUrl(asset, {
    width: asset.width,
    quality: "auto",
    format: "auto",
  });

  // Prefer Cloudinary URL when configured & healthy; fall back to localSrc if present
  const resolvedUrl =
    cloudinaryUrl && failedSrc !== cloudinaryUrl
      ? cloudinaryUrl
      : asset.localSrc || null;

  const hasError = Boolean(resolvedUrl && failedSrc === resolvedUrl);
  const isLoaded = Boolean(resolvedUrl && loadedSrc === resolvedUrl);
  const tone = TONE_STYLES[asset.placeholderTone ?? "ivory"];

  if (resolvedUrl && !hasError) {
    return (
      <div className={cn("relative overflow-hidden bg-[#F2E0CC]", className)}>
        {!isLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#F2E0CC] via-[#FAEAD9] to-[#F2E0CC] animate-pulse"
          />
        )}
        {fill ? (
          <Image
            src={resolvedUrl}
            alt={asset.alt}
            fill
            sizes={sizes}
            priority={priority}
            onLoad={() => setLoadedSrc(resolvedUrl)}
            onError={() => setFailedSrc(resolvedUrl)}
            className={cn(
              "object-cover transition-opacity duration-300",
              isLoaded ? "opacity-100" : "opacity-0",
              imgClassName
            )}
          />
        ) : (
          <Image
            src={resolvedUrl}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            sizes={sizes}
            priority={priority}
            onLoad={() => setLoadedSrc(resolvedUrl)}
            onError={() => setFailedSrc(resolvedUrl)}
            className={cn(
              "w-full h-full object-cover transition-opacity duration-300",
              isLoaded ? "opacity-100" : "opacity-0",
              imgClassName
            )}
          />
        )}
      </div>
    );
  }

  // Clean editorial fallback — never renders raw Cloudinary URLs or public IDs over cards
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br flex flex-col items-center justify-center text-center select-none",
        tone.bg,
        className
      )}
      role="img"
      aria-label={asset.alt}
    >
      <div
        className={cn(
          "absolute inset-2 border pointer-events-none",
          tone.border
        )}
      />
      <div className="relative z-10 flex flex-col items-center justify-center px-3 py-2">
        <BrandLotusIcon
          badge
          className={cn(
            compactPlaceholder ? "w-8 h-8 mb-1 opacity-95" : "w-11 h-11 mb-2 opacity-95"
          )}
        />
        <span
          className={cn(
            "font-serif font-medium leading-tight tracking-wide line-clamp-2",
            compactPlaceholder ? "text-xs" : "text-sm sm:text-base",
            tone.text
          )}
        >
          {asset.placeholderTitle || "Pariivartan Handloom"}
        </span>
        {!compactPlaceholder && (
          <span
            className={cn(
              "mt-1 text-[10px] tracking-[0.16em] uppercase opacity-75",
              tone.accent
            )}
          >
            Pariivartan Atelier
          </span>
        )}
      </div>
    </div>
  );
}
