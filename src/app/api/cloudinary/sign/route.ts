import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { createSignedUploadParams } from "@/lib/cloudinary-server";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const folder = typeof body.folder === "string" ? body.folder : "parivartan/products";
  const result = createSignedUploadParams(folder);

  if (!result.configured) {
    return NextResponse.json(result, { status: 503 });
  }

  return NextResponse.json(result);
}
