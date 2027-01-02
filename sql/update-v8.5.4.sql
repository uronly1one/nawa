-- Lantun: lagu & cover di server. Jalankan sekali di Supabase > SQL Editor.
create table if not exists public.lantun (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 1 and 150),
  audio_path text not null,
  cover_path text,
  created_at timestamptz not null default now()
);
alter table public.lantun enable row level security;
drop policy if exists "baca lantun" on public.lantun;
create policy "baca lantun" on public.lantun for select using (true);
drop policy if exists "admin kelola lantun" on public.lantun;
create policy "admin kelola lantun" on public.lantun for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.lantun to anon, authenticated;
grant insert, update, delete on public.lantun to authenticated;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lantun', 'lantun', true, 20971520, array['audio/*','image/*']) on conflict (id) do nothing;
drop policy if exists "admin kelola file lantun" on storage.objects;
create policy "admin kelola file lantun" on storage.objects for all to authenticated
  using (bucket_id = 'lantun' and public.is_admin()) with check (bucket_id = 'lantun' and public.is_admin());
