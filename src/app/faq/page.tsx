"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/catalog";
import { cn } from "@/lib/utils";

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="border-b border-[#CCA888]/45 pb-5 mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
          Help &amp; Guidance
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#240F07]">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
              >
                <span className="font-serif text-lg sm:text-xl font-semibold text-[#240F07]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-[#500E14] shrink-0 transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-[#240F07]/80 leading-relaxed border-t border-[#F2E0CC] pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 p-6 bg-[#FAEAD9] border border-[#CCA888]/50 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#240F07]">
            Still have a question about a weave or order?
          </h2>
          <p className="text-xs sm:text-sm text-[#240F07]/75">
            Our dedicated saree specialists are available Monday through Saturday.
          </p>
        </div>
        <Link
          href="/contact"
          className="px-6 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm shrink-0"
        >
          Contact Concierge
        </Link>
      </div>
    </div>
  );
}
