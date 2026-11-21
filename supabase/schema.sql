-- =========================================================
-- NOVARISE AFRICA — SUPABASE SCHEMA
-- =========================================================

create extension if not exists "uuid-ossp";
create extension if not exists pgcrypto;

create type admin_role as enum ('super_admin', 'admin', 'editor');
create type message_status as enum ('new', 'read', 'archived');
create type programme_status as enum ('active', 'coming_soon');
create type media_type as enum ('photo', 'video', 'gallery', 'press');

create table site_settings (
  id uuid primary key default uuid_generate_v4(),
  organisation_name text not null default 'NovaRise Africa',
  tagline text default 'Empowering Excellence. Inspiring Africa.',
  description text,
  phone_primary text,
  phone_secondary text,
  email text,
  address text,
  logo_url text,
  favicon_url text,
  instagram_url text,
  x_url text,
  facebook_url text,
  linkedin_url text,
  youtube_url text,
  nomination_url text,
  voting_url text,
  voting_active boolean not null default false,
  sponsorship_prospectus_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table pages (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  content text,
  meta_title text,
  meta_description text,
  og_image text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table programmes (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  short_description text,
  full_description text,
  image_url text,
  status programme_status not null default 'active',
  featured boolean not null default false,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table tsela_categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  "group" text not null,
  description text,
  icon text,
  award_count integer not null default 1,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table tsela_editions (
  id uuid primary key default uuid_generate_v4(),
  year integer not null unique,
  title text not null,
  description text,
  event_date date,
  location text,
  image_url text,
  status text not null default 'upcoming',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table winners (
  id uuid primary key default uuid_generate_v4(),
  edition_id uuid references tsela_editions(id) on delete cascade,
  category_id uuid references tsela_categories(id) on delete set null,
  name text not null,
  institution text,
  programme text,
  description text,
  image_url text,
  year integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table impact_statistics (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  value numeric not null,
  suffix text default '+',
  description text,
  icon text,
  year integer,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table impact_stories (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  description text,
  content text,
  image_url text,
  category text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table news (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  featured_image text,
  category text,
  author text,
  published boolean not null default false,
  published_at timestamptz,
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  description text,
  content text,
  image_url text,
  event_date date not null,
  start_time time,
  end_time time,
  location text,
  category text,
  status text not null default 'upcoming',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table team_members (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  "position" text,
  biography text,
  professional_background text,
  photo_url text,
  linkedin_url text,
  other_social_url text,
  featured boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table partners (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  logo_url text,
  website_url text,
  description text,
  category text,
  featured boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table media (
  id uuid primary key default uuid_generate_v4(),
  title text,
  description text,
  file_url text not null,
  thumbnail_url text,
  media_type media_type not null default 'photo',
  category text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table announcements (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  message text not null,
  link text,
  active boolean not null default false,
  start_date timestamptz,
  end_date timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table contact_messages (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  organisation text,
  email text not null,
  phone text,
  reason text,
  message text not null,
  status message_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table admin_profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text,
  role admin_role not null default 'editor',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_pages_slug on pages(slug);
create index idx_programmes_slug on programmes(slug);
create index idx_programmes_published on programmes(published);
create index idx_tsela_categories_group on tsela_categories("group");
create index idx_winners_edition on winners(edition_id);
create index idx_winners_category on winners(category_id);
create index idx_news_slug on news(slug);
create index idx_news_published on news(published, published_at desc);
create index idx_events_slug on events(slug);
create index idx_events_date on events(event_date);
create index idx_team_slug on team_members(slug);
create index idx_contact_status on contact_messages(status);
create index idx_admin_profiles_user on admin_profiles(user_id);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

do $$
declare t text;
begin
  for t in
    select unnest(array[
      'site_settings','pages','programmes','tsela_categories','tsela_editions',
      'winners','impact_statistics','impact_stories','news','events',
      'team_members','partners','media','announcements','contact_messages','admin_profiles'
    ])
  loop
    execute format('create trigger trg_updated_at before update on %I
                     for each row execute function set_updated_at();', t);
  end loop;
end $$;

create or replace function is_admin()
returns boolean as $$
  select exists (
    select 1 from admin_profiles where user_id = auth.uid()
  );
$$ language sql stable security definer;

create or replace function is_super_admin()
returns boolean as $$
  select exists (
    select 1 from admin_profiles where user_id = auth.uid() and role = 'super_admin'
  );
$$ language sql stable security definer;

alter table site_settings      enable row level security;
alter table pages              enable row level security;
alter table programmes         enable row level security;
alter table tsela_categories   enable row level security;
alter table tsela_editions     enable row level security;
alter table winners            enable row level security;
alter table impact_statistics  enable row level security;
alter table impact_stories     enable row level security;
alter table news               enable row level security;
alter table events             enable row level security;
alter table team_members       enable row level security;
alter table partners           enable row level security;
alter table media              enable row level security;
alter table announcements      enable row level security;
alter table contact_messages   enable row level security;
alter table admin_profiles     enable row level security;

create policy "public read site_settings" on site_settings for select using (true);
create policy "admin write site_settings" on site_settings for all using (is_admin()) with check (is_admin());

create policy "public read published pages" on pages for select using (published = true or is_admin());
create policy "admin write pages" on pages for insert with check (is_admin());
create policy "admin update pages" on pages for update using (is_admin()) with check (is_admin());
create policy "admin delete pages" on pages for delete using (is_admin());

create policy "public read published programmes" on programmes for select using (published = true or is_admin());
create policy "admin write programmes" on programmes for insert with check (is_admin());
create policy "admin update programmes" on programmes for update using (is_admin()) with check (is_admin());
create policy "admin delete programmes" on programmes for delete using (is_admin());

create policy "public read published categories" on tsela_categories for select using (published = true or is_admin());
create policy "admin write categories" on tsela_categories for insert with check (is_admin());
create policy "admin update categories" on tsela_categories for update using (is_admin()) with check (is_admin());
create policy "admin delete categories" on tsela_categories for delete using (is_admin());

create policy "public read editions" on tsela_editions for select using (true);
create policy "admin write editions" on tsela_editions for insert with check (is_admin());
create policy "admin update editions" on tsela_editions for update using (is_admin()) with check (is_admin());
create policy "admin delete editions" on tsela_editions for delete using (is_admin());

create policy "public read winners" on winners for select using (true);
create policy "admin write winners" on winners for insert with check (is_admin());
create policy "admin update winners" on winners for update using (is_admin()) with check (is_admin());
create policy "admin delete winners" on winners for delete using (is_admin());

create policy "public read published stats" on impact_statistics for select using (published = true or is_admin());
create policy "admin write stats" on impact_statistics for insert with check (is_admin());
create policy "admin update stats" on impact_statistics for update using (is_admin()) with check (is_admin());
create policy "admin delete stats" on impact_statistics for delete using (is_admin());

create policy "public read published stories" on impact_stories for select using (published = true or is_admin());
create policy "admin write stories" on impact_stories for insert with check (is_admin());
create policy "admin update stories" on impact_stories for update using (is_admin()) with check (is_admin());
create policy "admin delete stories" on impact_stories for delete using (is_admin());

create policy "public read published news" on news for select using (published = true or is_admin());
create policy "admin write news" on news for insert with check (is_admin());
create policy "admin update news" on news for update using (is_admin()) with check (is_admin());
create policy "admin delete news" on news for delete using (is_admin());

create policy "public read published events" on events for select using (published = true or is_admin());
create policy "admin write events" on events for insert with check (is_admin());
create policy "admin update events" on events for update using (is_admin()) with check (is_admin());
create policy "admin delete events" on events for delete using (is_admin());

create policy "public read published team" on team_members for select using (published = true or is_admin());
create policy "admin write team" on team_members for insert with check (is_admin());
create policy "admin update team" on team_members for update using (is_admin()) with check (is_admin());
create policy "admin delete team" on team_members for delete using (is_admin());

create policy "public read published partners" on partners for select using (published = true or is_admin());
create policy "admin write partners" on partners for insert with check (is_admin());
create policy "admin update partners" on partners for update using (is_admin()) with check (is_admin());
create policy "admin delete partners" on partners for delete using (is_admin());

create policy "public read published media" on media for select using (published = true or is_admin());
create policy "admin write media" on media for insert with check (is_admin());
create policy "admin update media" on media for update using (is_admin()) with check (is_admin());
create policy "admin delete media" on media for delete using (is_admin());

create policy "public read active announcements" on announcements for select
  using (
    is_admin() or (
      active = true
      and (start_date is null or start_date <= now())
      and (end_date is null or end_date >= now())
    )
  );
create policy "admin write announcements" on announcements for insert with check (is_admin());
create policy "admin update announcements" on announcements for update using (is_admin()) with check (is_admin());
create policy "admin delete announcements" on announcements for delete using (is_admin());

create policy "anyone can submit contact message" on contact_messages for insert with check (true);
create policy "admin read contact messages" on contact_messages for select using (is_admin());
create policy "admin update contact messages" on contact_messages for update using (is_admin()) with check (is_admin());
create policy "admin delete contact messages" on contact_messages for delete using (is_admin());

create policy "self read admin profile" on admin_profiles for select using (user_id = auth.uid() or is_super_admin());
create policy "super_admin write admin profiles" on admin_profiles for insert with check (is_super_admin());
create policy "super_admin update admin profiles" on admin_profiles for update using (is_super_admin()) with check (is_super_admin());
create policy "super_admin delete admin profiles" on admin_profiles for delete using (is_super_admin());

insert into storage.buckets (id, name, public)
values
  ('logos', 'logos', true),
  ('images', 'images', true),
  ('news', 'news', true),
  ('events', 'events', true),
  ('team', 'team', true),
  ('partners', 'partners', true),
  ('tsela', 'tsela', true),
  ('gallery', 'gallery', true),
  ('documents', 'documents', true)
on conflict (id) do nothing;

create policy "public read storage" on storage.objects for select
  using (bucket_id in ('logos','images','news','events','team','partners','tsela','gallery','documents'));

create policy "admin write storage" on storage.objects for insert
  with check (
    bucket_id in ('logos','images','news','events','team','partners','tsela','gallery','documents')
    and is_admin()
  );
create policy "admin update storage" on storage.objects for update
  using (
    bucket_id in ('logos','images','news','events','team','partners','tsela','gallery','documents')
    and is_admin()
  );
create policy "admin delete storage" on storage.objects for delete
  using (
    bucket_id in ('logos','images','news','events','team','partners','tsela','gallery','documents')
    and is_admin()
  );

insert into site_settings (organisation_name, tagline, phone_primary, phone_secondary)
values ('NovaRise Africa', 'Empowering Excellence. Inspiring Africa.', '0247892644', '0509228743')
on conflict do nothing;
-- =========================================================
-- TSELA NOMINEE PROFILES
-- =========================================================

create table nominee_profiles (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  edition_label text not null default '2026/2027',
  institution text,
  category text,
  photo_url text,
  background text,
  achievement text,
  experience_skills text,
  professional_interest text,
  future_impact text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_nominee_profiles_slug on nominee_profiles(slug);
create index idx_nominee_profiles_published on nominee_profiles(published, sort_order);

create trigger trg_updated_at before update on nominee_profiles
  for each row execute function set_updated_at();

alter table nominee_profiles enable row level security;

create policy "public read published nominees" on nominee_profiles for select using (published = true or is_admin());
create policy "admin write nominees" on nominee_profiles for insert with check (is_admin());
create policy "admin update nominees" on nominee_profiles for update using (is_admin()) with check (is_admin());
create policy "admin delete nominees" on nominee_profiles for delete using (is_admin());