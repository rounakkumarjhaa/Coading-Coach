-- Coding Coach — Supabase Database Schema
-- Run this SQL inside your dedicated Coding Coach Supabase project's SQL Editor.
-- It creates user profiles (with optional public shareable links), connected platform
-- handles, synced stat snapshots, and strict Row Level Security (RLS).

-- 1. User Profiles (auto-created when a user signs up)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  bio text not null default '',
  share_slug text unique,
  is_public boolean not null default true,
  daily_goal integer not null default 2 check (daily_goal in (1, 2, 3, 5)),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Safe migrations for existing installations
alter table public.profiles add column if not exists bio text not null default '';
alter table public.profiles add column if not exists share_slug text unique;
alter table public.profiles add column if not exists is_public boolean not null default true;

create index if not exists idx_profiles_share_slug
  on public.profiles (share_slug);

-- 2. Connected Coding Platform Handles
create table if not exists public.platform_handles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  leetcode text default '',
  codechef text default '',
  codeforces text default '',
  gfg text default '',
  github text default '',
  updated_at timestamptz not null default now()
);

-- 3. Synced Platform Snapshots (keeps historical progress in your DB)
create table if not exists public.platform_snapshots (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  platform text not null check (platform in ('leetcode', 'codechef', 'codeforces', 'gfg', 'github')),
  handle text not null,
  payload jsonb not null,
  synced_at timestamptz not null default now()
);

create index if not exists idx_platform_snapshots_user_platform
  on public.platform_snapshots (user_id, platform, synced_at desc);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.platform_handles enable row level security;
alter table public.platform_snapshots enable row level security;

-- Policies: profiles
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Policies: platform_handles
drop policy if exists "Users can view own handles" on public.platform_handles;
create policy "Users can view own handles"
  on public.platform_handles for select using (auth.uid() = user_id);

drop policy if exists "Users can upsert own handles" on public.platform_handles;
create policy "Users can upsert own handles"
  on public.platform_handles for insert with check (auth.uid() = user_id);

drop policy if exists "Users can update own handles" on public.platform_handles;
create policy "Users can update own handles"
  on public.platform_handles for update using (auth.uid() = user_id);

-- Policies: platform_snapshots
drop policy if exists "Users can view own snapshots" on public.platform_snapshots;
create policy "Users can view own snapshots"
  on public.platform_snapshots for select using (auth.uid() = user_id);

drop policy if exists "Users can insert own snapshots" on public.platform_snapshots;
create policy "Users can insert own snapshots"
  on public.platform_snapshots for insert with check (auth.uid() = user_id);

-- Public Read-Only RPC for shareable profile links (#/u/<share_slug>)
create or replace function public.get_public_profile(p_slug text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_profile public.profiles%rowtype;
  v_handles public.platform_handles%rowtype;
  v_snapshots jsonb;
begin
  select * into v_profile
  from public.profiles
  where lower(share_slug) = lower(p_slug)
    and is_public = true
  limit 1;

  if not found then
    return null;
  end if;

  select * into v_handles
  from public.platform_handles
  where user_id = v_profile.id;

  select coalesce(jsonb_object_agg(t.platform, t.payload), '{}'::jsonb)
  into v_snapshots
  from (
    select distinct on (platform) platform, payload
    from public.platform_snapshots
    where user_id = v_profile.id
    order by platform, synced_at desc
  ) t;

  return jsonb_build_object(
    'profile', jsonb_build_object(
      'full_name', v_profile.full_name,
      'avatar_url', v_profile.avatar_url,
      'bio', v_profile.bio,
      'share_slug', v_profile.share_slug,
      'updated_at', v_profile.updated_at
    ),
    'handles', jsonb_build_object(
      'leetcode', coalesce(v_handles.leetcode, ''),
      'codechef', coalesce(v_handles.codechef, ''),
      'codeforces', coalesce(v_handles.codeforces, ''),
      'gfg', coalesce(v_handles.gfg, ''),
      'github', coalesce(v_handles.github, '')
    ),
    'snapshots', v_snapshots
  );
end;
$$;

grant execute on function public.get_public_profile(text) to anon, authenticated;

-- Auto-create profile + empty handles row on new user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  v_base text;
  v_slug text;
begin
  v_base := lower(regexp_replace(coalesce(split_part(new.email, '@', 1), 'dev'), '[^a-z0-9]+', '-', 'g'));
  v_base := trim(both '-' from left(v_base, 18));
  if v_base = '' then
    v_base := 'dev';
  end if;
  v_slug := v_base || '-' || left(replace(new.id::text, '-', ''), 4);

  insert into public.profiles (id, email, full_name, avatar_url, share_slug, is_public)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url',
    v_slug,
    true
  )
  on conflict (id) do nothing;

  insert into public.platform_handles (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
