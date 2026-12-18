"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BrandLotusIcon } from "@/components/ui/BrandEmblem";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const registerSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterValues) => {
    setAuthError(null);
    setAuthMessage(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setAuthError(
        "Supabase authentication is not configured yet (missing NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY)."
      );
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.fullName },
      },
    });

    if (error) {
      setAuthError(error.message);
      return;
    }

    if (data.session) {
      router.push("/account");
      router.refresh();
    } else {
      setAuthMessage(
        "Account created! Please check your email inbox to confirm your registration."
      );
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-[#FFFBF0] border border-[#CCA888]/60 rounded-sm p-7 sm:p-8">
        <div className="text-center mb-6">
          <BrandLotusIcon className="w-14 h-14 mx-auto mb-2" />
          <h1 className="font-serif text-3xl font-semibold text-[#240F07]">
            Create Patron Account
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#240F07]/70">
            Join the Pariivartan Family for effortless trousseau curation
          </p>
        </div>

        {authError && (
          <div className="mb-4 p-3 bg-[#500E14]/10 border border-[#500E14]/40 text-xs text-[#500E14] rounded-sm">
            {authError}
          </div>
        )}
        {authMessage && (
          <div className="mb-4 p-3 bg-[#3C6A36]/10 border border-[#3C6A36]/40 text-xs text-[#3C6A36] rounded-sm">
            {authMessage}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
              Full Name
            </label>
            <input
              type="text"
              {...register("fullName")}
              className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-[#500E14]">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
              Email Address
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[#500E14]">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
              Password
            </label>
            <input
              type="password"
              {...register("password")}
              className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-[#500E14]">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-sm font-medium rounded-sm transition-colors disabled:opacity-60"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-[#240F07]/75">
          Already have an account?{" "}
          <Link href="/login" className="text-[#500E14] font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
