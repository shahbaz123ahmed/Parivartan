"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BrandLotusIcon, FloralCornerMotif } from "@/components/ui/BrandEmblem";

export function NewsletterAndFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Please enter a valid email address.");
        return;
      }
      setStatus("success");
      setMessage(
        data.message || "Welcome to the Pariivartan Family. Watch your inbox for curated weaves."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Unable to subscribe right now. Please try again.");
    }
  };

  return (
    <footer className="mt-14 pb-16 md:pb-0">
      {/* Newsletter Subscription Banner matching reference screenshot */}
      <section className="relative overflow-hidden bg-[#500E14] text-[#FFFBF0] border-t border-[#CCA888]/30">
        <FloralCornerMotif className="hidden md:block absolute -left-4 -bottom-4 w-36 h-36 opacity-70 pointer-events-none" />
        <FloralCornerMotif className="hidden md:block absolute -right-4 -top-4 w-36 h-36 rotate-180 opacity-70 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center lg:text-left">
            <BrandLotusIcon badge className="hidden sm:inline-flex w-12 h-12 shrink-0" />
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FFFBF0] tracking-wide">
                Join Our Exclusive Family
              </h2>
              <p className="mt-1 text-sm text-[#FAEAD9]/90">
                Get early access to new collections, special offers &amp; more!
              </p>
            </div>
          </div>

          <div className="w-full max-w-lg">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="flex-1 bg-[#FFFBF0] text-[#240F07] placeholder:text-[#240F07]/50 px-4 py-2.5 text-sm rounded-sm border border-[#CCA888]/50 focus:outline-none focus:border-[#CCA888]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-2.5 bg-[#CCA888] hover:bg-[#b9926f] text-[#240F07] font-semibold text-sm tracking-wide rounded-sm transition-colors disabled:opacity-70 shrink-0"
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
            {message && (
              <p
                className={`mt-2 text-xs flex items-center gap-1.5 ${
                  status === "success" ? "text-[#FAEAD9]" : "text-[#F2E0CC]"
                }`}
              >
                {status === "success" && <CheckCircle2 className="w-3.5 h-3.5 text-[#CCA888]" />}
                {message}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Luxury Footer */}
      <div className="bg-[#3B090E] text-[#FAEAD9] border-t border-[#CCA888]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <BrandLotusIcon badge className="w-11 h-11" />
              <div>
                <p className="font-serif text-2xl font-semibold text-[#FFFBF0]">
                  Pariivartan
                </p>
                <p className="text-[10px] tracking-[0.16em] uppercase text-[#CCA888]">
                  Elegance in Every Drape
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-[#FAEAD9]/80 leading-relaxed">
              Curating authentic Indian handloom sarees from master weaving clusters in Varanasi, Kanchipuram, Yeola, and Chanderi for timeless bridal and festive wardrobes.
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#FAEAD9]/80">
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-[#CCA888] shrink-0 mt-0.5" />
                <span>
                  Ground Floor, Hajipur-Muzaffarpur Highway (NH 22), Near Sheet Basant Petrol Pump, Gorhia Chaman, Mile Stone: 23/7, Vaishali, Bihar - 844114
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#CCA888] shrink-0" />
                <span>+91 88604 88004 (Mon–Sat, 10 AM – 7 PM)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#CCA888] shrink-0" />
                <span>concierge@pariivartansarees.in</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#FFFBF0] tracking-wide mb-3.5">
              Collections
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#FAEAD9]/80">
              <li>
                <Link href="/collections?category=bridal-sarees" className="hover:text-[#CCA888] transition-colors">
                  Bridal Sarees
                </Link>
              </li>
              <li>
                <Link href="/collections?category=silk-sarees" className="hover:text-[#CCA888] transition-colors">
                  Pure Kanjivaram Silk
                </Link>
              </li>
              <li>
                <Link href="/collections?category=banarasi-sarees" className="hover:text-[#CCA888] transition-colors">
                  Banarasi Katan Weaves
                </Link>
              </li>
              <li>
                <Link href="/collections?category=designer-sarees" className="hover:text-[#CCA888] transition-colors">
                  Designer Embroidery
                </Link>
              </li>
              <li>
                <Link href="/collections?category=party-wear-sarees" className="hover:text-[#CCA888] transition-colors">
                  Party Wear Drapes
                </Link>
              </li>
              <li>
                <Link href="/collections?category=daily-wear-sarees" className="hover:text-[#CCA888] transition-colors">
                  Daily Wear Handlooms
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#FFFBF0] tracking-wide mb-3.5">
              Customer Care
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#FAEAD9]/80">
              <li>
                <Link href="/about" className="hover:text-[#CCA888] transition-colors">
                  Our Heritage Story
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#CCA888] transition-colors">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#CCA888] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/account/orders" className="hover:text-[#CCA888] transition-colors">
                  My Orders
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#CCA888] transition-colors">
                  FAQs &amp; Silk Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Social */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#FFFBF0] tracking-wide mb-3.5">
              Policies &amp; Connect
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#FAEAD9]/80">
              <li>
                <Link href="/shipping-policy" className="hover:text-[#CCA888] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="hover:text-[#CCA888] transition-colors">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#CCA888] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#CCA888] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <p className="text-[11px] uppercase tracking-wider text-[#CCA888] mb-2">
                Follow Our Atelier
              </p>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#FAEAD9] hover:text-[#CCA888] border border-[#CCA888]/35 px-3 py-1.5 rounded-sm transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#CCA888]" />
                @pariivartansarees
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar with payment badges */}
        <div className="border-t border-[#CCA888]/20 bg-[#2E060A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#FAEAD9]/70">
            <p>© {new Date().getFullYear()} Pariivartan Sarees. Crafted with Indian Handloom Pride.</p>
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-[#CCA888] mr-1">Trusted Payments:</span>
              {["UPI", "Visa", "Mastercard", "RuPay", "Razorpay"].map((method) => (
                <span
                  key={method}
                  className="px-2 py-0.5 border border-[#CCA888]/30 bg-[#3B090E] text-[#FAEAD9] rounded-sm text-[10px] tracking-wider"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
