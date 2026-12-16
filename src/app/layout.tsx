import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { NewsletterAndFooter } from "@/components/layout/NewsletterAndFooter";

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
    default: "Parivartan | Luxury Handloom & Bridal Sarees",
    template: "%s | Parivartan Sarees",
  },
  description:
    "Discover Parivartan's heirloom Banarasi Katan, Pure Kanjivaram, Paithani, Designer Organza, and Daily Wear sarees crafted by India's master weavers.",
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
    <html lang="en" className={`${cormorant.variable} ${lato.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FBF4E8] text-[#240F07] antialiased">
        <StoreProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <NewsletterAndFooter />
          <MobileBottomNav />
          <CartDrawer />
          <SearchOverlay />
          <QuickViewModal />
        </StoreProvider>
      </body>
    </html>
  );
}
