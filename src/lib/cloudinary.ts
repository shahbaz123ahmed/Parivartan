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

function normalizeCloudinarySecureUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("http://res.cloudinary.com/")) {
    return trimmed.replace("http://", "https://");
  }
  if (trimmed.startsWith("https://res.cloudinary.com/")) {
    return trimmed;
  }
  return null;
}

function extractPublicIdIfUrl(publicId: string): string {
  const normalized = normalizeCloudinarySecureUrl(publicId);
  if (!normalized) return publicId.replace(/^\/+/, "");
  const uploadIdx = normalized.indexOf("/image/upload/");
  if (uploadIdx === -1) return publicId.replace(/^\/+/, "");
  const afterUpload = normalized.slice(uploadIdx + "/image/upload/".length);
  // Strip optional version prefix like v1712345678/
  return afterUpload.replace(/^v\d+\//, "").replace(/^\/+/, "");
}

/**
 * Resolves a Cloudinary URL for a centralised media asset.
 * Handles direct URLs, http->https normalization, and cloudName + publicId transforms.
 */
export function resolveCloudinaryImageUrl(
  asset: Pick<CloudinaryMediaAsset, "publicId" | "url">,
  options: CloudinaryTransformOptions = {}
): string | null {
  if (asset.url) {
    const secureDirect = normalizeCloudinarySecureUrl(asset.url);
    if (secureDirect) {
      return secureDirect;
    }
  }

  if (asset.publicId) {
    const secureFromPublicId = normalizeCloudinarySecureUrl(asset.publicId);
    if (secureFromPublicId) {
      return secureFromPublicId;
    }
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

  const cleanPublicId = extractPublicIdIfUrl(asset.publicId);
  return `https://res.cloudinary.com/${encodeURIComponent(cloudName)}/image/upload/${transforms.join(",")}/${cleanPublicId}`;
}
