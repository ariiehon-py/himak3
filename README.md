# HIMA K3 UNAIR — Kabinet Adyanala 2026

Portal web resmi **Himpunan Mahasiswa D-IV Keselamatan dan Kesehatan Kerja (HIMA K3), Fakultas Vokasi, Universitas Airlangga — Kabinet Adyanala 2026**.

## Fitur Utama
- **Portal Publik:** Beranda (Visi & Misi HEBAT, Video Company Profile, People Behind HIMA 118 pengurus, Sambutan Pimpinan, Galeri, Berita), Program Kerja & Kalender, serta Pelacakan Status Tiket Universal (`/cek-status`).
- **Layanan Internal:** Pengaduan & Aspirasi (JARAS Hublu & KASTRAT DPH), Request Desain Medinfo, Bank Materi K3 (2023–2026), dan Portal Open Recruitment.
- **Layanan Eksternal:** Pengajuan Media Partner (100% gratis sesuai SOP) dan Studi Banding (Work Relation Program).
- **Portal Admin (`/admin`):** Dashboard Overview + pengingat ulang tahun pengurus, Manajemen Layanan & status tiket real-time, Manajemen Konten, Auto-Design Studio Medpart (HTML5 Canvas 1080×1350), Dynamic Branding & Tema, serta Manajemen Oprec & RBAC.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run build
npm run lint
```

## Konfigurasi Opsional (`.env`)
Salin `.env.example` menjadi `.env` untuk mengaktifkan sinkronisasi **Firebase Firestore** dan notifikasi **Telegram Bot**. Tanpa `.env`, aplikasi otomatis berjalan menggunakan `localStorage` browser.
