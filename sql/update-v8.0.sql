-- Nawa v8.0: masuk dengan Google. Jalankan sekali di Supabase > SQL Editor. Aman diulang.
alter table public.profiles alter column wa drop not null;
alter table public.profiles alter column alamat drop not null;
alter table public.profiles add column if not exists email text;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.raw_user_meta_data ? 'nama' then
    -- jalur lama: akun No. WhatsApp
    insert into public.profiles (id, nama, wa, alamat, email)
    values (new.id, new.raw_user_meta_data->>'nama', new.raw_user_meta_data->>'wa', new.raw_user_meta_data->>'alamat', new.email)
    on conflict (id) do nothing;
  elsif coalesce(new.raw_app_meta_data->>'provider','') = 'google' then
    insert into public.profiles (id, nama, foto_url, email)
    values (
      new.id,
      coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'),''), nullif(trim(new.raw_user_meta_data->>'name'),''), split_part(coalesce(new.email,'sahabat'),'@',1)),
      coalesce(nullif(new.raw_user_meta_data->>'avatar_url',''), nullif(new.raw_user_meta_data->>'picture','')),
      new.email
    ) on conflict (id) do nothing;
  end if;
  return new;
end $$;
