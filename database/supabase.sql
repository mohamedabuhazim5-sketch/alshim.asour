-- الشيماء Ultra Max Complete | Supabase schema بدون سجل صور
-- شغّل الملف بالكامل من SQL Editor داخل Supabase.
-- لا يوجد أي جدول أو bucket لحفظ الصورة الأصلية أو الصورة الناتجة أو روابط الصور.

create extension if not exists "pgcrypto";

create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  mode text not null default 'ai_only' check (mode in ('ai_only', 'ai', 'local_fallback')),
  preset text,
  image_type text check (image_type in ('portrait', 'product', 'old', 'night', 'general') or image_type is null),
  scale integer,
  preserve_face boolean not null default true,
  face_lock_level text check (face_lock_level in ('strict', 'balanced', 'creative') or face_lock_level is null),
  pro_polish boolean not null default false,
  processing_ms integer,
  result_size text,
  note text not null default 'no_image_history',
  created_at timestamptz not null default now()
);

alter table public.usage_events add column if not exists image_type text;
alter table public.usage_events add column if not exists face_lock_level text;
alter table public.usage_events add column if not exists pro_polish boolean not null default false;

alter table public.usage_events enable row level security;

drop policy if exists "usage_events_public_insert" on public.usage_events;
create policy "usage_events_public_insert"
on public.usage_events
for insert
with check (true);

create index if not exists usage_events_created_at_idx on public.usage_events(created_at desc);
create index if not exists usage_events_mode_idx on public.usage_events(mode);
create index if not exists usage_events_image_type_idx on public.usage_events(image_type);
create index if not exists usage_events_preset_idx on public.usage_events(preset);

-- تأكيد الخصوصية:
-- لا تنشئ Storage Bucket للصور.
-- لا تضف أعمدة original_url / result_url / storage_path.
-- لا تحفظ base64 أو روابط صور داخل أي جدول.
