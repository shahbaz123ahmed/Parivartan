import type { Metadata } from "next";
import { PolicyShell } from "@/components/layout/PolicyShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyShell
      eyebrow="Legal & Trust"
      title="Privacy Policy"
      updatedAt="December 2026"
    >
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          1. Information We Collect
        </h2>
        <p>
          When you browse Pariivartan Sarees, create an account, or place an order, we collect only the details needed to fulfill your purchase and personalise your experience: your name, email address, mobile number, delivery addresses, and order history.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          2. Payments &amp; Security
        </h2>
        <p>
          Online payments are processed through Razorpay over encrypted TLS connections with server-side cryptographic signature verification. Pariivartan never stores raw credit/debit card numbers or UPI PINs on our servers.
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#240F07] mb-2">
          3. Data Protection &amp; Contact
        </h2>
        <p>
          We never sell or rent your personal information. To request access, correction, or deletion of your account data, write to{" "}
          <span className="text-[#500E14] font-medium">
            concierge@pariivartansarees.in
          </span>
          .
        </p>
      </section>
    </PolicyShell>
  );
}
