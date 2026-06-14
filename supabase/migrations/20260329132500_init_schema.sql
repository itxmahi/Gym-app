-- 1. EXTENSIONS (REQUIRED FOR UUID)
create extension if not exists "uuid-ossp";

-- 2. PROFILES TABLE (LINKS TO AUTH.USERS)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  name text,
  role text check (role in ('user', 'coach', 'admin')) default 'user',
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. COACH PLANS TABLE
create table if not exists public.coach_plans (
  id uuid default uuid_generate_v4() primary key,
  coach_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text,
  price_pkr integer not null,
  price_usd decimal(10,2) not null,
  duration_weeks integer not null,
  difficulty text check (difficulty in ('Beginner', 'Intermediate', 'Advanced')) not null,
  cover_image text,
  status text default 'active' check (status in ('active', 'draft', 'archived')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. PURCHASES TABLE (TRANSACTIONS)
create table if not exists public.purchases (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete set null,
  plan_id uuid references public.coach_plans(id) on delete set null,
  coach_id uuid references public.profiles(id) on delete set null,
  amount_pkr integer not null,
  amount_usd decimal(10,2) not null,
  stripe_payment_intent text unique,
  status text default 'pending' check (status in ('pending', 'paid', 'failed')),
  commission_pkr integer, -- App commission (e.g. 20%)
  coach_earning_pkr integer, -- (amount - commission)
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. PROTOCOL LIBRARY (EXERCISE DATABASE)
create table if not exists public.protocols (
  id uuid default uuid_generate_v4() primary key,
  coach_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  muscle_group text not null,
  intensity text check (intensity in ('Low', 'Medium', 'High')) not null,
  video_url text,
  sets text,
  reps text,
  xp_reward integer default 500,
  equipment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. CLIENT PROGRESS TRACKING
create table if not exists public.client_progress (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  plan_id uuid references public.coach_plans(id) on delete cascade not null,
  completed_days integer[] default '{}', -- Stores day indices like [1, 2, 4]
  notes text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, plan_id)
);

-- 7. ENABLE ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.coach_plans enable row level security;
alter table public.purchases enable row level security;
alter table public.protocols enable row level security;
alter table public.client_progress enable row level security;

-- 8. POLICIES (RLS CODIFICATION)

-- Profiles: Anyone can read profiles (coaches are public), only owner can update
drop policy if exists "Public can view profiles" on public.profiles;
create policy "Public can view profiles" on public.profiles for select using (true);
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Coach Plans: Public reads 'active', coaches manage own
drop policy if exists "Anyone can read active plans" on public.coach_plans;
create policy "Anyone can read active plans" on public.coach_plans for select using (status = 'active');
drop policy if exists "Coaches manage own plans" on public.coach_plans;
create policy "Coaches manage own plans" on public.coach_plans for all using (auth.uid() = coach_id);

-- Purchases: User reads own, Coach reads own sales
drop policy if exists "Users read own purchases" on public.purchases;
create policy "Users read own purchases" on public.purchases for select using (auth.uid() = user_id);
drop policy if exists "Coaches read own sales" on public.purchases;
create policy "Coaches read own sales" on public.purchases for select using (auth.uid() = coach_id);

-- Protocols: Library is readable by all authenticated users
drop policy if exists "Auth users read protocols" on public.protocols;
create policy "Auth users read protocols" on public.protocols for select using (auth.role() = 'authenticated');
drop policy if exists "Coaches manage own protocols" on public.protocols;
create policy "Coaches manage own protocols" on public.protocols for all using (auth.uid() = coach_id);

-- Progress: User reads/updates own, Coach reads their student progress
drop policy if exists "Users manage own progress" on public.client_progress;
create policy "Users manage own progress" on public.client_progress for all using (auth.uid() = user_id);
drop policy if exists "Coaches view student progress" on public.client_progress;
create policy "Coaches view student progress" on public.client_progress for select using (
  exists (select 1 from public.coach_plans where id = plan_id and coach_id = auth.uid())
);

-- 9. FUNCTIONS & TRIGGERS (AUTO-PROFILE CREATION)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'name', coalesce(new.raw_user_meta_data->>'role', 'user'));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 10. METABOLIC LOGS (FOOD/SHAKES)
create table if not exists public.metabolic_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  type text check (type in ('diet', 'shake')) not null,
  name text not null,
  calories integer default 0,
  protein integer default 0,
  carbs integer default 0,
  fats integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. WORKOUT GOALS (7-DAY CYCLE)
create table if not exists public.workout_goals (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  day text not null, -- e.g. "MON", "TUE"
  name text not null, -- e.g. "Chest & Triceps"
  target text not null,
  completed boolean default false,
  last_done timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 12. RLS FOR NEW TABLES
alter table public.metabolic_logs enable row level security;
alter table public.workout_goals enable row level security;

create policy "Users manage own metabolic logs" on public.metabolic_logs for all using (auth.uid() = user_id);
create policy "Users manage own workout goals" on public.workout_goals for all using (auth.uid() = user_id);
create policy "Public view of leaderboard meta-data" on public.profiles for select using (true);
-- 13. GLOBAL CHAT MESSAGES
create table if not exists public.messages (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete set null,
  user_name text,
  message text not null,
  type text default 'user' check (type in ('user', 'system')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create policy "Anyone can read chat" on public.messages for select using (true);
create policy "Auth users can post chat" on public.messages for insert with check (auth.role() = 'authenticated');
