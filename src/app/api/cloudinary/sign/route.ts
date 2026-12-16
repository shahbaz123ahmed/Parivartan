import { NextResponse } from "next/server";
import { createSignedUploadParams } from "@/lib/cloudinary-server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const folder = typeof body.folder === "string" ? body.folder : "parivartan/products";
  const result = createSignedUploadParams(folder);

  if (!result.configured) {
    return NextResponse.json(result, { status: 503 });
  }

  return NextResponse.json(result);
}
