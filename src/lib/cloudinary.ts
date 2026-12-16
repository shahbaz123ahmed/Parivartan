import type { CloudinaryMediaAsset } from "@/types";

/**
 * Client-safe Cloudinary configuration.
 * Only NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is exposed to the browser.
 * API keys and secrets remain strictly server-side in src/lib/cloudinary-server.ts.
 */
export function getCloudinaryCloudName(): string | null {
  const name =
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() ||
    (typeof window === "undefined" ? process.env.CLOUDINARY_CLOUD_NAME?.trim() : undefined);
  return name && name.length > 0 ? name : null;
}

export interface CloudinaryTransformOptions {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "limit" | "scale";
  gravity?: "auto" | "face" | "center";
  quality?: "auto" | number;
  format?: "auto" | "webp" | "avif";
}

/**
 * Resolves a Cloudinary URL for a centralised media asset.
 * Returns null when Cloudinary is not yet configured and no direct url is present,
 * allowing LuxuryImage to render a crisp aspect-matched luxury placeholder.
 */
export function resolveCloudinaryImageUrl(
  asset: Pick<CloudinaryMediaAsset, "publicId" | "url">,
  options: CloudinaryTransformOptions = {}
): string | null {
  if (asset.url && asset.url.startsWith("https://res.cloudinary.com/")) {
    return asset.url;
  }

  const cloudName = getCloudinaryCloudName();
  if (!cloudName || !asset.publicId) {
    return null;
  }

  const transforms: string[] = [
    `f_${options.format ?? "auto"}`,
    `q_${options.quality ?? "auto"}`,
  ];

  if (options.width) transforms.push(`w_${options.width}`);
  if (options.height) transforms.push(`h_${options.height}`);
  if (options.crop) transforms.push(`c_${options.crop}`);
  if (options.gravity) transforms.push(`g_${options.gravity}`);

  const cleanPublicId = asset.publicId.replace(/^\/+/, "");
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms.join(",")}/${cleanPublicId}`;
}
