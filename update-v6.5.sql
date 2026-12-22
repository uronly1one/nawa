-- Nawa v6.5: chat otomatis hilang setelah 24 jam. Jalankan sekali di Supabase > SQL Editor.

-- 1) Pesan lebih dari 24 jam tidak bisa dibaca lagi (berlaku langsung)
drop policy if exists chat_read on public.chat;
create policy chat_read on public.chat for select to authenticated
  using (created_at > now() - interval '24 hours');

-- 2) Pesan lama dihapus sungguhan dari database setiap ada pesan baru
create or replace function public.chat_prune() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from public.chat where created_at < now() - interval '24 hours';
  return null;
end $$;
drop trigger if exists chat_prune_trg on public.chat;
create trigger chat_prune_trg after insert on public.chat
  for each statement execute function public.chat_prune();

-- 3) Pembersihan terjadwal tiap jam (kalau pg_cron tersedia; kalau tidak, dilewati saja)
do $$ begin
  create extension if not exists pg_cron;
  perform cron.unschedule('nawa-chat-prune') where exists (select 1 from cron.job where jobname = 'nawa-chat-prune');
  perform cron.schedule('nawa-chat-prune', '0 * * * *', $c$ delete from public.chat where created_at < now() - interval '24 hours' $c$);
exception when others then
  raise notice 'pg_cron tidak aktif; pembersihan tetap jalan lewat pemicu saat ada pesan baru.';
end $$;

-- 4) Bersihkan yang sudah lewat sekarang
delete from public.chat where created_at < now() - interval '24 hours';
