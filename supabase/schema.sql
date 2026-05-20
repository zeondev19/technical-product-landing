create extension if not exists "pgcrypto";

create table if not exists public.product_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  inquiry_type text not null,
  customer_type text not null,
  message text not null,
  created_at timestamptz default now()
);

create table if not exists public.retailer_inquiries (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  location text,
  estimated_volume text,
  message text,
  created_at timestamptz default now()
);

create table if not exists public.newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz default now()
);

alter table public.product_inquiries enable row level security;
alter table public.retailer_inquiries enable row level security;
alter table public.newsletter_signups enable row level security;

revoke all on table public.product_inquiries from anon, authenticated;
revoke all on table public.retailer_inquiries from anon, authenticated;
revoke all on table public.newsletter_signups from anon, authenticated;

create index if not exists product_inquiries_created_at_idx
  on public.product_inquiries (created_at desc);

create index if not exists retailer_inquiries_created_at_idx
  on public.retailer_inquiries (created_at desc);

create index if not exists newsletter_signups_created_at_idx
  on public.newsletter_signups (created_at desc);
