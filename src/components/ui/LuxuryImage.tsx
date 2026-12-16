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
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  compactPlaceholder = false,
  fill = false,
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedUrl =
    asset.localSrc ||
    resolveCloudinaryImageUrl(asset, {
      width: asset.width,
      quality: "auto",
      format: "auto",
    });

  const tone = TONE_STYLES[asset.placeholderTone ?? "ivory"];

  if (resolvedUrl && !hasError) {
    if (fill) {
      return (
        <div className={cn("relative overflow-hidden", className)}>
          <Image
            src={resolvedUrl}
            alt={asset.alt}
            fill
            sizes={sizes}
            priority={priority}
            onError={() => setHasError(true)}
            className={cn("object-cover", imgClassName)}
          />
        </div>
      );
    }

    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={resolvedUrl}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes={sizes}
          priority={priority}
          onError={() => setHasError(true)}
          className={cn("w-full h-full object-cover", imgClassName)}
        />
      </div>
    );
  }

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
      {/* Subtle woven zari frame */}
      <div
        className={cn(
          "absolute inset-2 border pointer-events-none",
          tone.border
        )}
      />
      <div className="relative z-10 flex flex-col items-center justify-center px-3 py-2">
        <BrandLotusIcon
          className={cn(
            compactPlaceholder ? "w-6 h-6 mb-1 opacity-85" : "w-10 h-10 mb-2 opacity-90"
          )}
        />
        <span
          className={cn(
            "font-serif font-medium leading-tight tracking-wide",
            compactPlaceholder ? "text-xs" : "text-sm sm:text-base",
            tone.text
          )}
        >
          {asset.placeholderTitle || asset.alt}
        </span>
        {!compactPlaceholder && asset.placeholderSubtitle && (
          <span
            className={cn(
              "mt-1 text-[10px] sm:text-[11px] tracking-wider uppercase opacity-80 max-w-[90%] truncate",
              tone.accent
            )}
          >
            {asset.placeholderSubtitle}
          </span>
        )}
      </div>
    </div>
  );
}
