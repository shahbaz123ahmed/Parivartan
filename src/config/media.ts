import type { CloudinaryMediaAsset } from "@/types";

/**
 * CENTRALISED MEDIA MAPPING
 * --------------------------------------------------------------------------
 * 1. WEBSITE & HOMEPAGE IMAGES (Hero, Categories, Occasions, Editorial, Brand, Instagram)
 *    Served from the local `/public/images/...` folder.
 *    Simply place your image files into `public/images/` using the paths below.
 *
 * 2. PRODUCT IMAGES (`PRODUCT_MEDIA_MAP`)
 *    Served exclusively via Cloudinary (`publicId` / backend Supabase metadata).
 */

export interface HeroSlideMedia {
  id: string;
  eyebrow: string;
  headline: string;
  tagline: string;
  ctaLabel: string;
  ctaHref: string;
  desktopImage: CloudinaryMediaAsset;
  mobileImage: CloudinaryMediaAsset;
}

export const HERO_SLIDES: HeroSlideMedia[] = [
  {
    id: "timeless-elegance",
    eyebrow: "Timeless Elegance",
    headline: "The Banarasi Heritage Edit",
    tagline: "Discover the beauty of exquisite Banarasi silks, woven with timeless artistry and elegance.",
    ctaLabel: "Explore Collection",
    ctaHref: "/collections",
    desktopImage: {
      localSrc: "/images/hero/Regal Maroon Saree in a Palace Setting.png",
      alt: "Woman seated in a regal maroon and antique gold Banarasi silk saree inside a heritage palace archway with brass diyas",
      width: 1600,
      height: 680,
      placeholderTitle: "Hero Banner 01 — Regal Maroon Palace",
      placeholderSubtitle: "public/images/hero/Regal Maroon Saree in a Palace Setting.png",
      placeholderTone: "burgundy",
    },
    mobileImage: {
      localSrc: "/images/hero/Regal Maroon Saree in a Palace Setting.png",
      alt: "Woman seated in a regal maroon and antique gold Banarasi silk saree inside a heritage palace archway",
      width: 800,
      height: 640,
      placeholderTitle: "Hero Banner 01 — Mobile",
      placeholderSubtitle: "public/images/hero/Regal Maroon Saree in a Palace Setting.png",
      placeholderTone: "burgundy",
    },
  },
  {
    id: "ivory-palace-grace",
    eyebrow: "Ivory & Zari Grace",
    headline: "Heirloom Silk Brocades",
    tagline: "CHANDERI • TISSUE GOLD • FESTIVE SERENITY",
    ctaLabel: "Explore Silk Sarees",
    ctaHref: "/collections?category=silk-sarees",
    desktopImage: {
      localSrc: "/images/hero/Ivory Saree by the Palace Arches.png",
      alt: "Woman draped in a luminous ivory and champagne gold brocade silk saree beside carved sandstone palace arches",
      width: 1600,
      height: 680,
      placeholderTitle: "Hero Banner 02 — Ivory Palace Arches",
      placeholderSubtitle: "public/images/hero/Ivory Saree by the Palace Arches.png",
      placeholderTone: "ivory",
    },
    mobileImage: {
      localSrc: "/images/hero/Ivory Saree by the Palace Arches.png",
      alt: "Woman draped in an ivory and champagne gold brocade silk saree",
      width: 800,
      height: 640,
      placeholderTitle: "Hero Banner 02 — Mobile",
      placeholderSubtitle: "public/images/hero/Ivory Saree by the Palace Arches.png",
      placeholderTone: "ivory",
    },
  },
  {
    id: "bridal-trousseau",
    eyebrow: "Bridal Trousseau",
    headline: "The Royal Wedding Edit",
    tagline: "KATAN SILK • REAL ZARI • BRIDAL ELEGANCE",
    ctaLabel: "Shop Bridal Edit",
    ctaHref: "/collections?category=bridal-sarees",
    desktopImage: {
      localSrc: "/images/hero/Regal Maroon Saree Portrait (1).png",
      alt: "Bride in a rich sindoor maroon and gold floral Banarasi bridal saree with velvet drapery and rose petals",
      width: 1600,
      height: 680,
      placeholderTitle: "Hero Banner 03 — Royal Wedding Edit",
      placeholderSubtitle: "public/images/hero/Regal Maroon Saree Portrait (1).png",
      placeholderTone: "burgundy",
    },
    mobileImage: {
      localSrc: "/images/hero/Regal Maroon Saree Portrait (1).png",
      alt: "Bride in a rich maroon and gold floral Banarasi bridal saree",
      width: 800,
      height: 640,
      placeholderTitle: "Hero Banner 03 — Mobile",
      placeholderSubtitle: "public/images/hero/Regal Maroon Saree Portrait (1).png",
      placeholderTone: "burgundy",
    },
  },
  {
    id: "pastel-festive-ensemble",
    eyebrow: "Colour Collection",
    headline: "Every Shade of Celebration",
    tagline: "CRIMSON • MIDNIGHT NAVY • EMERALD • TISSUE GOLD",
    ctaLabel: "Discover Occasions",
    ctaHref: "/collections?occasion=festive",
    desktopImage: {
      localSrc: "/images/hero/Every Shade of Celebration.jpg",
      alt: "Woman seated in a crimson and gold Banarasi silk saree with three companions in midnight navy, forest emerald, and tissue gold brocade sarees",
      width: 1600,
      height: 680,
      placeholderTitle: "Hero Banner 04 — Every Shade of Celebration",
      placeholderSubtitle: "public/images/hero/Every Shade of Celebration.jpg",
      placeholderTone: "burgundy",
    },
    mobileImage: {
      localSrc: "/images/hero/Every Shade of Celebration.jpg",
      alt: "Ensemble of crimson, midnight navy, emerald, and gold Banarasi silk sarees",
      width: 800,
      height: 640,
      placeholderTitle: "Hero Banner 04 — Mobile",
      placeholderSubtitle: "public/images/hero/Every Shade of Celebration.jpg",
      placeholderTone: "burgundy",
    },
  },
  {
    id: "banarasi-handloom-legacy",
    eyebrow: "Varanasi Handloom",
    headline: "Handwoven Banarasi Legacy",
    tagline: "VARANASI HANDLOOM • INTRICATE ZARI • TIMELESS DRAPE",
    ctaLabel: "Explore Banarasi",
    ctaHref: "/collections?category=banarasi-sarees",
    desktopImage: {
      localSrc: "/images/hero/Handwoven Banarasi Legacy.jpg",
      alt: "Woman seated beside a wooden handloom in an heirloom peacock emerald and antique gold kadhua Banarasi silk saree",
      width: 1600,
      height: 680,
      placeholderTitle: "Hero Banner 05 — Banarasi Legacy",
      placeholderSubtitle: "public/images/hero/Handwoven Banarasi Legacy.jpg",
      placeholderTone: "emerald",
    },
    mobileImage: {
      localSrc: "/images/hero/Handwoven Banarasi Legacy.jpg",
      alt: "Woman beside a wooden handloom in a peacock emerald and gold Banarasi silk saree",
      width: 800,
      height: 640,
      placeholderTitle: "Hero Banner 05 — Mobile",
      placeholderSubtitle: "public/images/hero/Handwoven Banarasi Legacy.jpg",
      placeholderTone: "emerald",
    },
  },
];

export const CATEGORY_MEDIA: Record<string, CloudinaryMediaAsset> = {
  "bridal-sarees": {
    localSrc: "/images/categories/bridal.png",
    alt: "Bridal Sarees — For Your Special Day",
    width: 1027,
    height: 1531,
    placeholderTitle: "Bridal Sarees",
    placeholderSubtitle: "public/images/categories/bridal.png",
    placeholderTone: "burgundy",
  },
  "silk-sarees": {
    localSrc: "/images/categories/silk.png",
    alt: "Silk Sarees — Timeless Elegance",
    width: 1027,
    height: 1532,
    placeholderTitle: "Silk Sarees",
    placeholderSubtitle: "public/images/categories/silk.png",
    placeholderTone: "gold",
  },
  "banarasi-sarees": {
    localSrc: "/images/categories/banarsi.png",
    alt: "Banarasi Sarees — Royal Heritage",
    width: 1027,
    height: 1531,
    placeholderTitle: "Banarasi Sarees",
    placeholderSubtitle: "public/images/categories/banarsi.png",
    placeholderTone: "emerald",
  },
  "designer-sarees": {
    localSrc: "/images/categories/designers.png",
    alt: "Designer Sarees — For Modern You",
    width: 1027,
    height: 1532,
    placeholderTitle: "Designer Sarees",
    placeholderSubtitle: "public/images/categories/designers.png",
    placeholderTone: "rose",
  },
  "party-wear-sarees": {
    localSrc: "/images/categories/partywear.png",
    alt: "Party Wear Sarees — Shine in Every Event",
    width: 1027,
    height: 1531,
    placeholderTitle: "Party Wear Sarees",
    placeholderSubtitle: "public/images/categories/partywear.png",
    placeholderTone: "navy",
  },
  "daily-wear-sarees": {
    localSrc: "/images/categories/dailywearsaree.png",
    alt: "Daily Wear Sarees — Grace in Everyday",
    width: 1027,
    height: 1531,
    placeholderTitle: "Daily Wear Sarees",
    placeholderSubtitle: "public/images/categories/dailywearsaree.png",
    placeholderTone: "bronze",
  },
};

export const OCCASION_MEDIA: Record<string, CloudinaryMediaAsset> = {
  wedding: {
    localSrc: "/images/occasions/wedding.jpg",
    alt: "Grand Indian wedding saree collection",
    width: 600,
    height: 750,
    placeholderTitle: "Wedding",
    placeholderSubtitle: "public/images/occasions/wedding.jpg",
    placeholderTone: "burgundy",
  },
  festive: {
    localSrc: "/images/occasions/festive.jpg",
    alt: "Festive Diwali and Puja silk saree collection",
    width: 600,
    height: 750,
    placeholderTitle: "Festive",
    placeholderSubtitle: "public/images/occasions/festive.jpg",
    placeholderTone: "gold",
  },
  party: {
    localSrc: "/images/occasions/party.jpg",
    alt: "Evening cocktail and reception saree collection",
    width: 600,
    height: 750,
    placeholderTitle: "Party",
    placeholderSubtitle: "public/images/occasions/party.jpg",
    placeholderTone: "navy",
  },
  traditional: {
    localSrc: "/images/occasions/traditional.jpg",
    alt: "Heritage temple weave traditional sarees",
    width: 600,
    height: 750,
    placeholderTitle: "Traditional",
    placeholderSubtitle: "public/images/occasions/traditional.jpg",
    placeholderTone: "emerald",
  },
  everyday: {
    localSrc: "/images/occasions/everyday.jpg",
    alt: "Graceful lightweight everyday cotton and linen sarees",
    width: 600,
    height: 750,
    placeholderTitle: "Everyday",
    placeholderSubtitle: "public/images/occasions/everyday.jpg",
    placeholderTone: "bronze",
  },
};

export const EDITORIAL_BANNERS = {
  stepIntoTradition: {
    localSrc: "/images/editorial/step-into-tradition.jpg",
    alt: "Close-up of intricately woven gold zari maroon Banarasi saree pallu",
    width: 600,
    height: 760,
    placeholderTitle: "Zari Pallu Detail",
    placeholderSubtitle: "public/images/editorial/step-into-tradition.jpg",
    placeholderTone: "burgundy" as const,
  },
  atelierSpools: {
    localSrc: "/images/editorial/handloom-spools.jpg",
    alt: "Traditional wooden handloom draped with crimson gold zari Banarasi saree beside brass bowls of silk thread spools",
    width: 2000,
    height: 666,
    placeholderTitle: "Wooden Handloom & Silk Spools",
    placeholderSubtitle: "public/images/editorial/handloom-spools.jpg",
    placeholderTone: "bronze" as const,
  },
  atelierMasterWeaver: {
    localSrc: "/images/editorial/master-karigar-loom.jpg",
    alt: "Master Banarasi karigar weaving intricate gold zari threads beneath palace arches",
    width: 1774,
    height: 887,
    placeholderTitle: "Master Karigar at Loom",
    placeholderSubtitle: "public/images/editorial/master-karigar-loom.jpg",
    placeholderTone: "gold" as const,
  },
  atelierBanner: {
    localSrc: "/images/editorial/banarasi-handloom-weaving.jpg",
    alt: "Master weaver handloom craftsmanship in Varanasi creating crimson and gold Banarasi silk",
    width: 1100,
    height: 536,
    placeholderTitle: "Handloom Heritage Atelier",
    placeholderSubtitle: "public/images/editorial/banarasi-handloom-weaving.jpg",
    placeholderTone: "bronze" as const,
  },
  atelierVaranasi: {
    localSrc: "/images/editorial/varanasi-ghats.jpg",
    alt: "Golden sunrise over historic Varanasi ghats and temple spires along the Ganga",
    width: 1920,
    height: 1080,
    placeholderTitle: "Varanasi Heritage Ghats",
    placeholderSubtitle: "public/images/editorial/varanasi-ghats.jpg",
    placeholderTone: "gold" as const,
  },
  atelierShowcase: {
    localSrc: "/images/editorial/folded-banarasi-showcase.jpg",
    alt: "Handwoven folded burgundy, emerald green, and royal blue Banarasi brocade sarees",
    width: 1774,
    height: 887,
    placeholderTitle: "Folded Banarasi Silks",
    placeholderSubtitle: "public/images/editorial/folded-banarasi-showcase.jpg",
    placeholderTone: "burgundy" as const,
  },
  aboutHeritage: {
    localSrc: "/images/brand/about-heritage.jpg",
    alt: "Pariivartan saree artisans inspecting pure silk warp threads",
    width: 900,
    height: 1100,
    placeholderTitle: "Artisan Heritage Portrait",
    placeholderSubtitle: "public/images/brand/about-heritage.jpg",
    placeholderTone: "burgundy" as const,
  },
};

export const INSTAGRAM_GALLERY: Array<{
  id: string;
  handle: string;
  caption: string;
  productSlug: string;
  image: CloudinaryMediaAsset;
}> = [
    {
      id: "ig-1",
      handle: "@pariivartansarees",
      caption: "Royal Katan Banarasi in Deep Sindoor",
      productSlug: "royal-banarasi-saree",
      image: {
        localSrc: "/images/instagram/ig-1.jpg",
        alt: "Drape showcase of Royal Banarasi Saree",
        width: 500,
        height: 500,
        placeholderTitle: "Royal Banarasi",
        placeholderSubtitle: "public/images/instagram/ig-1.jpg",
        placeholderTone: "burgundy",
      },
    },
    {
      id: "ig-2",
      handle: "@pariivartansarees",
      caption: "Temple Border Emerald Kanjivaram",
      productSlug: "pure-kanjivaram-silk-saree",
      image: {
        localSrc: "/images/instagram/ig-2.jpg",
        alt: "Emerald green Kanjivaram silk saree detail",
        width: 500,
        height: 500,
        placeholderTitle: "Emerald Kanjivaram",
        placeholderSubtitle: "public/images/instagram/ig-2.jpg",
        placeholderTone: "emerald",
      },
    },
    {
      id: "ig-3",
      handle: "@pariivartansarees",
      caption: "Gulabi Organza Zardozi Edit",
      productSlug: "designer-embroidery-saree",
      image: {
        localSrc: "/images/instagram/ig-3.jpg",
        alt: "Rose pink embroidered designer saree",
        width: 500,
        height: 500,
        placeholderTitle: "Gulabi Organza",
        placeholderSubtitle: "public/images/instagram/ig-3.jpg",
        placeholderTone: "rose",
      },
    },
    {
      id: "ig-4",
      handle: "@pariivartansarees",
      caption: "Midnight Zari Cocktail Drape",
      productSlug: "elegant-party-wear-saree",
      image: {
        localSrc: "/images/instagram/ig-4.jpg",
        alt: "Midnight navy party wear embroidered saree",
        width: 500,
        height: 500,
        placeholderTitle: "Midnight Drape",
        placeholderSubtitle: "public/images/instagram/ig-4.jpg",
        placeholderTone: "navy",
      },
    },
    {
      id: "ig-5",
      handle: "@pariivartansarees",
      caption: "Heirloom Gold Tissue Bridal",
      productSlug: "maharani-bridal-katan-saree",
      image: {
        localSrc: "/images/instagram/ig-5.jpg",
        alt: "Gold tissue and crimson bridal weave",
        width: 500,
        height: 500,
        placeholderTitle: "Bridal Trousseau",
        placeholderSubtitle: "public/images/instagram/ig-5.jpg",
        placeholderTone: "gold",
      },
    },
    {
      id: "ig-6",
      handle: "@pariivartansarees",
      caption: "Chanderi Handloom Mornings",
      productSlug: "ivory-chanderi-silk-saree",
      image: {
        localSrc: "/images/instagram/ig-6.jpg",
        alt: "Ivory and gold Chanderi handloom silk saree",
        width: 500,
        height: 500,
        placeholderTitle: "Chanderi Silk",
        placeholderSubtitle: "public/images/instagram/ig-6.jpg",
        placeholderTone: "ivory",
      },
    },
  ];

/**
 * PRODUCT IMAGES (CLOUDINARY BACKEND)
 * Upload product images to Cloudinary (or save their public_id + url in Supabase `product_images`).
 */
export const PRODUCT_MEDIA_MAP: Record<string, CloudinaryMediaAsset[]> = {
  "royal-banarasi-saree": [
    {
      publicId: "parivartan/products/royal-banarasi-saree-1",
      alt: "Royal Banarasi Saree in Deep Burgundy with Antique Gold Zari",
      width: 800,
      height: 960,
      placeholderTitle: "Royal Banarasi Saree",
      placeholderSubtitle: "Cloudinary · parivartan/products/royal-banarasi-saree-1",
      placeholderTone: "burgundy",
    },
    {
      publicId: "parivartan/products/royal-banarasi-saree-2",
      alt: "Royal Banarasi Saree intricate floral kadhua pallu close-up",
      width: 800,
      height: 960,
      placeholderTitle: "Kadhua Pallu Detail",
      placeholderSubtitle: "Cloudinary · parivartan/products/royal-banarasi-saree-2",
      placeholderTone: "gold",
    },
    {
      publicId: "parivartan/products/royal-banarasi-saree-3",
      alt: "Royal Banarasi Saree unstitched brocade blouse piece",
      width: 800,
      height: 960,
      placeholderTitle: "Brocade Blouse",
      placeholderSubtitle: "Cloudinary · parivartan/products/royal-banarasi-saree-3",
      placeholderTone: "bronze",
    },
  ],
  "pure-kanjivaram-silk-saree": [
    {
      publicId: "parivartan/products/pure-kanjivaram-silk-1",
      alt: "Pure Kanjivaram Silk Saree in Forest Emerald and Temple Gold",
      width: 800,
      height: 960,
      placeholderTitle: "Pure Kanjivaram Silk",
      placeholderSubtitle: "Cloudinary · parivartan/products/pure-kanjivaram-silk-1",
      placeholderTone: "emerald",
    },
    {
      publicId: "parivartan/products/pure-kanjivaram-silk-2",
      alt: "Pure Kanjivaram Silk Saree korvai border craftsmanship",
      width: 800,
      height: 960,
      placeholderTitle: "Korvai Zari Border",
      placeholderSubtitle: "Cloudinary · parivartan/products/pure-kanjivaram-silk-2",
      placeholderTone: "gold",
    },
    {
      publicId: "parivartan/products/pure-kanjivaram-silk-3",
      alt: "Pure Kanjivaram Silk Saree full pleated drape",
      width: 800,
      height: 960,
      placeholderTitle: "Pleated Drape",
      placeholderSubtitle: "Cloudinary · parivartan/products/pure-kanjivaram-silk-3",
      placeholderTone: "emerald",
    },
  ],
  "designer-embroidery-saree": [
    {
      publicId: "parivartan/products/designer-embroidery-1",
      alt: "Designer Embroidery Saree in Rose Quartz Silk Organza",
      width: 800,
      height: 960,
      placeholderTitle: "Designer Embroidery",
      placeholderSubtitle: "Cloudinary · parivartan/products/designer-embroidery-1",
      placeholderTone: "rose",
    },
    {
      publicId: "parivartan/products/designer-embroidery-2",
      alt: "Designer Embroidery Saree hand-worked pearl and sequin scallops",
      width: 800,
      height: 960,
      placeholderTitle: "Scallop Handwork",
      placeholderSubtitle: "Cloudinary · parivartan/products/designer-embroidery-2",
      placeholderTone: "gold",
    },
  ],
  "elegant-party-wear-saree": [
    {
      publicId: "parivartan/products/elegant-party-wear-1",
      alt: "Elegant Party Wear Saree in Midnight Navy Georgette",
      width: 800,
      height: 960,
      placeholderTitle: "Party Wear Saree",
      placeholderSubtitle: "Cloudinary · parivartan/products/elegant-party-wear-1",
      placeholderTone: "navy",
    },
    {
      publicId: "parivartan/products/elegant-party-wear-2",
      alt: "Elegant Party Wear Saree shimmer border detail",
      width: 800,
      height: 960,
      placeholderTitle: "Evening Shimmer",
      placeholderSubtitle: "Cloudinary · parivartan/products/elegant-party-wear-2",
      placeholderTone: "bronze",
    },
  ],
  "maharani-bridal-katan-saree": [
    {
      publicId: "parivartan/products/maharani-bridal-katan-1",
      alt: "Maharani Bridal Katan Silk Saree in Sindoor Crimson",
      width: 800,
      height: 960,
      placeholderTitle: "Maharani Bridal",
      placeholderSubtitle: "Cloudinary · parivartan/products/maharani-bridal-katan-1",
      placeholderTone: "burgundy",
    },
    {
      publicId: "parivartan/products/maharani-bridal-katan-2",
      alt: "Maharani Bridal Katan Silk Saree heirloom jaal motif",
      width: 800,
      height: 960,
      placeholderTitle: "Shikargah Jaal",
      placeholderSubtitle: "Cloudinary · parivartan/products/maharani-bridal-katan-2",
      placeholderTone: "gold",
    },
  ],
  "ivory-chanderi-silk-saree": [
    {
      publicId: "parivartan/products/ivory-chanderi-silk-1",
      alt: "Ivory Chanderi Silk Saree with Champagne Gold Butis",
      width: 800,
      height: 960,
      placeholderTitle: "Ivory Chanderi",
      placeholderSubtitle: "Cloudinary · parivartan/products/ivory-chanderi-silk-1",
      placeholderTone: "ivory",
    },
    {
      publicId: "parivartan/products/ivory-chanderi-silk-2",
      alt: "Ivory Chanderi Silk Saree delicate gold coin motif",
      width: 800,
      height: 960,
      placeholderTitle: "Asharfi Buti",
      placeholderSubtitle: "Cloudinary · parivartan/products/ivory-chanderi-silk-2",
      placeholderTone: "gold",
    },
  ],
  "paithani-peacock-silk-saree": [
    {
      publicId: "parivartan/products/paithani-peacock-silk-1",
      alt: "Yeola Paithani Silk Saree in Royal Plum and Muniya Parrot Green",
      width: 800,
      height: 960,
      placeholderTitle: "Royal Paithani Silk",
      placeholderSubtitle: "Cloudinary · parivartan/products/paithani-peacock-silk-1",
      placeholderTone: "burgundy",
    },
    {
      publicId: "parivartan/products/paithani-peacock-silk-2",
      alt: "Yeola Paithani Silk Saree handwoven peacock motif",
      width: 800,
      height: 960,
      placeholderTitle: "Peacock Pallu",
      placeholderSubtitle: "Cloudinary · parivartan/products/paithani-peacock-silk-2",
      placeholderTone: "emerald",
    },
  ],
  "tussar-kalamkari-heritage-saree": [
    {
      publicId: "parivartan/products/tussar-kalamkari-1",
      alt: "Hand-painted Tussar Silk Kalamkari Saree in Antique Bronze",
      width: 800,
      height: 960,
      placeholderTitle: "Tussar Kalamkari",
      placeholderSubtitle: "Cloudinary · parivartan/products/tussar-kalamkari-1",
      placeholderTone: "bronze",
    },
    {
      publicId: "parivartan/products/tussar-kalamkari-2",
      alt: "Tussar Silk Kalamkari floral vine border",
      width: 800,
      height: 960,
      placeholderTitle: "Natural Dye Art",
      placeholderSubtitle: "Cloudinary · parivartan/products/tussar-kalamkari-2",
      placeholderTone: "gold",
    },
  ],
  "maheshwari-cotton-silk-daily": [
    {
      publicId: "parivartan/products/maheshwari-cotton-silk-1",
      alt: "Maheshwari Cotton Silk Daily Wear Saree in Warm Beige and Maroon",
      width: 800,
      height: 960,
      placeholderTitle: "Maheshwari Weave",
      placeholderSubtitle: "Cloudinary · parivartan/products/maheshwari-cotton-silk-1",
      placeholderTone: "ivory",
    },
    {
      publicId: "parivartan/products/maheshwari-cotton-silk-2",
      alt: "Maheshwari Cotton Silk reversible Narmada wave border",
      width: 800,
      height: 960,
      placeholderTitle: "Leheriya Border",
      placeholderSubtitle: "Cloudinary · parivartan/products/maheshwari-cotton-silk-2",
      placeholderTone: "bronze",
    },
  ],
  "organza-floral-festive-saree": [
    {
      publicId: "parivartan/products/organza-floral-festive-1",
      alt: "Handwoven Silk Organza Festive Saree in Dusty Rose and Gold",
      width: 800,
      height: 960,
      placeholderTitle: "Silk Organza",
      placeholderSubtitle: "Cloudinary · parivartan/products/organza-floral-festive-1",
      placeholderTone: "rose",
    },
  ],
  "velvet-zardozi-reception-saree": [
    {
      publicId: "parivartan/products/velvet-zardozi-reception-1",
      alt: "Deep Wine Silk Velvet Zardozi Reception Saree",
      width: 800,
      height: 960,
      placeholderTitle: "Wine Zardozi",
      placeholderSubtitle: "Cloudinary · parivartan/products/velvet-zardozi-reception-1",
      placeholderTone: "burgundy",
    },
  ],
  "linen-zari-everyday-saree": [
    {
      publicId: "parivartan/products/linen-zari-everyday-1",
      alt: "Pure Bengal Linen Saree with Antique Copper Zari Selvedge",
      width: 800,
      height: 960,
      placeholderTitle: "Bengal Linen",
      placeholderSubtitle: "Cloudinary · parivartan/products/linen-zari-everyday-1",
      placeholderTone: "bronze",
    },
  ],
};

/**
 * SAREES BY FABRIC MEGA-MENU MEDIA
 * Uses existing Cloudinary product public IDs from PRODUCT_MEDIA_MAP,
 * with local hero/editorial fallbacks when Cloudinary env vars are not yet set.
 */
export interface FabricMenuItemMedia {
  name: string;
  href: string;
  subtitle: string;
  image: CloudinaryMediaAsset;
}

export const FABRIC_MEGA_MENU_FEATURED: {
  title: string;
  subtitle: string;
  image: CloudinaryMediaAsset;
} = {
  title: "Banarasi Katan Silk",
  subtitle: "Handwoven Elegance",
  image: {
    publicId: PRODUCT_MEDIA_MAP["pure-kanjivaram-silk-saree"][0].publicId,
    url: PRODUCT_MEDIA_MAP["pure-kanjivaram-silk-saree"][0].url,
    localSrc: "/images/hero/Handwoven Banarasi Legacy.jpg",
    alt: "Model draped in an emerald green handwoven Banarasi silk saree",
    width: 640,
    height: 800,
    placeholderTitle: "Banarasi Katan Silk",
    placeholderSubtitle: "Handwoven Elegance",
    placeholderTone: "emerald",
  },
};

export const FABRIC_MEGA_MENU_ITEMS: FabricMenuItemMedia[] = [
  {
    name: "Banarasi Katan Silk",
    href: `/collections?fabric=${encodeURIComponent("Banarasi Katan Silk")}`,
    subtitle: "Varanasi Zari Brocade",
    image: {
      publicId: PRODUCT_MEDIA_MAP["royal-banarasi-saree"][0].publicId,
      url: PRODUCT_MEDIA_MAP["royal-banarasi-saree"][0].url,
      localSrc: "/images/hero/Regal Maroon Saree Portrait (1).png",
      alt: "Banarasi Katan Silk weave texture",
      width: 160,
      height: 160,
      placeholderTitle: "Banarasi Katan",
      placeholderTone: "burgundy",
    },
  },
  {
    name: "Kanjivaram Silk",
    href: `/collections?fabric=${encodeURIComponent("Kanjivaram Silk")}`,
    subtitle: "Korvai Temple Borders",
    image: {
      publicId: PRODUCT_MEDIA_MAP["pure-kanjivaram-silk-saree"][0].publicId,
      url: PRODUCT_MEDIA_MAP["pure-kanjivaram-silk-saree"][0].url,
      localSrc: "/images/hero/Handwoven Banarasi Legacy.jpg",
      alt: "Kanjivaram Silk weave texture",
      width: 160,
      height: 160,
      placeholderTitle: "Kanjivaram",
      placeholderTone: "emerald",
    },
  },
  {
    name: "Silk Organza",
    href: `/collections?fabric=${encodeURIComponent("Silk Organza")}`,
    subtitle: "Sheer Festive Couture",
    image: {
      publicId: PRODUCT_MEDIA_MAP["designer-embroidery-saree"][0].publicId,
      url: PRODUCT_MEDIA_MAP["designer-embroidery-saree"][0].url,
      localSrc: "/images/hero/Every Shade of Celebration.jpg",
      alt: "Silk Organza texture",
      width: 160,
      height: 160,
      placeholderTitle: "Silk Organza",
      placeholderTone: "rose",
    },
  },
  {
    name: "Chanderi Silk",
    href: `/collections?fabric=${encodeURIComponent("Chanderi Silk")}`,
    subtitle: "Luminous Asharfi Buti",
    image: {
      publicId: PRODUCT_MEDIA_MAP["ivory-chanderi-silk-saree"][0].publicId,
      url: PRODUCT_MEDIA_MAP["ivory-chanderi-silk-saree"][0].url,
      localSrc: "/images/hero/Ivory Saree by the Palace Arches.png",
      alt: "Chanderi Silk texture",
      width: 160,
      height: 160,
      placeholderTitle: "Chanderi",
      placeholderTone: "gold",
    },
  },
  {
    name: "Gajji Silk",
    href: `/collections?fabric=${encodeURIComponent("Gajji Silk")}`,
    subtitle: "Supple Satin-Silk Drape",
    image: {
      publicId: PRODUCT_MEDIA_MAP["organza-floral-festive-saree"][0].publicId,
      url: PRODUCT_MEDIA_MAP["organza-floral-festive-saree"][0].url,
      localSrc: "/images/hero/Regal Maroon Saree in a Palace Setting.png",
      alt: "Gajji Silk texture",
      width: 160,
      height: 160,
      placeholderTitle: "Gajji Silk",
      placeholderTone: "rose",
    },
  },
  {
    name: "Tissue Silk",
    href: `/collections?fabric=${encodeURIComponent("Tissue Silk")}`,
    subtitle: "Metallic Zari Sheen",
    image: {
      publicId: PRODUCT_MEDIA_MAP["ivory-chanderi-silk-saree"][1].publicId,
      url: PRODUCT_MEDIA_MAP["ivory-chanderi-silk-saree"][1].url,
      localSrc: "/images/hero/Ivory Saree by the Palace Arches.png",
      alt: "Tissue Silk texture",
      width: 160,
      height: 160,
      placeholderTitle: "Tissue Silk",
      placeholderTone: "ivory",
    },
  },
  {
    name: "Maheshwari Cotton Silk",
    href: `/collections?fabric=${encodeURIComponent("Maheshwari Cotton Silk")}`,
    subtitle: "Reversible Narmada Border",
    image: {
      publicId: PRODUCT_MEDIA_MAP["maheshwari-cotton-silk-daily"][0].publicId,
      url: PRODUCT_MEDIA_MAP["maheshwari-cotton-silk-daily"][0].url,
      localSrc: "/images/hero/Every Shade of Celebration.jpg",
      alt: "Maheshwari Cotton Silk texture",
      width: 160,
      height: 160,
      placeholderTitle: "Maheshwari",
      placeholderTone: "navy",
    },
  },
  {
    name: "Pure Linen",
    href: `/collections?fabric=${encodeURIComponent("Pure Linen")}`,
    subtitle: "Handspun Copper Zari",
    image: {
      publicId: PRODUCT_MEDIA_MAP["linen-zari-everyday-saree"][0].publicId,
      url: PRODUCT_MEDIA_MAP["linen-zari-everyday-saree"][0].url,
      localSrc: "/images/hero/Regal Maroon Saree in a Palace Setting.png",
      alt: "Pure Linen texture",
      width: 160,
      height: 160,
      placeholderTitle: "Pure Linen",
      placeholderTone: "bronze",
    },
  },
];
