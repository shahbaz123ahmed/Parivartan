import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email address." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const supabase = await createSupabaseServerClient();

    if (supabase) {
      const { error } = await supabase
        .from("newsletter_subscribers")
        .upsert({ email }, { onConflict: "email" });

      if (error) {
        return NextResponse.json(
          { error: "Unable to save subscription right now." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message:
        "Thank you for joining the Pariivartan Family. You will receive early access to upcoming weaves.",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
