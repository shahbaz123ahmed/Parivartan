import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { destroyCloudinaryAsset } from "@/lib/cloudinary-server";

const deleteSchema = z.object({
  publicId: z.string().min(1),
});

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "publicId is required." }, { status: 400 });
  }

  try {
    const res = await destroyCloudinaryAsset(parsed.data.publicId);
    if (!res.configured) {
      return NextResponse.json(res, { status: 503 });
    }
    return NextResponse.json({ success: true, result: res.result });
  } catch {
    return NextResponse.json(
      { error: "Failed to remove asset from Cloudinary." },
      { status: 500 }
    );
  }
}
