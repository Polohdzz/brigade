-- Schéma minimal Brigade

create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  created_at timestamptz default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  stripe_customer_id text,
  stripe_subscription_id text,
  status text,
  current_period_end timestamptz,
  created_at timestamptz default now()
);

create table public.clippers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete cascade,
  name text not null,
  tracking_code text unique not null,
  monthly_cap_cents integer default 0,
  created_at timestamptz default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  clipper_id uuid references public.clippers(id) on delete cascade,
  period date not null,
  declared_views integer default 0,
  clicks integer default 0,
  status text default 'pending',
  created_at timestamptz default now()
);

create table public.payouts (
  id uuid primary key default gen_random_uuid(),
  clipper_id uuid references public.clippers(id) on delete cascade,
  period date not null,
  amount_cents integer not null,
  calculated_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.clippers enable row level security;
alter table public.reports enable row level security;
alter table public.payouts enable row level security;