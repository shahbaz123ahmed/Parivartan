import "server-only";
import { v2 as cloudinary } from "cloudinary";

/**
 * Server-only Cloudinary configuration.
 * Never import this file into Client Components ("use client").
 */
function resolveServerCloudName(): string | undefined {
  return (
    process.env.CLOUDINARY_CLOUD_NAME?.trim() ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim()
  );
}

export function getCloudinaryServerClient() {
  const cloud_name = resolveServerCloudName();
  const api_key = process.env.CLOUDINARY_API_KEY?.trim();
  const api_secret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (!cloud_name || !api_key || !api_secret) {
    return null;
  }

  cloudinary.config({
    cloud_name,
    api_key,
    api_secret,
    secure: true,
  });

  return cloudinary;
}

export function createSignedUploadParams(folder = "parivartan/products") {
  const client = getCloudinaryServerClient();
  const cloudName = resolveServerCloudName();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (!client || !cloudName || !apiKey || !apiSecret) {
    return {
      configured: false as const,
      error:
        "Cloudinary server credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are not configured.",
    };
  }

  const timestamp = Math.round(Date.now() / 1000);
  const signature = client.utils.api_sign_request(
    { timestamp, folder },
    apiSecret
  );

  return {
    configured: true as const,
    timestamp,
    signature,
    folder,
    cloudName,
    apiKey,
  };
}

export async function destroyCloudinaryAsset(publicId: string) {
  const client = getCloudinaryServerClient();
  if (!client) {
    return {
      configured: false as const,
      error: "Cloudinary server credentials are not configured.",
    };
  }

  const res = await client.uploader.destroy(publicId);
  return { configured: true as const, result: res };
}
