export type PlaceholderTone =
  | "burgundy"
  | "gold"
  | "emerald"
  | "rose"
  | "navy"
  | "ivory"
  | "bronze";

export interface CloudinaryMediaAsset {
  /** Local file path inside /public (used for homepage, hero, category, editorial & brand images) */
  localSrc?: string;
  /** Cloudinary public ID, e.g. "parivartan/products/royal-banarasi-1" (used for product images) */
  publicId?: string;
  /** Optional explicit secure URL override from Cloudinary */
  url?: string;
  alt: string;
  width: number;
  height: number;
  /** Visual placeholder details shown until local files or Cloudinary assets are added */
  placeholderTitle?: string;
  placeholderSubtitle?: string;
  placeholderTone?: PlaceholderTone;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: CloudinaryMediaAsset;
  displayOrder: number;
}

export interface Occasion {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: CloudinaryMediaAsset;
}

export interface ProductVariant {
  id: string;
  sku: string;
  colorName: string;
  colorHex: string;
  price: number;
  originalPrice: number;
  stock: number;
  image?: CloudinaryMediaAsset;
}

export type ProductBadge = "Best Seller" | "New" | "Trending" | "Bridal";

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  categorySlug: string;
  categoryName: string;
  fabric: string;
  weave?: string;
  work?: string;
  occasions: string[];
  price: number;
  originalPrice: number;
  discountPercent: number;
  badge?: ProductBadge;
  sareeLength: string;
  blouseDetails: string;
  colorName: string;
  colorHex: string;
  careInstructions: string;
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  images: CloudinaryMediaAsset[];
  variants?: ProductVariant[];
  createdAt: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  customerName: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  slug: string;
  name: string;
  fabric: string;
  colorName: string;
  colorHex: string;
  price: number;
  originalPrice: number;
  quantity: number;
  image: CloudinaryMediaAsset;
}

export interface CustomerAddress {
  id: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Omit<CustomerAddress, "id" | "isDefault">;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: "razorpay" | "cod";
  paymentStatus: "pending" | "awaiting_verification" | "paid" | "failed";
  orderStatus: "pending_payment" | "confirmed" | "weaving_qc" | "shipped" | "delivered";
  razorpayOrderId?: string;
  note?: string;
}

export interface ProductFilterParams {
  category?: string;
  fabric?: string;
  weave?: string;
  work?: string;
  occasion?: string;
  color?: string;
  availability?: "all" | "in-stock" | "low-stock";
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: "popularity" | "newest" | "price-asc" | "price-desc" | "discount-desc";
  page?: number;
  pageSize?: number;
}
