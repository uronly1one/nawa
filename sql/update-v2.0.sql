-- Nawa v2.0 — Penghitung Sholawat bersama. Jalankan SEKALI di Supabase > SQL Editor.
create table if not exists public.sholawat_total (
  id int primary key default 1 check (id = 1),
  total bigint not null default 0
);
insert into public.sholawat_total (id, total) values (1, 0) on conflict (id) do nothing;

create table if not exists public.sholawat_user (
  user_id uuid primary key references auth.users(id) on delete cascade,
  total bigint not null default 0,
  win_start timestamptz not null default now(),
  win_n int not null default 0
);

alter table public.sholawat_total enable row level security;
alter table public.sholawat_user  enable row level security;

drop policy if exists sholawat_total_read on public.sholawat_total;
create policy sholawat_total_read on public.sholawat_total for select to anon, authenticated using (true);

drop policy if exists sholawat_user_read on public.sholawat_user;
create policy sholawat_user_read on public.sholawat_user for select to authenticated using (auth.uid() = user_id);

-- Tambah hitungan (hanya lewat fungsi ini; maks. 200 per panggilan, 2000 per 10 menit per akun)
create or replace function public.tambah_sholawat(p_n int)
returns json language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  r public.sholawat_user;
  t bigint; mine bigint; ws timestamptz; wn int;
begin
  if uid is null then raise exception 'harus_login'; end if;
  if p_n is null or p_n < 1 or p_n > 200 then raise exception 'jumlah_tidak_valid'; end if;
  insert into public.sholawat_user (user_id) values (uid) on conflict (user_id) do nothing;
  select * into r from public.sholawat_user where user_id = uid for update;
  ws := r.win_start; wn := r.win_n;
  if now() - ws > interval '10 minutes' then ws := now(); wn := 0; end if;
  if wn + p_n > 2000 then raise exception 'terlalu_cepat'; end if;
  update public.sholawat_user set total = total + p_n, win_start = ws, win_n = wn + p_n
    where user_id = uid returning total into mine;
  update public.sholawat_total set total = total + p_n where id = 1 returning total into t;
  return json_build_object('total', t, 'mine', mine);
end $$;

revoke all on function public.tambah_sholawat(int) from public, anon;
grant execute on function public.tambah_sholawat(int) to authenticated;

notify pgrst, 'reload schema';
