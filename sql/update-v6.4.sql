-- Nawa v6.4: fitur Chat (Komunitas). Jalankan sekali di Supabase > SQL Editor.
create table if not exists public.chat (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nama       text not null,
  foto_url   text,
  tema       text,
  isi        text not null check (char_length(isi) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists chat_created_idx on public.chat (created_at desc);

alter table public.chat enable row level security;

-- semua yang sudah login boleh membaca & menulis; hapus: pemilik pesan atau admin
drop policy if exists chat_read on public.chat;
create policy chat_read on public.chat for select to authenticated using (true);
drop policy if exists chat_write on public.chat;
create policy chat_write on public.chat for insert to authenticated with check (user_id = auth.uid());
drop policy if exists chat_del on public.chat;
create policy chat_del on public.chat for delete to authenticated using (user_id = auth.uid() or public.is_admin());

-- siaran langsung (realtime)
do $$ begin
  alter publication supabase_realtime add table public.chat;
exception when duplicate_object then null; end $$;
