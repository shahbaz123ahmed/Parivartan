"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Please enter a brief subject"),
  message: z.string().min(10, "Please share a few details (min 10 characters)"),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="border-b border-[#CCA888]/45 pb-5 mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
          Dedicated Concierge
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
          Contact Our Atelier
        </h1>
        <p className="mt-2 text-sm text-[#240F07]/75 max-w-2xl">
          Whether you are curating a bridal trousseau, seeking weave advice, or checking an existing order, our textile stylists are delighted to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Atelier Info */}
        <div className="lg:col-span-5 bg-[#500E14] text-[#FFFBF0] rounded-sm p-7 sm:p-8 space-y-6 h-fit">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#FFFBF0]">
              Pariivartan Heritage Flagship
            </h2>
            <p className="mt-1 text-xs text-[#FAEAD9]/80">
              Private bridal styling appointments available upon request.
            </p>
          </div>

          <div className="space-y-4 text-sm text-[#FAEAD9]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#CCA888] shrink-0 mt-1" />
              <p>
                Ground Floor, Hajipur-Muzaffarpur Highway (NH 22), Near Sheet Basant Petrol Pump, Gorhia Chaman, Mile Stone: 23/7, Vaishali, Bihar - 844114
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#CCA888] shrink-0 mt-1" />
              <p>+91 88604 88004</p>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#CCA888] shrink-0 mt-1" />
              <p>concierge@pariivartansarees.in</p>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#CCA888] shrink-0 mt-1" />
              <p>Monday – Saturday: 10:00 AM to 7:00 PM IST</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-[#FFFBF0] border border-[#CCA888]/55 rounded-sm p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#3C6A36] mx-auto" />
              <h2 className="font-serif text-2xl font-semibold text-[#240F07]">
                Message Received
              </h2>
              <p className="text-sm text-[#240F07]/75 max-w-md mx-auto">
                Thank you for reaching out. A Pariivartan concierge specialist will respond within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 px-5 py-2 border border-[#500E14] text-[#500E14] text-xs font-medium rounded-sm"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    {...register("name")}
                    className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#500E14]">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                    Email Address *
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    {...register("phone")}
                    className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    placeholder="Bridal Trousseau / Order Help"
                    {...register("subject")}
                    className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-[#500E14]">{errors.subject.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  {...register("message")}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-[#500E14]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#500E14]">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-7 py-2.5 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-sm font-medium rounded-sm transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
