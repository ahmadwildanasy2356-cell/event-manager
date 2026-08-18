# event-manager
# CLI Event Manager (Daftar Acara)

Aplikasi manajemen acara berbasis Command Line Interface (CLI) yang dibangun menggunakan JavaScript dan Node.js. Proyek ini dibuat untuk memenuhi tugas **Evaluasi Mingguan** guna mencatat, mencari, mengelola, serta memantau statistik berbagai jenis aktivitas atau acara secara dinamis.

## 🎯 Fitur Utama

- **Tambah Acara:** Memasukkan nama acara, jenis acara (Seminar, Workshop, Kajian, Pelatihan, Meeting), serta tanggal pelaksanaan.
- **Lihat Acara:** Menampilkan seluruh daftar acara yang telah terdaftar lengkap beserta ID unik, jenis, nama, dan tanggal.
- **Cari Acara:** Mencari acara tertentu secara instan berdasarkan kata kunci nama ataupun jenis acara.
- **Hapus Acara:** Menghapus data acara tertentu secara spesifik dari sistem berdasarkan ID acara.
- **Lihat Statistik:** Memantau ringkasan total acara serta akumulasi jumlah acara berdasarkan klasifikasi jenisnya.

## 🛠️ Prasyarat Sistem

Sebelum menjalankan aplikasi ini, pastikan komputer Anda telah terpasang:
- [Node.js](https://nodejs.org) (Versi rekomendasi: v20 atau yang lebih baru)

## 📦 Langkah Instalasi

1. Masuk ke direktori folder proyek Anda di terminal:
   ```bash
   cd event-manager
   ```
2. Instal paket dependensi pihak ketiga `prompt-sync` yang dibutuhkan untuk membaca input keyboard:
   ```bash
   npm install prompt-sync
   ```

## 🚀 Cara Menjalankan Aplikasi

Jalankan file utama program menggunakan perintah Node.js melalui terminal Anda:

```bash
node .\evaluasi\evaluasi.js
```

## 🖥️ Contoh Tampilan Menu

```text
==============================
        DAFTAR ACARA
==============================

1. Tambah Acara
2. Lihat Acara
3. Cari Acara
4. Hapus Acara
5. Lihat Statistik
6. Keluar

=============================
Pilih menu:
```

## 📝 Format Pengisian Data

- **Nama Acara:** Input teks bebas (tidak boleh kosong).
- **Jenis Acara:** Direkomendasikan menggunakan kategori *Seminar / Workshop / Kajian / Pelatihan / Meeting* (otomatis diset menjadi "Lainnya" jika dikosongkan).
- **Tanggal Acara:** Disarankan menggunakan format tanggal `DD-MM-YYYY`.
