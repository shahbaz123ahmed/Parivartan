import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  getAdminSession,
  signAdminToken,
} from "@/lib/admin-auth";
import { getIntegrationDiagnostics } from "@/lib/supabase/admin";

const passcodeSchema = z.object({
  accessKey: z.string().min(1, "Access passcode is required"),
});

export async function GET() {
  const session = await getAdminSession();
  const diagnostics = getIntegrationDiagnostics();
  return NextResponse.json({ session, diagnostics });
}

export async function POST(req: Request) {
  const expectedSecret = process.env.ADMIN_ACCESS_KEY?.trim();
  if (!expectedSecret) {
    return NextResponse.json(
      {
        error:
          "ADMIN_ACCESS_KEY is not configured in environment variables. Sign in with a Supabase admin email or configure ADMIN_ACCESS_KEY in .env.local.",
      },
      { status: 503 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = passcodeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please enter the admin passcode." }, { status: 400 });
  }

  if (parsed.data.accessKey.trim() !== expectedSecret) {
    return NextResponse.json({ error: "Invalid admin passcode." }, { status: 401 });
  }

  const token = signAdminToken(expectedSecret);
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
