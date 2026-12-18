import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import {
  getProductBySlug,
  getProducts,
  getRelatedProducts,
  getReviewsForProduct,
} from "@/lib/catalog";
import { resolveCloudinaryImageUrl } from "@/lib/cloudinary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Saree Not Found" };
  }
  return {
    title: product.name,
    description: `${product.subtitle}. ${product.description}`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const [{ products: allProducts }, relatedProducts] = await Promise.all([
    getProducts({ pageSize: 100 }),
    getRelatedProducts(product, 4),
  ]);
  const reviews = getReviewsForProduct(product.id);

  const primaryImageUrl = resolveCloudinaryImageUrl(product.images[0]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: primaryImageUrl ? [primaryImageUrl] : undefined,
    brand: {
      "@type": "Brand",
      name: "Pariivartan",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
        allProducts={allProducts}
        reviews={reviews}
      />
    </>
  );
}
