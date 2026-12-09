# PWA MY TARBIYAH (versi ringan)

Link aplikasi: **https://dumyatipasca-code.github.io/my-tarbiyah/**

## Cara kerja
- Tampilan aplikasi diunduh **sekali** dari Apps Script, lalu disimpan di HP/laptop.
  Pembukaan berikutnya langsung tampil tanpa menunggu server.
- Data (login, bab, nilai) tetap diambil dari Apps Script (/exec) dan spreadsheet yang sama.
- Jika file di Apps Script diperbarui (lalu dibuat **Versi baru** di Kelola deployment),
  tampilan di perangkat siswa **ikut diperbarui otomatis**. File di GitHub ini tidak perlu diubah.

## Yang perlu diperhatikan
- Link /exec tertulis di `index.html` (baris `var API = ...`). Ubah hanya jika membuat deployment baru (bukan "Versi baru").
- Siswa yang memakai link GitHub ini perlu login satu kali.
- Link /exec lama tetap bisa dipakai sebagai cadangan.

## Memasang di HP
- Android (Chrome): buka link → menu ⋮ → **Instal aplikasi / Tambahkan ke layar utama**.
- iPhone (Safari): buka link → **Bagikan** → **Tambah ke Layar Utama**.
