-- Nawa v8.8: Bobo Store pindah ke Supabase Nawa (tabel berawalan bobo_). Jalankan SATU KALI di Supabase > SQL Editor.
-- Aman dijalankan ulang. Tidak menyentuh tabel Nawa yang sudah ada.

create table if not exists public.bobo_profiles(
  id uuid primary key references auth.users on delete cascade,
  name text not null, ktp_address text not null, ship_address text not null, wa text not null, photo text not null);
create table if not exists public.bobo_admins(id uuid primary key references auth.users on delete cascade);
create table if not exists public.bobo_products(
  id bigint generated always as identity primary key,
  name text not null, price int not null check(price>=0), available boolean not null default true,
  category text, color text, image text, active boolean default true, created_at timestamptz default now());
create table if not exists public.bobo_settings(id int primary key, delivery boolean not null default false, cats jsonb, ad jsonb);
insert into public.bobo_settings(id,delivery) values(1,false) on conflict (id) do nothing;
create table if not exists public.bobo_orders(
  id bigint generated always as identity primary key,
  user_id uuid references public.bobo_profiles, items jsonb, total int,
  method text check(method in('pickup','delivery')), pay text check(pay in('cod','qris')),
  status text default 'baru', proof text, note text, code text,
  due timestamptz default now()+interval '24 hours', created_at timestamptz default now());
create table if not exists public.bobo_reviews(
  order_id bigint primary key references public.bobo_orders, user_id uuid default auth.uid(),
  rating int check(rating between 1 and 3), note text, created_at timestamptz default now());

create or replace function public.bobo_is_admin() returns boolean language sql security definer set search_path=public as
$$select exists(select 1 from public.bobo_admins where id=auth.uid())$$;

alter table public.bobo_profiles enable row level security;
alter table public.bobo_admins enable row level security;
alter table public.bobo_products enable row level security;
alter table public.bobo_settings enable row level security;
alter table public.bobo_orders enable row level security;
alter table public.bobo_reviews enable row level security;

drop policy if exists bobo_pr_sel on public.bobo_profiles;
create policy bobo_pr_sel on public.bobo_profiles for select using(id=auth.uid() or public.bobo_is_admin());
drop policy if exists bobo_pr_ins on public.bobo_profiles;
create policy bobo_pr_ins on public.bobo_profiles for insert with check(id=auth.uid());
drop policy if exists bobo_pd_sel on public.bobo_products;
create policy bobo_pd_sel on public.bobo_products for select using(true);
drop policy if exists bobo_pd_all on public.bobo_products;
create policy bobo_pd_all on public.bobo_products for all using(public.bobo_is_admin()) with check(public.bobo_is_admin());
drop policy if exists bobo_st_sel on public.bobo_settings;
create policy bobo_st_sel on public.bobo_settings for select using(true);
drop policy if exists bobo_st_upd on public.bobo_settings;
create policy bobo_st_upd on public.bobo_settings for update using(public.bobo_is_admin());
drop policy if exists bobo_od_sel on public.bobo_orders;
create policy bobo_od_sel on public.bobo_orders for select using(user_id=auth.uid() or public.bobo_is_admin());
drop policy if exists bobo_od_upd on public.bobo_orders;
create policy bobo_od_upd on public.bobo_orders for update using(public.bobo_is_admin());
drop policy if exists bobo_rv_sel on public.bobo_reviews;
create policy bobo_rv_sel on public.bobo_reviews for select using(user_id=auth.uid() or public.bobo_is_admin());
drop policy if exists bobo_rv_ins on public.bobo_reviews;
create policy bobo_rv_ins on public.bobo_reviews for insert with check(user_id=auth.uid() and exists(select 1 from public.bobo_orders o where o.id=order_id and o.user_id=auth.uid() and o.status='selesai'));

create or replace function public.bobo_place_order(cart jsonb,p_method text,p_pay text) returns bigint language plpgsql security definer set search_path=public as $$
declare k text;v text;p public.bobo_products;n int;t int:=0;l jsonb:='[]';o bigint;
begin
 if auth.uid() is null then raise exception 'Login dulu';end if;
 if not exists(select 1 from public.bobo_profiles where id=auth.uid()) then raise exception 'Lengkapi data toko dulu';end if;
 if p_method='delivery' and not(select delivery from public.bobo_settings where id=1) then raise exception 'Delivery belum tersedia';end if;
 for k,v in select * from jsonb_each_text(cart) loop
  n:=v::int;if n<1 then raise exception 'Jumlah tidak valid';end if;
  select * into p from public.bobo_products where id=k::bigint and active and available;
  if not found then raise exception 'Ada barang yang habis';end if;
  t:=t+p.price*n;l:=l||jsonb_build_object('id',p.id,'name',p.name,'qty',n,'price',p.price);
 end loop;
 if t=0 then raise exception 'Keranjang kosong';end if;
 insert into public.bobo_orders(user_id,items,total,method,pay,status) values(auth.uid(),l,t,p_method,p_pay,case p_pay when 'qris' then 'menunggu bukti' else 'baru' end) returning id into o;return o;
end$$;

create or replace function public.bobo_place_service(kind text,num text,nominal int,p_pay text) returns bigint language plpgsql security definer set search_path=public as $$
declare o bigint;label text;
begin
 if auth.uid() is null then raise exception 'Login dulu';end if;
 if not exists(select 1 from public.bobo_profiles where id=auth.uid()) then raise exception 'Lengkapi data toko dulu';end if;
 if kind='pulsa' and num ~ '^08[0-9]{7,12}$' and nominal between 5000 and 100000 and nominal%5000=0 then label:='Pulsa';
 elsif kind='token' and num ~ '^[0-9]{11,13}$' and nominal in(20000,50000,100000,200000,500000) then label:='Token PLN';
 else raise exception 'Nomor atau nominal tidak valid';end if;
 insert into public.bobo_orders(user_id,items,total,method,pay,status) values(auth.uid(),jsonb_build_array(jsonb_build_object('name',label||' '||nominal||' ('||num||')','qty',1,'price',nominal+2000,'service',kind)),nominal+2000,'pickup',p_pay,case p_pay when 'qris' then 'menunggu bukti' else 'baru' end) returning id into o;
 return o;
end$$;

create or replace function public.bobo_expire_orders() returns void language sql security definer set search_path=public as
$$update public.bobo_orders set status='batal' where status='menunggu bukti' and due<now()$$;

create or replace function public.bobo_upload_proof(oid bigint,img text) returns void language plpgsql security definer set search_path=public as $$begin
 if img !~ '^data:image/(jpeg|png);base64,' or length(img)>2000000 then raise exception 'File tidak valid';end if;
 update public.bobo_orders set proof=img,status='menunggu persetujuan' where id=oid and user_id=auth.uid() and status='menunggu bukti' and due>now();
 if not found then raise exception 'Pesanan tidak bisa diupload';end if;end$$;

create or replace function public.bobo_popular() returns table(id bigint,n bigint) language sql security definer set search_path=public as
$$select (i->>'id')::bigint,sum((i->>'qty')::int) from public.bobo_orders,jsonb_array_elements(items) i where status<>'batal' and i->>'id' is not null group by 1$$;

-- Penyimpanan foto produk
insert into storage.buckets(id,name,public) values('bobo-products','bobo-products',true) on conflict (id) do nothing;
drop policy if exists bobo_foto_ins on storage.objects;
create policy bobo_foto_ins on storage.objects for insert with check(bucket_id='bobo-products' and public.bobo_is_admin());

-- Izin akses (RLS di atas tetap membatasi baris yang boleh dibuka)
grant select on public.bobo_products,public.bobo_settings to anon,authenticated;
grant insert,update,delete on public.bobo_products to authenticated;
grant update on public.bobo_settings to authenticated;
grant select,insert on public.bobo_profiles to authenticated;
grant select,update on public.bobo_orders to authenticated;
grant select,insert on public.bobo_reviews to authenticated;
grant execute on function public.bobo_is_admin() to anon,authenticated;
grant execute on function public.bobo_place_order(jsonb,text,text),public.bobo_place_service(text,text,int,text),public.bobo_expire_orders(),public.bobo_upload_proof(bigint,text),public.bobo_popular() to authenticated;

-- JADI ADMIN TOKO: ganti emailnya dengan Gmail yang kamu pakai login di Nawa, hapus tanda -- di depan, lalu Run.
-- insert into public.bobo_admins select id from auth.users where email='emailmu@gmail.com' on conflict do nothing;
