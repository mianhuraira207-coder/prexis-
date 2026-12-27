-- PRAXIS ECOSYSTEM — SUPABASE POSTGRESQL SCHEMA
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Member Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null,
  surname text not null,
  email text unique not null,
  phone_code text default '+1',
  phone text,
  ctm_agreed boolean default false,
  tier text default 'Nomad' check (tier in ('Applicant', 'Nomad', 'Steel Visa / Citizen')),
  discipline text default 'Founder & Systems Architect',
  city text default 'New York / Montevideo',
  summary text,
  dossier_id text,
  admissions_completed boolean default false,
  pledge_signed boolean default false,
  contributions integer default 0,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- 2. +Colonia Neighborhood Plots
create table if not exists public.neighborhood_plots (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  plot_id text not null,
  residence_style text not null,
  facade_finish text not null,
  courtyard_feature text not null,
  owner_label text,
  invited_neighbors text[] default '{}',
  updated_at timestamptz default now()
);

alter table public.neighborhood_plots enable row level security;
create policy "Anyone can view reserved plots" on public.neighborhood_plots for select using (true);
create policy "Users can manage own plots" on public.neighborhood_plots for all using (auth.uid() = user_id);

-- 3. Collective Action Campaign Pledges
create table if not exists public.campaign_pledges (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  campaign_id text not null,
  amount integer default 0,
  joined boolean default true,
  created_at timestamptz default now()
);

alter table public.campaign_pledges enable row level security;
create policy "Authenticated can view pledges" on public.campaign_pledges for select to authenticated using (true);
create policy "Users can insert own pledges" on public.campaign_pledges for insert with check (auth.uid() = user_id);

-- 4. Events & Salons RSVPs
create table if not exists public.event_rsvps (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  event_id text not null,
  created_at timestamptz default now(),
  unique(user_id, event_id)
);

alter table public.event_rsvps enable row level security;
create policy "Users can manage own rsvps" on public.event_rsvps for all using (auth.uid() = user_id);

-- 5. AI Superintelligence Matchmaking Decisions
create table if not exists public.matchmaking_decisions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  match_id text not null,
  decision text check (decision in ('accepted', 'passed')),
  created_at timestamptz default now(),
  unique(user_id, match_id)
);

alter table public.matchmaking_decisions enable row level security;
create policy "Users can manage own match decisions" on public.matchmaking_decisions for all using (auth.uid() = user_id);

-- 6. Encrypted Member Messages
create table if not exists public.messages (
  id uuid default gen_random_uuid() primary key,
  thread_id text not null,
  sender_id uuid references auth.users(id) on delete set null,
  sender_name text not null,
  sender_role text not null,
  content text not null,
  created_at timestamptz default now()
);

alter table public.messages enable row level security;
create policy "Authenticated can read messages" on public.messages for select to authenticated using (true);
create policy "Authenticated can send messages" on public.messages for insert to authenticated with check (auth.uid() = sender_id);

-- 7. Plot & Residence Bookings (Binance Pay / USDT Crypto Deposits)
create table if not exists public.plot_bookings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete set null,
  plot_id text not null,
  residence_style text not null,
  facade_finish text not null,
  full_name text not null,
  email text not null,
  amount_usdt numeric not null,
  payment_method text not null default 'Binance Pay',
  network text not null default 'BEP20 (BSC)',
  binance_tx_id text not null,
  status text not null default 'Pending Verification' check (status in ('Pending Verification', 'Confirmed', 'Rejected')),
  created_at timestamptz default now()
);

alter table public.plot_bookings enable row level security;
create policy "Users can view own bookings" on public.plot_bookings for select using (auth.uid() = user_id or auth.role() = 'anon');
create policy "Anyone can create a booking" on public.plot_bookings for insert with check (true);
