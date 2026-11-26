# PWA MY TARBIYAH — Panduan Pemasangan

PWA ini membuat MY TARBIYAH bisa **dipasang di HP seperti aplikasi** (ada ikon di layar utama, tampil layar penuh tanpa bilah alamat). Isinya tetap aplikasi Apps Script yang sudah dibuat.

## Isi paket
```
index.html            ← halaman utama PWA (ISI LINK /exec DI SINI)
manifest.webmanifest  ← identitas aplikasi (nama, ikon, warna)
sw.js                 ← service worker (agar bisa dipasang & cepat dibuka)
icons/                ← ikon aplikasi & logo
```

## Langkah 1 — Pastikan pengaturan Apps Script benar
Di Apps Script: **Terapkan → Kelola deployment → ✏️**
- Jalankan sebagai: **Saya**
- Yang memiliki akses: **Siapa saja** ← wajib, bukan "Siapa saja yang memiliki akun Google"

Salin **URL aplikasi web** (berakhiran `/exec`).

## Langkah 2 — Isi link di index.html
Buka `index.html` dengan Notepad, cari baris:
```js
var APP_URL = 'https://script.google.com/macros/s/GANTI_DENGAN_ID_DEPLOYMENT/exec';
```
Ganti dengan link `/exec` Anda, lalu simpan. **Jangan hapus tanda petik**.

## Langkah 3 — Unggah ke GitHub Pages (gratis)
1. Masuk ke https://github.com (buat akun jika belum punya).
2. Klik **＋ → New repository** → nama misalnya `mytarbiyah` → pilih **Public** → **Create repository**.
3. Klik **uploading an existing file** → seret **semua isi folder PWA** (index.html, manifest.webmanifest, sw.js, dan folder icons) → **Commit changes**.
   - Pastikan folder `icons` ikut terunggah beserta isinya.
4. Buka **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main** / **(root)** → **Save**.
5. Tunggu 1–2 menit. Link PWA Anda: `https://NAMA-AKUN.github.io/mytarbiyah/`

Bagikan link tersebut ke siswa (bisa juga dijadikan QR code).

## Langkah 4 — Memasang di HP
- **Android (Chrome):** buka link → muncul banner **Pasang MY TARBIYAH** → ketuk **Pasang**. Jika tidak muncul: menu ⋮ → **Tambahkan ke layar utama / Instal aplikasi**.
- **iPhone (Safari):** buka link → ketuk **Bagikan** ⬆️ → **Tambah ke Layar Utama**.

## Jika aplikasi Apps Script diperbarui
Cukup **Kelola deployment → Versi: Baru** di Apps Script (link /exec tetap sama). PWA **tidak perlu** diubah.

Jika file PWA sendiri yang diubah (mis. ganti ikon), naikkan versi di `sw.js` (`mytarbiyah-v1` → `mytarbiyah-v2`) lalu unggah ulang.

## Masalah yang sering terjadi
| Gejala | Solusi |
|---|---|
| Muncul "Link aplikasi belum diisi" | Langkah 2 belum dilakukan / belum diunggah ulang |
| Layar putih / "Maaf, tidak dapat membuka file" | Akses deployment harus **Siapa saja** (Langkah 1) |
| Halaman GitHub 404 | Tunggu beberapa menit; pastikan `index.html` ada di folder utama repository |
| Tidak ada tombol Pasang | Buka dengan Chrome (Android) / Safari (iPhone); pastikan alamat diawali https |
| Harus login ulang terus di iPhone | Safari kadang membatasi penyimpanan dalam bingkai; centang "Ingat saya" saat login |
