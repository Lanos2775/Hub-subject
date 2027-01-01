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
  version integer not null default 1,
  updated_at timestamptz not null default now()
);

-- Nâng cấp schema cũ (idempotent): thêm cột version cho optimistic locking
alter table public.user_state add column if not exists version integer not null default 1;

-- 2b. Bảng đồng bộ tách theo từng môn (giảm payload & giảm xung đột giữa các môn)
create table if not exists public.user_state_by_subject (
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id text not null check (length(trim(subject_id)) > 0 and length(subject_id) <= 64),
  data jsonb not null default '{}'::jsonb,
  version integer not null default 1,
  updated_at timestamptz not null default now(),
  primary key (user_id, subject_id)
);

create index if not exists user_state_by_subject_user_idx
  on public.user_state_by_subject (user_id);

-- Trigger tự tăng version khi update user_state (nếu client không gửi version mới)
create or replace function public.bump_state_version()
returns trigger
language plpgsql
as $$
begin
  if new.version is null or new.version <= old.version then
    new.version := old.version + 1;
  end if;
  new.updated_at := coalesce(new.updated_at, now());
  return new;
end;
$$;

drop trigger if exists trg_user_state_version on public.user_state;
create trigger trg_user_state_version
  before update on public.user_state
  for each row execute function public.bump_state_version();

drop trigger if exists trg_user_state_subj_version on public.user_state_by_subject;
create trigger trg_user_state_subj_version
  before update on public.user_state_by_subject
  for each row execute function public.bump_state_version();

-- 3. Chỉ tạo dòng profiles SAU KHI user đã xác minh email (chống tài khoản rác / spam chưa xác minh)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email_confirmed_at is null then
    return new;
  end if;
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

drop trigger if exists on_auth_user_confirmed on auth.users;
create trigger on_auth_user_confirmed
  after update of email_confirmed_at on auth.users
  for each row
  when (old.email_confirmed_at is null and new.email_confirmed_at is not null)
  execute function public.handle_new_user();

-- 4. Index duy nhất cho tên đăng nhập (không phân biệt hoa thường) + RPC tra email khi đăng nhập bằng tên
create unique index if not exists profiles_username_unique_idx
  on public.profiles (lower(display_name))
  where display_name <> '';

-- LƯU Ý BẢO MẬT: RPC này cho phép anon tra email từ username để giữ tính năng đăng nhập bằng tên.
-- Để chống dò quét email (enumeration) khi mở rộng, nên chuyển sang đăng nhập email/OAuth
-- hoặc bọc RPC qua Edge Function có rate limiting (Cloudflare Turnstile / IP limit).
create or replace function public.lookup_email_by_username(p_username text)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select p.email
  from public.profiles p
  where length(trim(coalesce(p_username, ''))) >= 2
    and lower(p.display_name) = lower(trim(p_username))
  limit 1;
$$;

grant execute on function public.lookup_email_by_username(text) to anon, authenticated;

-- 5. Các hàm kiểm tra quyền & cấp bậc (tránh đệ quy RLS)
create or replace function public.role_level(p_role text)
returns integer
language sql
immutable
as $$
  select case p_role
    when 'owner' then 8
    when 'super_admin' then 7
    when 'admin' then 6
    when 'coordinator' then 5
    when 'moderator' then 4
    when 'contributor' then 3
    when 'user' then 2
    else 1
  end;
$$;

create or replace function public.my_role_level()
returns integer
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select public.role_level(p.role)
    from public.profiles p
    where p.id = auth.uid() and p.is_banned = false
  ), 0);
$$;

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
    where id = auth.uid() and role in ('owner', 'super_admin') and is_banned = false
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
    where id = auth.uid() and role in ('owner', 'super_admin', 'admin') and is_banned = false
  );
$$;

-- 6. Cấp quyền SQL cho role authenticated (bắt buộc trên project Supabase mới; RLS vẫn kiểm soát từng dòng)
grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.user_state to authenticated;
grant select, insert, update, delete on public.user_state_by_subject to authenticated;

-- 7. Bật Row-Level Security
alter table public.profiles enable row level security;
alter table public.user_state enable row level security;
alter table public.user_state_by_subject enable row level security;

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

-- Siết chặt quyền admin: không cho phép admin tự nâng quyền ngang/cao hơn bản thân
drop policy if exists "profiles_update_admin" on public.profiles;
create policy "profiles_update_admin" on public.profiles
  for update using (
    public.is_owner()
    or (public.is_admin() and public.role_level(role) < public.my_role_level())
  )
  with check (
    public.is_owner()
    or (public.is_admin() and public.role_level(role) < public.my_role_level())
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

-- Policies cho user_state_by_subject
drop policy if exists "user_state_subj_select_own_or_admin" on public.user_state_by_subject;
create policy "user_state_subj_select_own_or_admin" on public.user_state_by_subject
  for select using (auth.uid() = user_id or public.is_admin());

drop policy if exists "user_state_subj_insert_own" on public.user_state_by_subject;
create policy "user_state_subj_insert_own" on public.user_state_by_subject
  for insert with check (
    auth.uid() = user_id
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_banned = true)
  );

drop policy if exists "user_state_subj_update_own" on public.user_state_by_subject;
create policy "user_state_subj_update_own" on public.user_state_by_subject
  for update using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_banned = true)
  );

drop policy if exists "user_state_subj_delete_own_or_admin" on public.user_state_by_subject;
create policy "user_state_subj_delete_own_or_admin" on public.user_state_by_subject
  for delete using (auth.uid() = user_id or public.is_admin());

-- Bật Realtime cho user_state & user_state_by_subject để đồng bộ tức thì giữa các thiết bị
do $$
begin
  alter publication supabase_realtime add table public.user_state;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.user_state_by_subject;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.profiles;
exception when duplicate_object then null;
end $$;

-- ============================================================================
-- 7b. Bảng cấu hình phân quyền động theo rank & ẩn/khóa từng môn
-- ============================================================================
create table if not exists public.hub_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

grant select on public.hub_settings to anon, authenticated;
grant insert, update, delete on public.hub_settings to authenticated;

alter table public.hub_settings enable row level security;

drop policy if exists "hub_settings_select_all" on public.hub_settings;
create policy "hub_settings_select_all" on public.hub_settings
  for select using (true);

drop policy if exists "hub_settings_write_admin" on public.hub_settings;
create policy "hub_settings_write_admin" on public.hub_settings
  for all using (public.is_admin())
  with check (public.is_admin());

do $$
begin
  alter publication supabase_realtime add table public.hub_settings;
exception when duplicate_object then null;
end $$;

-- ============================================================================
-- 8. Bảng thông báo hệ thống (Admin phát tới người dùng)
-- ============================================================================
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  severity text not null default 'info' check (severity in ('info', 'update', 'warn', 'urgent')),
  target_type text not null default 'all' check (target_type in ('all', 'selected')),
  target_users uuid[] not null default '{}',
  replayed_at timestamptz,
  duration_sec integer not null default 15 check (duration_sec >= 0),
  trigger_type text not null check (trigger_type in ('instant', 'schedule', 'on_open', 'on_subject')),
  trigger_subject text not null default '',
  scheduled_at timestamptz,
  max_shows integer not null default 1 check (max_shows >= 0),
  active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Nếu bảng notifications đã tạo từ trước, chạy thêm các dòng sau trong 1 query mới:
--   alter table public.notifications add column if not exists severity text not null default 'info' check (severity in ('info', 'update', 'warn', 'urgent'));
--   alter table public.notifications add column if not exists target_type text not null default 'all' check (target_type in ('all', 'selected'));
--   alter table public.notifications add column if not exists target_users uuid[] not null default '{}';
--   alter table public.notifications add column if not exists replayed_at timestamptz;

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
-- 9. Hệ thống Chat (Nhắn riêng & Chat nhóm kiểu Messenger)
-- ============================================================================
-- Cần drop trước vì bổ sung cột avatar_url, avatar_frame
drop function if exists public.list_chat_users();
create or replace function public.list_chat_users()
returns table (
  id uuid,
  display_name text,
  role text,
  last_seen timestamptz,
  is_banned boolean,
  avatar_url text,
  avatar_frame text
)
language sql
stable
security definer
set search_path = public
as $$
  select p.id, p.display_name, p.role, p.last_seen, p.is_banned, p.avatar_url, p.avatar_frame
  from public.profiles p
  where auth.uid() is not null
    and not exists (select 1 from public.profiles me where me.id = auth.uid() and me.is_banned = true)
  order by lower(coalesce(p.display_name, ''));
$$;

grant execute on function public.list_chat_users() to authenticated;

create table if not exists public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('direct', 'group')),
  title text not null default '',
  created_by uuid references auth.users(id) on delete set null,
  last_message_preview text not null default '',
  last_message_at timestamptz,
  last_message_sender uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Nâng cấp bảng chat_conversations cũ (idempotent)
alter table public.chat_conversations add column if not exists last_message_preview text not null default '';
alter table public.chat_conversations add column if not exists last_message_at timestamptz;
alter table public.chat_conversations add column if not exists last_message_sender uuid references auth.users(id) on delete set null;

create table if not exists public.chat_members (
  conversation_id uuid not null references public.chat_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  last_read_at timestamptz not null default now(),
  primary key (conversation_id, user_id)
);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.chat_conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (length(trim(body)) > 0 and length(body) <= 2000),
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_conv_created_idx
  on public.chat_messages (conversation_id, created_at desc);

create index if not exists chat_members_user_idx
  on public.chat_members (user_id);

create or replace function public.is_chat_member(p_conv_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.chat_members
    where conversation_id = p_conv_id and user_id = auth.uid()
  );
$$;

grant execute on function public.is_chat_member(uuid) to authenticated;

create or replace function public.get_or_create_direct_chat(p_other_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_me uuid := auth.uid();
  v_conv uuid;
begin
  if v_me is null or p_other_id is null or v_me = p_other_id then
    raise exception 'Invalid direct chat participant';
  end if;
  select c.id into v_conv
  from public.chat_conversations c
  join public.chat_members m1 on m1.conversation_id = c.id and m1.user_id = v_me
  join public.chat_members m2 on m2.conversation_id = c.id and m2.user_id = p_other_id
  where c.kind = 'direct'
  limit 1;
  if v_conv is not null then
    return v_conv;
  end if;
  insert into public.chat_conversations (kind, title, created_by)
  values ('direct', '', v_me)
  returning id into v_conv;
  insert into public.chat_members (conversation_id, user_id)
  values (v_conv, v_me), (v_conv, p_other_id)
  on conflict do nothing;
  return v_conv;
end;
$$;

grant execute on function public.get_or_create_direct_chat(uuid) to authenticated;

create or replace function public.create_group_chat(p_title text, p_member_ids uuid[])
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_me uuid := auth.uid();
  v_conv uuid;
  v_uid uuid;
begin
  if v_me is null then
    raise exception 'Not authenticated';
  end if;
  insert into public.chat_conversations (kind, title, created_by)
  values ('group', coalesce(nullif(trim(p_title), ''), 'Nhóm Chat'), v_me)
  returning id into v_conv;
  insert into public.chat_members (conversation_id, user_id)
  values (v_conv, v_me)
  on conflict do nothing;
  if p_member_ids is not null then
    foreach v_uid in array p_member_ids loop
      if v_uid is not null and v_uid <> v_me then
        insert into public.chat_members (conversation_id, user_id)
        values (v_conv, v_uid)
        on conflict do nothing;
      end if;
    end loop;
  end if;
  return v_conv;
end;
$$;

grant execute on function public.create_group_chat(text, uuid[]) to authenticated;

create or replace function public.touch_chat_conversation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.chat_conversations
  set
    updated_at = now(),
    last_message_preview = left(new.body, 140),
    last_message_at = new.created_at,
    last_message_sender = new.sender_id
  where id = new.conversation_id;
  return new;
end;
$$;

drop trigger if exists on_chat_message_created on public.chat_messages;
create trigger on_chat_message_created
  after insert on public.chat_messages
  for each row execute function public.touch_chat_conversation();

-- Backfill preview cho các cuộc trò chuyện cũ chưa có last_message_at (idempotent)
update public.chat_conversations c
set
  last_message_preview = left(m.body, 140),
  last_message_at = m.created_at,
  last_message_sender = m.sender_id
from (
  select distinct on (conversation_id) conversation_id, body, created_at, sender_id
  from public.chat_messages
  order by conversation_id, created_at desc
) m
where c.id = m.conversation_id and c.last_message_at is null;

grant select, insert, update on public.chat_conversations to authenticated;
grant select, insert, update, delete on public.chat_members to authenticated;
grant select, insert on public.chat_messages to authenticated;

alter table public.chat_conversations enable row level security;
alter table public.chat_members enable row level security;
alter table public.chat_messages enable row level security;

drop policy if exists "chat_conv_select_member" on public.chat_conversations;
create policy "chat_conv_select_member" on public.chat_conversations
  for select using (public.is_chat_member(id));

drop policy if exists "chat_conv_insert_auth" on public.chat_conversations;
create policy "chat_conv_insert_auth" on public.chat_conversations
  for insert with check (
    auth.uid() = created_by
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_banned = true)
  );

-- Không cho phép đổi kind (direct <-> group) hoặc sửa khi đã bị khóa
drop policy if exists "chat_conv_update_member" on public.chat_conversations;
create policy "chat_conv_update_member" on public.chat_conversations
  for update using (public.is_chat_member(id))
  with check (
    public.is_chat_member(id)
    and kind = (select c.kind from public.chat_conversations c where c.id = chat_conversations.id)
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_banned = true)
  );

drop policy if exists "chat_members_select_member" on public.chat_members;
create policy "chat_members_select_member" on public.chat_members
  for select using (public.is_chat_member(conversation_id));

drop policy if exists "chat_members_update_own" on public.chat_members;
create policy "chat_members_update_own" on public.chat_members
  for update using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "chat_members_delete_own" on public.chat_members;
create policy "chat_members_delete_own" on public.chat_members
  for delete using (user_id = auth.uid());

-- Chỉ cho thêm thành viên vào phòng kind = 'group', chặn chèn người thứ 3 vào phòng direct
drop policy if exists "chat_members_insert_group_member" on public.chat_members;
create policy "chat_members_insert_group_member" on public.chat_members
  for insert with check (
    public.is_chat_member(conversation_id)
    and exists (select 1 from public.chat_conversations c where c.id = conversation_id and c.kind = 'group')
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_banned = true)
  );

drop policy if exists "chat_messages_select_member" on public.chat_messages;
create policy "chat_messages_select_member" on public.chat_messages
  for select using (public.is_chat_member(conversation_id));

drop policy if exists "chat_messages_insert_member" on public.chat_messages;
create policy "chat_messages_insert_member" on public.chat_messages
  for insert with check (
    sender_id = auth.uid()
    and public.is_chat_member(conversation_id)
    and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_banned = true)
  );

do $$
begin
  alter publication supabase_realtime add table public.chat_messages;
exception when duplicate_object then null;
end $$;

-- ==========================================================================
-- 10. HỆ THỐNG AVATAR (preset có sẵn + tự upload lên Supabase Storage)
-- ==========================================================================
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists avatar_frame text;
alter table public.profiles add column if not exists bio text not null default '';

-- Bucket public lưu ảnh avatar tự upload: avatars/<user_id>.webp
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do update set public = true;

drop policy if exists "avatars_public_read" on storage.objects;
create policy "avatars_public_read" on storage.objects
  for select using (bucket_id = 'avatars');

drop policy if exists "avatars_owner_insert" on storage.objects;
create policy "avatars_owner_insert" on storage.objects
  for insert with check (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and name = (auth.uid()::text || '.webp')
  );

drop policy if exists "avatars_owner_update" on storage.objects;
create policy "avatars_owner_update" on storage.objects
  for update using (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and name = (auth.uid()::text || '.webp')
  ) with check (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and name = (auth.uid()::text || '.webp')
  );

drop policy if exists "avatars_owner_delete" on storage.objects;
create policy "avatars_owner_delete" on storage.objects
  for delete using (
    bucket_id = 'avatars'
    and auth.uid() is not null
    and name = (auth.uid()::text || '.webp')
  );


