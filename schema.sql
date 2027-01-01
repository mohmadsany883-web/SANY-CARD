-- SANY CARD database schema
-- Run in a new Supabase project's SQL editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.currencies (
  code text primary key check (code ~ '^[A-Z]{3}$'),
  name text not null,
  symbol text not null,
  is_active boolean not null default true,
  is_default boolean not null default false
);
insert into public.currencies(code,name,symbol,is_active,is_default) values
 ('USD','US Dollar','$',true,true),('SYP','Syrian Pound','ل.س',true,false)
on conflict (code) do nothing;

create table if not exists public.exchange_rates (
  id uuid primary key default gen_random_uuid(),
  base_code text not null references public.currencies(code),
  quote_code text not null references public.currencies(code),
  rate numeric(20,8) not null check (rate > 0),
  updated_at timestamptz not null default now(),
  unique(base_code,quote_code)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  price numeric(14,2) not null check (price >= 0),
  currency_code text not null default 'USD' references public.currencies(code),
  is_active boolean not null default true,
  delivery_type text not null default 'manual' check (delivery_type in ('automatic','manual')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  instructions text,
  account_details text,
  is_active boolean not null default false,
  requires_reference boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  status text not null default 'pending_payment'
    check (status in ('pending_payment','pending_review','paid','fulfilled','cancelled','refunded')),
  currency_code text not null references public.currencies(code),
  total numeric(14,2) not null check (total >= 0),
  payment_method_id uuid references public.payment_methods(id) on delete set null,
  payment_reference text,
  created_at timestamptz not null default now()
);
create unique index if not exists orders_unique_payment_reference
on public.orders(payment_method_id,payment_reference)
where payment_reference is not null;

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name_snapshot text not null,
  quantity int not null check (quantity > 0),
  unit_price numeric(14,2) not null check (unit_price >= 0)
);

create table if not exists public.digital_codes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  code_secret text not null,
  status text not null default 'available' check (status in ('available','reserved','delivered','disabled')),
  order_item_id uuid references public.order_items(id) on delete set null,
  created_at timestamptz not null default now(),
  delivered_at timestamptz
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_type text not null check (discount_type in ('percent','fixed')),
  discount_value numeric(14,2) not null check (discount_value > 0),
  currency_code text references public.currencies(code),
  is_active boolean not null default true,
  expires_at timestamptz,
  max_uses int,
  used_count int not null default 0
);

-- Helper: admin status is read from the caller's own profile.
create or replace function public.is_admin()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'); $$;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.currencies enable row level security;
alter table public.exchange_rates enable row level security;
alter table public.products enable row level security;
alter table public.payment_methods enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.digital_codes enable row level security;
alter table public.coupons enable row level security;

create policy "profiles read own or admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles update own safe fields" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = 'customer');
create policy "admins manage profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

create policy "public read active categories" on public.categories for select using (is_active or public.is_admin());
create policy "admins manage categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "public read active currencies" on public.currencies for select using (is_active or public.is_admin());
create policy "admins manage currencies" on public.currencies for all using (public.is_admin()) with check (public.is_admin());
create policy "public read exchange rates" on public.exchange_rates for select using (true);
create policy "admins manage exchange rates" on public.exchange_rates for all using (public.is_admin()) with check (public.is_admin());
create policy "public read active products" on public.products for select using (is_active or public.is_admin());
create policy "admins manage products" on public.products for all using (public.is_admin()) with check (public.is_admin());
create policy "public read active payment methods" on public.payment_methods for select using (is_active or public.is_admin());
create policy "admins manage payment methods" on public.payment_methods for all using (public.is_admin()) with check (public.is_admin());

create policy "customers read own orders" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "customers create own orders" on public.orders for insert with check (user_id = auth.uid() and status in ('pending_payment','pending_review'));
create policy "admins update orders" on public.orders for update using (public.is_admin()) with check (public.is_admin());
create policy "admins read all order items; customers read own" on public.order_items for select
using (public.is_admin() or exists(select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy "admins manage order items" on public.order_items for all using (public.is_admin()) with check (public.is_admin());

-- Digital codes are never readable by customers from the client API.
create policy "admins manage digital codes" on public.digital_codes for all using (public.is_admin()) with check (public.is_admin());
create policy "public read active coupons only" on public.coupons for select using (is_active);
create policy "admins manage coupons" on public.coupons for all using (public.is_admin()) with check (public.is_admin());

-- IMPORTANT: create the first admin only after signing up with Supabase Auth.
-- Then run this statement in SQL Editor, replacing the UUID with that user's auth.users.id:
-- update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';
-- Create profiles for new auth users using a trusted server-side signup trigger in production.
