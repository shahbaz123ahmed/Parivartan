import type { Metadata } from "next";
import { PolicyShell } from "@/components/layout/PolicyShell";

export const metadata: Metadata = {
  title: "Terms and Conditions",
};

export default function TermsPage() {
  return (
    <PolicyShell
      eyebrow="Legal & Trust"
      title="Terms & Conditions"
      updatedAt="December 2026"
    >
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          1. Handloom Craftsmanship &amp; Subtle Variations
        </h2>
        <p>
          Every pure silk and handloom saree at Pariivartan is woven by skilled artisans. Gentle irregularities in slubs, zari tension, or dye tones are natural hallmarks of authentic handweaving rather than defects.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          2. Pricing &amp; Order Confirmation
        </h2>
        <p>
          All prices are listed in Indian Rupees (INR) inclusive of applicable taxes. Orders placed with Razorpay are confirmed only after server-side signature verification.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          3. Intellectual Property
        </h2>
        <p>
          All photography, editorial copy, motifs, and brand marks on Pariivartan Sarees belong exclusively to Pariivartan and may not be reproduced without prior written consent.
        </p>
      </section>
    </PolicyShell>
  );
}
