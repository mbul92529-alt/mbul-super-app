# MBUL SUPER APP — Starter v0.1.0

Fondasi awal super app: dashboard responsif, pencarian layanan, navigasi modul, favorit lokal, profil demo, PWA manifest, API health check, dan contoh API marketplace yang terhubung ke MongoDB.

## 1. Kebutuhan
- Node.js 20 LTS atau lebih baru
- npm
- Akun MongoDB Atlas (opsional untuk menjalankan dashboard demo; wajib untuk API database)

## 2. Jalankan di komputer
```bash
npm install
cp .env.example .env.local
npm run dev
```
Buka http://localhost:3000

Di Windows PowerShell, salin file env dengan:
```powershell
Copy-Item .env.example .env.local
```

## 3. Hubungkan MongoDB Atlas
1. Buat database cluster di MongoDB Atlas.
2. Buat Database User dan password.
3. Pada Network Access, izinkan IP komputer/server Anda. Untuk produksi, batasi ke IP yang diperlukan; jangan biarkan akses terbuka tanpa alasan.
4. Ambil connection string dari tombol Connect > Drivers.
5. Masukkan connection string ke `MONGODB_URI` pada `.env.local`.
6. Isi `MONGODB_DB=mbul_super_app`.
7. Restart server.

Jangan pernah memasukkan URI MongoDB ke file frontend, GitHub, atau variabel `NEXT_PUBLIC_`.

## 4. API yang tersedia
- `GET /api/health` — memeriksa koneksi database.
- `GET /api/products` — mengambil maksimal 100 produk aktif.
- `POST /api/products` — menambah produk: `{ "title": "Nama", "description": "Deskripsi", "price": 15000 }`.

Contoh uji:
```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/products
```

## 5. Deploy ke GitHub dan Vercel
1. Buat repository GitHub bernama `mbul-super-app`.
2. Upload isi folder proyek ini (bukan folder zip-nya).
3. Impor repository di Vercel.
4. Tambahkan `MONGODB_URI`, `MONGODB_DB`, dan `NEXT_PUBLIC_APP_URL` pada Project Settings > Environment Variables.
5. Deploy. Setelah mengubah environment variables, lakukan redeploy.

## 6. Status fitur
### Sudah ada pada starter
- Dashboard responsif desktop dan mobile.
- Navigasi delapan modul.
- Pencarian modul.
- Simpan favorit pada browser.
- Nama tampilan demo tersimpan di browser.
- Manifest PWA dasar.
- API health dan contoh API produk MongoDB.

### Belum aktif / perlu dibangun sebelum produksi
- Registrasi, login, reset password, verifikasi email, dan role pengguna.
- Marketplace nyata: seller, katalog lengkap, keranjang, checkout, pesanan, refund, moderasi, dan ulasan.
- Pembayaran melalui penyedia resmi dan webhook terverifikasi.
- Sistem lowongan, lamaran, chat, dan verifikasi penyedia jasa.
- Konten pendidikan, komunitas, moderasi dan pelaporan.
- Integrasi AI dengan API key di server.
- Push notification, audit log, rate limiting, backup, observability, dan pengujian keamanan.
- Aplikasi Android/iOS native (starter ini adalah website responsif/PWA).

## 7. Prinsip keamanan
- Jangan commit `.env.local`.
- Validasi semua input di server.
- Terapkan autentikasi dan otorisasi per endpoint sebelum data pengguna/keuangan ditambahkan.
- Gunakan HTTPS, rate limiting, logging tanpa rahasia, backup, dan kebijakan privasi.
- Jangan menyimpan data kartu pembayaran; gunakan payment gateway resmi.
