-- =====================================================================
-- NAWA · UPDATE v7.5 (Isi otomatis: simpanan saran acara per wilayah)
-- Jalankan SEKALI di Supabase > SQL Editor. Aman diulang. Tidak berisi rahasia.
-- =====================================================================
create table if not exists public.agenda_ai_cache (
  key text primary key,
  wilayah text not null,
  negara text,
  items jsonb not null default '[]'::jsonb,
  fetched_at timestamptz not null default now()
);
create table if not exists public.agenda_ai_log (
  id bigint generated always as identity primary key,
  user_id uuid,
  key text,
  at timestamptz not null default now()
);
create index if not exists agenda_ai_log_at on public.agenda_ai_log (at);

-- Hanya edge function (service role) yang boleh membaca/menulis tabel ini
alter table public.agenda_ai_cache enable row level security;
alter table public.agenda_ai_log enable row level security;

notify pgrst, 'reload schema';
