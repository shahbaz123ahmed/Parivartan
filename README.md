# Parivartan

Luxury Indian handloom & bridal saree e-commerce storefront built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Cloudinary (product media), Supabase (database & auth), and Razorpay-ready server-side payment verification.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure:
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
3. Apply `supabase/schema.sql` in your Supabase SQL editor.
4. Run the development server:
   ```bash
   npm run dev
   ```
