-- HISABI: tahun masuk & tahun keluar anggota. Jalankan di Supabase > SQL Editor (aman diulang).
alter table public.hisabi_members add column if not exists tahun_masuk int check (tahun_masuk between 1980 and 2100);
alter table public.hisabi_members add column if not exists tahun_keluar int check (tahun_keluar between 1980 and 2100);
-- Anggota bukan santri/alumni tampil sebagai 'Hamba Allah' (anggota lama tetap dengan nama).
alter table public.hisabi_members add column if not exists santri boolean not null default true;

create or replace function public.hisabi_anggota() returns table (user_id uuid, nama text, asal text, gender text, domisili text, wa text, lunas boolean, paid_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
declare per text := public.hisabi_periode(); adm boolean := public.hisabi_is_admin();
begin
  if not public.hisabi_is_member() then return; end if;
  return query
    select m.user_id, case when m.santri is false and not adm then 'Hamba Allah' else m.nama end, m.asal, m.gender,
           case when adm then m.domisili end, case when adm then m.wa end,
           (p.order_id is not null), p.paid_at
    from public.hisabi_members m
    left join public.hisabi_payments p on p.user_id = m.user_id and p.jenis = 'iuran' and p.periode = per and p.status = 'settlement'
    order by 2;
end $$;

-- Riwayat pembukuan (pembayaran lunas + catatan admin)
create or replace function public.hisabi_riwayat(p_limit int default 150) returns table (id text, tgl timestamptz, jenis text, dana text, nominal int, ket text, nama text, asal text, metode text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.hisabi_is_member() then return; end if;
  return query
    select * from (
      select p.order_id, p.paid_at, p.jenis, p.jenis, p.nominal, null::text, case when m.santri is false then 'Hamba Allah' else m.nama end, m.asal, p.metode
      from public.hisabi_payments p left join public.hisabi_members m on m.user_id = p.user_id where p.status = 'settlement'
      union all
      select 'L' || l.id, l.tgl::timestamptz, l.jenis, l.dana, l.nominal, l.ket, null::text, null::text, 'catatan'
      from public.hisabi_ledger l
    ) u(id, tgl, jenis, dana, nominal, ket, nama, asal, metode)
    order by u.tgl desc nulls last limit least(greatest(coalesce(p_limit, 150), 1), 500);
end $$;

