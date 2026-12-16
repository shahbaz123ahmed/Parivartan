import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryCarousel } from "@/components/home/CategoryCarousel";
import { BrandBenefits } from "@/components/home/BrandBenefits";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { EditorialBanner } from "@/components/home/EditorialBanner";
import { NewArrivalsSection } from "@/components/home/NewArrivalsSection";
import { OccasionSection } from "@/components/home/OccasionSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import {
  getBestSellers,
  getCategories,
  getNewArrivals,
  getOccasions,
} from "@/lib/catalog";

export default async function HomePage() {
  const [categories, bestSellers, newArrivals] = await Promise.all([
    getCategories(),
    getBestSellers(4),
    getNewArrivals(4),
  ]);
  const occasions = getOccasions();

  return (
    <>
      <HeroBanner />
      <CategoryCarousel categories={categories} />
      <BrandBenefits />
      <BestSellersSection products={bestSellers} />
      <EditorialBanner />
      <NewArrivalsSection products={newArrivals} />
      <OccasionSection occasions={occasions} />
      <TestimonialsSection />
      <InstagramGallery />
    </>
  );
}
