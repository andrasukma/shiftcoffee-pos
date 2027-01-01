# SHIFTCOFFEE Kasir & Pembukuan

Aplikasi kasir offline-first berdasarkan file menu SHIFTCOFFEE yang dikirim pengguna. Berisi 24 menu dengan foto produk, termasuk menu lama dan tambahan dari poster menu, dalam satu halaman HTML tanpa library atau koneksi layanan pihak ketiga.

## Buka di Android

- Salin `index.html` ke ponsel dan buka dengan browser. Riwayat tersimpan di penyimpanan browser pada perangkat tersebut.
- Untuk pengalaman offline yang lebih andal, host file proyek melalui HTTPS (misalnya GitHub Pages), buka alamatnya sekali saat online, lalu pilih **Tambahkan ke layar utama** di Chrome. Setelah itu halaman dan asetnya tersedia offline.
- Gunakan browser dan alamat situs yang sama setiap kali. Penyimpanan browser tidak otomatis berpindah antarperangkat, browser, atau alamat situs.

## Data dan cadangan

Transaksi dan arus kas disimpan otomatis di `localStorage` browser saat disimpan. Indikator di bagian atas menunjukkan status penyimpanan. Gunakan tab **Backup & Pengaturan** untuk mengunduh cadangan JSON secara berkala atau memulihkannya di perangkat lain; CSV tersedia untuk ekspor laporan.

Menghapus data situs/browser atau membuka aplikasi pada alamat berbeda dapat menghapus atau memisahkan data lokal. File backup adalah salinan yang dapat dipulihkan.

Harga menu yang sudah ada dipertahankan. Harga pada poster digunakan untuk item baru; menu yang sama atau sangat mirip tidak ditambahkan ulang agar tidak membuat entri duplikat. Item lama yang tidak memiliki foto di poster memakai foto minuman terdekat sebagai gambar representatif.