# Mengaktifkan komentar untuk semua pengunjung

1. Buat akun dan project gratis di https://supabase.com
2. Buka **SQL Editor**, tempel kode di bawah, lalu klik **Run** (cukup sekali).

```sql
create table public.comments (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 1 and 32),
  message text not null check (char_length(btrim(message)) between 1 and 500),
  created_at timestamptz not null default now()
);
alter table public.comments enable row level security;
revoke all on public.comments from anon, authenticated;
grant select on public.comments to anon;
grant insert (name, message) on public.comments to anon;
create policy "semua boleh baca" on public.comments for select to anon using (true);
create policy "semua boleh kirim" on public.comments for insert to anon with check (true);
```

3. Salin **Project URL** dan **Publishable key** (atau **anon key**) dari pengaturan project / tombol **Connect**.
4. Tempel keduanya di `js/guestbook-config.js`, lalu upload ke GitHub.

## Penting
- Jangan pernah menaruh **secret** / **service_role** key di website.
- Komentar langsung tampil tanpa diperiksa. Hapus komentar yang tidak pantas lewat **Table Editor > comments**.
- Belum ada anti-spam. Kalau mulai diserbu spam, tambahkan captcha atau moderasi.
- Project gratis Supabase bisa dijeda kalau lama tidak dipakai; aktifkan lagi dari dashboard.
