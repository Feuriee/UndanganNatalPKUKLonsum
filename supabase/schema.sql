-- Jalankan script ini di Supabase Dashboard -> SQL Editor

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  unit text not null,
  status text not null check (status in ('hadir', 'tidak_hadir')),
  guests integer not null default 1,
  comment text not null,
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.rsvps enable row level security;

-- Berikan hak tabel; RLS tetap membatasi baris yang dapat dibaca/ditulis.
grant select, insert on table public.rsvps to anon;

-- Izinkan semua tamu membaca daftar kehadiran & ucapan
create policy "Allow public read rsvps"
  on public.rsvps
  for select
  to anon
  using (true);

-- Izinkan semua tamu mengirim konfirmasi kehadiran & ucapan
create policy "Allow public insert rsvps"
  on public.rsvps
  for insert
  to anon
  with check (true);
