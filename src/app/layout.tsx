import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { StorefrontChrome } from "@/components/layout/StorefrontChrome";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pariivartan | Luxury Handloom & Bridal Sarees",
    template: "%s | Pariivartan Sarees",
  },
  description:
    "Discover Pariivartan's heirloom Banarasi Katan, Pure Kanjivaram, Paithani, Designer Organza, and Daily Wear sarees crafted by India's master weavers.",
  keywords: [
    "luxury indian sarees",
    "banarasi silk saree",
    "pure kanjivaram saree",
    "bridal sarees india",
    "handloom sarees online",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${lato.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#FBF4E8] text-[#240F07] antialiased"
      >
        <StoreProvider>
          <StorefrontChrome>{children}</StorefrontChrome>
        </StoreProvider>
      </body>
    </html>
  );
}
