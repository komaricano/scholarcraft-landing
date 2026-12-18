# ScholarCraft — Paper & Poster Competition Learning Platform

Web app pembelajaran interaktif berbasis HTML5, Vanilla CSS, dan JavaScript untuk **ScholarCraft** — platform belajar terstruktur khusus **Paper & Poster Competition** (LKTI, PKM/PIMNAS, *Engineering Design & Policy Paper*, dan konferensi ilmiah) yang seluruh materinya dikurasi dan diverifikasi dari sumber tepercaya.

**Live Website (GitHub Pages):** https://komaricano.github.io/scholarcraft-landing/

## Fitur Utama
- **Hero & Focus Selector:** Memilih fokus belajar (*Paper & Engineering*, *Poster Ilmiah*, atau *Keduanya*) yang tersinkronisasi dengan pratinjau anatomi paper desain rekayasa vs *#BetterPoster* dan silabus kurikulum.
- **Kurikulum 12 Modul (Track A & Track B):**
  - **Track A (`A1`–`A8`):** Riset ide & *research gap*, *literature review*, struktur IMRaD vs *Engineering Design & Policy Paper*, penulisan persamaan & uji sensitivitas, desain gambar teknis (*GIS, cross-section, caption*), gaya penulisan & *AI Disclosure*, kelayakan/keterbatasan, hingga transisi abstrak → full paper & *proofreading* 3 lapis.
  - **Track B (`B1`–`B4`):** Transformasi paper ke poster, tata letak *#BetterPoster* / *#EvenBetterPoster*, visualisasi data & grafis cetak 300 DPI, serta *elevator pitch* 30 detik–2 menit & Q&A juri.
- **Studio Bedah Bagian Paper Interaktif (`#studio`):** 6 tab (*Abstrak, Pendahuluan, Metodologi & Rumus, Hasil & Gambar, Diskusi & Kelayakan, Kesimpulan & AI Disclosure*) lengkap dengan rumus kalimat-per-kalimat, perbandingan langsung draf lemah vs kuat, dan pertanyaan uji cepat ala juri.
- **Bank Sumber Terverifikasi (58 Referensi):** Terdiri dari 34 video/Shorts YouTube (dengan *timestamp*), 18 panduan resmi universitas/IEEE/Elsevier & PDF PKM/PIMNAS 2026 (Purdue OWL, MIT CommLab, Stanford, IEEE Author Center, Elsevier, Harvard Catalyst, KU Leuven, Simbelmawa Kemdiktisaintek), serta 6 akun resmi TikTok & IG Reels akademisi terverifikasi silang—dilengkapi pencarian kata kunci dan 7 filter.
- **Rubrik Evaluasi Mandiri (3 Mode):** Checklist interaktif untuk **Engineering / Design Paper** (8 poin), **Paper Riset IMRaD** (5 poin), dan **Poster Ilmiah** (5 poin) dengan kalkulasi *Readiness Score* langsung.

## Struktur File
- `index.html` — Struktur halaman semantik HTML5
- `styles.css` — Design system Vanilla CSS (Academic Blue palette, Inter & Plus Jakarta Sans, responsif desktop & mobile)
- `script.js` — Data 12 modul kurikulum, 6 bagian Paper Studio, 58 sumber terverifikasi, filter/pencarian, dan kalkulator rubrik 3 mode
- `RESOURCES.md` — Katalog lengkap 58 sumber belajar terverifikasi beserta tautan dan sorotan isi
- `PRD.md` — Product Requirements Document (v1.0) yang menjadi acuan platform ini

## Cara Menjalankan Lokal
Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.
