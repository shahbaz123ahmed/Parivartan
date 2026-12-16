import type { Metadata } from "next";
import { PolicyShell } from "@/components/layout/PolicyShell";

export const metadata: Metadata = {
  title: "Shipping Policy",
};

export default function ShippingPolicyPage() {
  return (
    <PolicyShell
      eyebrow="Delivery & Logistics"
      title="Shipping Policy"
      updatedAt="December 2026"
    >
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          1. Complimentary Shipping Above ₹999
        </h2>
        <p>
          We provide free insured pan-India shipping on all orders above ₹999. For orders below ₹999, a nominal flat shipping fee of ₹99 applies.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          2. Dispatch &amp; Transit Timelines
        </h2>
        <p>
          Ready-to-ship sarees undergo a 14-point quality check and muslin wrapping before dispatch within 24–48 business hours. Metro cities typically receive deliveries in 2–4 business days; other Indian PIN codes arrive within 4–6 business days.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          3. Order Tracking
        </h2>
        <p>
          Once dispatched, you can check your live shipment status anytime from the Track Order page using your order number and checkout email.
        </p>
      </section>
    </PolicyShell>
  );
}
