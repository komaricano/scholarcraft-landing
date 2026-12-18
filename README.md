# ScholarCraft — Paper & Poster Competition Learning Platform (Landing Page Prototype)

Prototipe landing page HTML, Vanilla CSS, dan JavaScript untuk **ScholarCraft**, aplikasi pembelajaran terstruktur khusus **Paper & Poster Competition** (LKTI, PKM/PIMNAS, dan konferensi ilmiah) berbasis sumber terpercaya 3-Tier.

## Fitur di Prototipe Ini
- **Hero & Focus Selector:** Memilih jalur belajar (*Paper & LKTI*, *Poster Ilmiah*, atau *Keduanya*) yang tersinkronisasi dengan pratinjau anatomi IMRaD vs *#BetterPoster* dan silabus kurikulum.
- **Interactive Curriculum Explorer (9 Modul):** Track A (A1–A5: Paper & LKTI) dan Track B (B1–B4: Scientific Poster & Pitching), masing-masing berisi tujuan belajar, materi inti, panduan *Lakukan vs Hindari*, serta referensi primer terverifikasi.
- **Bank Sumber Terverifikasi 3-Tier:** Indeks direktori sumber resmi dari Purdue OWL, MIT CommLab, Stanford Online, Elsevier Researcher Academy, Harvard Catalyst, Simbelmawa Kemdiktisaintek (PKM/PIMNAS), Mike Morrison Ph.D., Prof. Colin Purrington, dan Scribbr—dilengkapi filter interaktif.
- **Rubrik Evaluasi Mandiri:** Checklist interaktif untuk audit draf paper (IMRaD) dan poster ilmiah dengan kalkulasi *Readiness Score* secara langsung.

## Struktur File
- `index.html` — Struktur halaman semantik HTML5
- `styles.css` — Design system Vanilla CSS (Academic Blue palette, Inter & Plus Jakarta Sans, responsif desktop & mobile)
- `script.js` — Data kurikulum, bank sumber, filter direktori, dan kalkulator rubrik interaktif
- `PRD.md` — Product Requirements Document (v1.0) yang menjadi acuan prototipe ini

## Cara Menjalankan Lokal
Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.
