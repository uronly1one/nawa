-- =====================================================================
-- Nawa v8.22 — HISABI: pembayaran sementara lewat QRIS (sebelum Midtrans live)
-- Anggota menekan "Saya sudah bayar" -> tercatat MENUNGGU -> admin mengonfirmasi.
-- Jalankan SEKALI di Supabase Nawa -> SQL Editor. Aman dijalankan ulang.
-- =====================================================================

-- Anggota melapor sudah membayar lewat QRIS (status: menunggu konfirmasi admin)
create or replace function public.hisabi_lapor(p_jenis text, p_nominal int default null) returns text
language plpgsql security definer set search_path = public as $$
declare per text := public.hisabi_periode(); n int; oid text;
begin
  if auth.uid() is null or not exists (select 1 from public.hisabi_members where user_id = auth.uid()) then
    raise exception 'Isi data diri anggota dulu';
  end if;
  if p_jenis = 'iuran' then
    select iuran_nominal into n from public.hisabi_settings where id = 1;
    if exists (select 1 from public.hisabi_payments where user_id = auth.uid() and jenis = 'iuran' and periode = per and status in ('settlement', 'menunggu')) then
      raise exception 'Iuran bulan ini sudah lunas atau sedang menunggu konfirmasi';
    end if;
  elsif p_jenis = 'donasi' then
    n := p_nominal;
    if coalesce(n, 0) < 10000 or n > 50000000 then raise exception 'Nominal donasi tidak valid'; end if;
    if (select count(*) from public.hisabi_payments where user_id = auth.uid() and jenis = 'donasi' and status = 'menunggu') >= 5 then
      raise exception 'Masih ada donasi yang menunggu konfirmasi';
    end if;
  else
    raise exception 'Jenis tidak dikenal';
  end if;
  oid := 'HQ-' || replace(gen_random_uuid()::text, '-', '');
  insert into public.hisabi_payments(order_id, user_id, jenis, periode, nominal, total_bayar, metode, status)
  values (oid, auth.uid(), p_jenis, per, n, n, 'qris', 'menunggu');
  return oid;
end $$;

-- Info status menunggu: untuk anggota (punya sendiri) dan admin (semua)
create or replace function public.hisabi_menunggu_info() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare per text := public.hisabi_periode();
begin
  return jsonb_build_object(
    'saya_iuran', exists (select 1 from public.hisabi_payments where user_id = auth.uid() and jenis = 'iuran' and periode = per and status = 'menunggu'),
    'saya_donasi', (select count(*) from public.hisabi_payments where user_id = auth.uid() and jenis = 'donasi' and status = 'menunggu'),
    'semua', case when public.hisabi_is_admin() then (select count(*) from public.hisabi_payments where status = 'menunggu') else 0 end
  );
end $$;

-- Admin: daftar yang menunggu
create or replace function public.hisabi_menunggu() returns table (order_id text, nama text, asal text, jenis text, nominal int, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.hisabi_is_admin() then return; end if;
  return query
    select p.order_id, m.nama, m.asal, p.jenis, p.nominal, p.created_at
    from public.hisabi_payments p left join public.hisabi_members m on m.user_id = p.user_id
    where p.status = 'menunggu' order by p.created_at;
end $$;

-- Admin: konfirmasi sudah masuk / tolak
create or replace function public.hisabi_konfirmasi(p_order text, p_terima boolean default true) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.hisabi_is_admin() then raise exception 'Hanya admin'; end if;
  if not exists (select 1 from public.hisabi_payments where order_id = p_order and status = 'menunggu') then
    raise exception 'Data tidak ditemukan atau sudah diproses';
  end if;
  if p_terima then
    begin
      update public.hisabi_payments set status = 'settlement', paid_at = now() where order_id = p_order and status = 'menunggu';
    exception when unique_violation then
      raise exception 'Iuran anggota ini untuk bulan tersebut sudah lunas';
    end;
  else
    update public.hisabi_payments set status = 'ditolak' where order_id = p_order and status = 'menunggu';
  end if;
end $$;

-- Anggota: batalkan laporan sendiri yang masih menunggu
create or replace function public.hisabi_batal(p_order text) returns void
language sql security definer set search_path = public as $$
  update public.hisabi_payments set status = 'dibatalkan' where order_id = p_order and user_id = auth.uid() and status = 'menunggu'
$$;

revoke all on function public.hisabi_lapor(text, int) from public, anon;
revoke all on function public.hisabi_menunggu_info() from public, anon;
revoke all on function public.hisabi_menunggu() from public, anon;
revoke all on function public.hisabi_konfirmasi(text, boolean) from public, anon;
revoke all on function public.hisabi_batal(text) from public, anon;
grant execute on function public.hisabi_lapor(text, int) to authenticated;
grant execute on function public.hisabi_menunggu_info() to authenticated;
grant execute on function public.hisabi_menunggu() to authenticated;
grant execute on function public.hisabi_konfirmasi(text, boolean) to authenticated;
grant execute on function public.hisabi_batal(text) to authenticated;
