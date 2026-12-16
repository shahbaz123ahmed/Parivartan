-- Parivartan Luxury Sarees - Supabase PostgreSQL Schema
-- Product images are stored in Cloudinary; only public IDs and URLs are persisted here.

create extension if not exists "pgcrypto";

-- 1. Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  short_name text not null,
  description text,
  cloudinary_public_id text,
  cloudinary_url text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Subcategories
create table if not exists public.subcategories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  slug text unique not null,
  name text not null,
  description text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  subtitle text,
  description text not null,
  category_id uuid references public.categories(id) on delete set null,
  subcategory_id uuid references public.subcategories(id) on delete set null,
  fabric text not null,
  occasions text[] not null default '{}',
  price numeric(10,2) not null check (price >= 0),
  original_price numeric(10,2) not null check (original_price >= 0),
  discount_percent int generated always as (
    case
      when original_price > price and original_price > 0
      then round(((original_price - price) / original_price) * 100)::int
      else 0
    end
  ) stored,
  badge text check (badge in ('Best Seller', 'New', 'Trending', 'Bridal')),
  saree_length text not null default '5.5 meters (plus 0.8m unstitched blouse piece)',
  blouse_details text not null default 'Includes 0.8 meter matching unstitched zari-bordered blouse piece',
  color_name text not null,
  color_hex text not null default '#500E14',
  care_instructions text not null default 'Dry clean only. Store wrapped in pure muslin cloth away from direct sunlight.',
  stock int not null default 0 check (stock >= 0),
  is_featured boolean not null default false,
  is_best_seller boolean not null default false,
  is_new_arrival boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Product Images (Cloudinary metadata only)
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  cloudinary_public_id text not null,
  cloudinary_url text,
  alt_text text not null,
  display_order int not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. Product Variants (Color/Weave editions)
create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text unique not null,
  color_name text not null,
  color_hex text not null,
  price numeric(10,2) not null check (price >= 0),
  original_price numeric(10,2) not null check (original_price >= 0),
  stock int not null default 0 check (stock >= 0),
  cloudinary_public_id text,
  cloudinary_url text,
  created_at timestamptz not null default now()
);

-- 6. Customer Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Customer Addresses
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  pincode text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- 8. Wishlists
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, product_id)
);

-- 9. Persistent Cart Items
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  variant_id uuid references public.product_variants(id) on delete set null,
  quantity int not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, product_id, variant_id)
);

-- 10. Orders
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  customer_email text not null,
  customer_phone text not null,
  shipping_address jsonb not null,
  subtotal numeric(10,2) not null,
  shipping_fee numeric(10,2) not null default 0,
  discount_amount numeric(10,2) not null default 0,
  total_amount numeric(10,2) not null,
  payment_method text not null check (payment_method in ('razorpay', 'cod')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'awaiting_verification', 'paid', 'failed', 'refunded')),
  order_status text not null default 'pending_payment' check (order_status in ('pending_payment', 'confirmed', 'weaving_qc', 'shipped', 'delivered', 'cancelled')),
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  courier_name text,
  tracking_number text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 11. Order Items
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  color_name text not null,
  unit_price numeric(10,2) not null,
  quantity int not null check (quantity > 0),
  cloudinary_public_id text
);

-- 12. Product Reviews
create table if not exists public.product_reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  city text,
  rating int not null check (rating between 1 and 5),
  title text,
  comment text not null,
  verified_purchase boolean not null default false,
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

-- 13. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_products_category on public.products(category_id);
create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_product_images_product on public.product_images(product_id);
create index if not exists idx_orders_user on public.orders(user_id);
create index if not exists idx_orders_number on public.orders(order_number);

-- Enable Row Level Security
alter table public.categories enable row level security;
alter table public.subcategories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.wishlists enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.product_reviews enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public Read Policies for Catalog
create policy "Public read active categories" on public.categories for select using (is_active = true);
create policy "Public read subcategories" on public.subcategories for select using (true);
create policy "Public read active products" on public.products for select using (is_active = true);
create policy "Public read product images" on public.product_images for select using (true);
create policy "Public read product variants" on public.product_variants for select using (true);
create policy "Public read approved reviews" on public.product_reviews for select using (is_approved = true);

-- Customer Scoped Policies
create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users manage own addresses" on public.addresses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own wishlist" on public.wishlists for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own cart" on public.cart_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users view own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Users view own order items" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
);
create policy "Anyone can subscribe newsletter" on public.newsletter_subscribers for insert with check (true);
