-- Nawa v8.4: tanpa jatah gratis. Admin baru hanya uji coba 24 jam. Masa tenggang 3 hari hanya untuk yang pernah membayar.
alter table public.wilayah add column if not exists berbayar boolean not null default false;
alter table public.wilayah alter column langganan_sampai set default (now() + interval '1 day');

-- Wilayah yang belum pernah membayar: hapus jatah gratis lama (maksimal 24 jam sejak dibuat)
update public.wilayah w
   set langganan_sampai = least(coalesce(w.langganan_sampai, w.created_at + interval '1 day'), w.created_at + interval '1 day')
 where not w.berbayar
   and not exists (select 1 from public.pembayaran p where p.wilayah_id = w.id and p.status = 'settlement');

create or replace function public.wilayah_aktif(p_id uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select w.langganan_sampai + (case when w.berbayar then interval '3 days' else interval '0' end) > now()
                   from public.wilayah w where w.id = p_id), false)
$$;

create or replace function public.aktifkan_langganan(p_order text, p_jumlah int) returns void
language plpgsql security definer set search_path = public as $$
declare p public.pembayaran;
begin
  select * into p from public.pembayaran where order_id = p_order for update;
  if not found or p.status = 'settlement' then return; end if;
  if p.jumlah <> p_jumlah then raise exception 'jumlah tidak cocok'; end if;
  update public.pembayaran set status = 'settlement', paid_at = now() where id = p.id;
  update public.wilayah
     set langganan_sampai = greatest(coalesce(langganan_sampai, now()), now()) + make_interval(days => p.hari),
         berbayar = true
   where id = p.wilayah_id;
end $$;
revoke all on function public.aktifkan_langganan(text, int) from public, anon, authenticated;
