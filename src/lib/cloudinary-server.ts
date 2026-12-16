import "server-only";
import { v2 as cloudinary } from "cloudinary";

/**
 * Server-only Cloudinary configuration.
 * Never import this file into Client Components ("use client").
 */
export function getCloudinaryServerClient() {
  const cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
  const api_key = process.env.CLOUDINARY_API_KEY;
  const api_secret = process.env.CLOUDINARY_API_SECRET;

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
  if (!client) {
    return {
      configured: false as const,
      error: "Cloudinary server credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are not configured.",
    };
  }

  const timestamp = Math.round(Date.now() / 1000);
  const signature = client.utils.api_sign_request(
    { timestamp, folder },
    process.env.CLOUDINARY_API_SECRET!
  );

  return {
    configured: true as const,
    timestamp,
    signature,
    folder,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
    apiKey: process.env.CLOUDINARY_API_KEY!,
  };
}
