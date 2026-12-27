-- ============================================================================
-- NaN Hub — Supabase Schema & Row-Level Security (RLS)
-- Dán toàn bộ file này vào: Supabase Dashboard → SQL Editor → Run
-- ============================================================================

-- 1. Bảng hồ sơ tài khoản & phân quyền
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null default '',
  role text not null default 'user' check (role in ('user', 'contributor', 'moderator', 'coordinator', 'admin', 'super_admin', 'owner')),
  is_banned boolean not null default false,
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

-- 2. Bảng lưu trạng thái đồng bộ (localStorage snapshot) của từng tài khoản
create table if not exists public.user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Tự động tạo dòng profiles khi có user đăng ký mới
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)),
    'user'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4. Index duy nhất cho tên đăng nhập (không phân biệt hoa thường) + RPC tra email khi đăng nhập bằng tên
create unique index if not exists profiles_username_unique_idx
  on public.profiles (lower(display_name))
  where display_name <> '';

create or replace function public.lookup_email_by_username(p_username text)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select p.email
  from public.profiles p
  where lower(p.display_name) = lower(trim(p_username))
  limit 1;
$$;

grant execute on function public.lookup_email_by_username(text) to anon, authenticated;

-- 5. Các hàm kiểm tra quyền (tránh đệ quy RLS)
create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'owner' and is_banned = false
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('owner', 'super_admin', 'admin') and is_banned = false
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('owner', 'super_admin', 'admin', 'coordinator') and is_banned = false
  );
$$;

-- 6. Cấp quyền SQL cho role authenticated (bắt buộc trên project Supabase mới; RLS vẫn kiểm soát từng dòng)
grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.user_state to authenticated;

-- 7. Bật Row-Level Security
alter table public.profiles enable row level security;
alter table public.user_state enable row level security;

-- Policies cho profiles
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_update_own_safe" on public.profiles;
create policy "profiles_update_own_safe" on public.profiles
  for update using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
    and is_banned = (select p.is_banned from public.profiles p where p.id = auth.uid())
  );

drop policy if exists "profiles_update_admin" on public.profiles;
create policy "profiles_update_admin" on public.profiles
  for update using (
    public.is_admin() and (role <> 'owner' or public.is_owner())
  )
  with check (
    public.is_admin() and (role <> 'owner' or public.is_owner())
  );

-- Policies cho user_state
drop policy if exists "user_state_select_own_or_admin" on public.user_state;
create policy "user_state_select_own_or_admin" on public.user_state
  for select using (auth.uid() = user_id or public.is_admin());

drop policy if exists "user_state_insert_own" on public.user_state;
create policy "user_state_insert_own" on public.user_state
  for insert with check (
    auth.uid() = user_id
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_banned = true)
  );

drop policy if exists "user_state_update_own" on public.user_state;
create policy "user_state_update_own" on public.user_state
  for update using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_banned = true)
  );

drop policy if exists "user_state_delete_own_or_admin" on public.user_state;
create policy "user_state_delete_own_or_admin" on public.user_state
  for delete using (auth.uid() = user_id or public.is_admin());

-- ============================================================================
-- 8. Bảng thông báo hệ thống (Admin phát tới người dùng)
-- ============================================================================
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  severity text not null default 'info' check (severity in ('info', 'update', 'warn', 'urgent')),
  duration_sec integer not null default 15 check (duration_sec >= 0),
  trigger_type text not null check (trigger_type in ('instant', 'schedule', 'on_open', 'on_subject')),
  trigger_subject text not null default '',
  scheduled_at timestamptz,
  max_shows integer not null default 1 check (max_shows >= 0),
  active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Nếu bảng notifications đã tạo từ trước, chạy thêm 1 dòng:
--   alter table public.notifications add column if not exists severity text not null default 'info' check (severity in ('info', 'update', 'warn', 'urgent'));

grant select on public.notifications to anon, authenticated;
grant insert, update, delete on public.notifications to authenticated;

alter table public.notifications enable row level security;

drop policy if exists "notifications_select_active" on public.notifications;
create policy "notifications_select_active" on public.notifications
  for select using (active = true or public.is_staff());

drop policy if exists "notifications_insert_admin" on public.notifications;
create policy "notifications_insert_admin" on public.notifications
  for insert with check (public.is_staff());

drop policy if exists "notifications_update_admin" on public.notifications;
create policy "notifications_update_admin" on public.notifications
  for update using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "notifications_delete_admin" on public.notifications;
create policy "notifications_delete_admin" on public.notifications
  for delete using (public.is_staff());

-- ============================================================================
-- SAU KHI BẠN TỰ ĐĂNG KÝ TÀI KHOẢN ADMIN TRÊN WEB, chạy 1 dòng dưới đây
-- (thay email của bạn vào):
--
--   update public.profiles set role = 'admin' where email = 'ban@example.com';
--
-- (KHÔNG lưu mật khẩu admin trong code hay GitHub.)
-- ============================================================================
