# KalaData — Portal Statistik Nusantara

KalaData adalah portal statistik nasional independen yang menyajikan data resmi kependudukan, ekonomi, sosial, dan ketenagakerjaan Indonesia yang bersumber dari Badan Pusat Statistik (BPS), dilengkapi dengan visualisasi interaktif SVG murni dan modul proyeksi analitik eksperimental.

## Enam Halaman Utama

1. **Beranda (`index.html`)**: Ringkasan indikator utama nasional (Pertumbuhan PDB, Inflasi, Tingkat Kemiskinan, Pengangguran, IPM, dan Jumlah Penduduk) dengan grafik tren makro.
2. **Penduduk (`penduduk.html`)**: Analisis demografi komprehensif mencakup Sensus Penduduk 2010, Sensus 2020, Proyeksi Penduduk 2024, serta sebaran populasi seluruh 34 provinsi di Indonesia (Sensus Penduduk 2020).
3. **Ekonomi (`ekonomi.html`)**: Pertumbuhan PDB triwulanan/tahunan (yoy), inflasi Desember, PDB per kapita tahun 2024, serta indikator stabilitas makroekonomi.
4. **Sosial (`sosial.html`)**: Perkembangan tingkat kemiskinan (persentase dan jumlah penduduk miskin), ketimpangan ekonomi (Rasio Gini), serta Indeks Pembangunan Manusia (IPM).
5. **Lab Eksperimental (`lab.html`)**: Simulasi dan model proyeksi demografi & ekonomi berbasis machine learning ringan (regresi linier/ekponensial) menggunakan data historis BPS (berlabel eksperimental/model).
6. **Metode & Sumber (`metode.html`)**: Dokumentasi metodologi pengumpulan data, definisi operasional, dan rujukan resmi publikasi BPS.

## Cara Menjalankan Situs

Situs ini dibangun menggunakan file statis murni (HTML, CSS, dan vanilla JavaScript tanpa dependensi eksternal atau pemanggilan jaringan eksternal).

Untuk menjalankan secara lokal, sajikan folder `app/` menggunakan server web statis apa pun (misalnya Python `http.server`):

```bash
cd app
python3 -m http.server 8000
```
Buka browser di `http://localhost:8000`.

## Cara Membangun Hand-in (Dossier)

Pastikan Node.js 22 terinstal, lalu jalankan perintah berikut di root repositori:

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Perintah ini akan menyalin seluruh aset situs ke folder output dan menghasilkan `dossier.json`.

## Catatan Data & Lisensi

- **Sumber Data**: Seluruh angka indikator utama dan historis diambil langsung dari publikasi resmi Badan Pusat Statistik (BPS). Angka pada halaman Lab Eksperimental merupakan hasil estimasi model statistik dan diberi label yang jelas.
- **Lisensi**: Proyek ini dilisensikan di bawah [MIT License](LICENSE).

---

## make.fun Competition

Portal ini dikembangkan untuk kompetisi **make.fun**: [Best National Statistics Site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

[![Competition Status](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/willdinata/kaladata-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/willdinata/kaladata-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
