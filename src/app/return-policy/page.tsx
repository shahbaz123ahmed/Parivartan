import type { Metadata } from "next";
import { PolicyShell } from "@/components/layout/PolicyShell";

export const metadata: Metadata = {
  title: "Return and Refund Policy",
};

export default function ReturnPolicyPage() {
  return (
    <PolicyShell
      eyebrow="Patron Assurance"
      title="Return & Refund Policy"
      updatedAt="December 2026"
    >
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          1. 7-Day Easy Return &amp; Exchange
        </h2>
        <p>
          If a saree does not resonate with you as expected, you may initiate a return or exchange within 7 calendar days of delivery, provided the saree is unworn, unwashed, and returned with original tags, fold, and muslin storage pouch intact.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          2. Refund Timeline
        </h2>
        <p>
          Once our atelier receives and inspects the returned saree, refunds for prepaid Razorpay orders are processed back to your original payment method within 5–7 business days. For COD orders, refunds are issued via NEFT/UPI bank transfer.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          3. Bespoke &amp; Tailored Requests
        </h2>
        <p>
          Sarees customized with fall/pico finishing or unstitched blouse tailoring are non-returnable unless received in a damaged or incorrect condition.
        </p>
      </section>
    </PolicyShell>
  );
}
