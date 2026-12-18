# Product Requirements Document (PRD)
## Aplikasi Pembelajaran Paper & Poster Competition (Working Title: **ScholarCraft / PaperPoster Lab**)

| Atribut | Detail |
| :--- | :--- |
| **Versi Dokumen** | v1.0 (Draft Awal) |
| **Status** | Siap Review |
| **Platform Target** | Web App (Responsive Desktop & Mobile-First) |
| **Bahasa Konten** | Bahasa Indonesia (UI & Ringkasan) + Sumber Terkurasi (ID & EN) |

---

## 1. Ringkasan Eksekutif (Executive Summary)

### 1.1 Latar Belakang & Masalah
Mahasiswa dan pelajar yang ingin mengikuti **Paper & Poster Competition** (seperti LKTI Nasional, PKM/PIMNAS, maupun konferensi ilmiah internasional) sering menghadapi tiga hambatan utama:
1. **Bingung mulai dari mana:** Tidak memiliki peta belajar terstruktur dari perumusan ide, riset literatur, penulisan struktur ilmiah (*IMRaD*), hingga desain poster yang efektif.
2. **Informasi tersebar & tidak terverifikasi:** Materi di internet dan YouTube sangat banyak, tetapi kualitasnya tidak merata—banyak tips yang tidak sesuai kaidah ilmiah atau standar penilaian juri.
3. **Jarak antara teori dan eksekusi:** Peserta sering membaca teori menulis paper, tetapi tetap kesulitan mengevaluasi apakah abstrak, metodologi, sitasi, dan desain poster mereka sudah memenuhi standar kompetisi.

### 1.2 Solusi & Value Proposition
Membangun **aplikasi pembelajaran terstruktur khusus Paper & Poster Competition** yang menggabungkan:
- **Jalur belajar bertahap (*Learning Path*)** dari nol hingga siap submit & presentasi.
- **Materi terkurasi ketat (*Curated Trusted Resources*)** dari institusi akademik bereputasi (Purdue OWL, MIT, Stanford, Elsevier, Simbelmawa/Kemdiktisaintek) serta video YouTube edukasi ilmiah pilihan.
- **Alat bantu praktik & evaluasi mandiri (*Self-Check Rubric*)** agar pengguna tidak sekadar menonton/membaca, tetapi langsung mempraktikkan pada karya lombanya.

---

## 2. Tujuan Produk & Metrik Keberhasilan

### 2.1 Tujuan Utama (Product Goals)
1. Membantu pemula memahami anatomi *scientific paper* dan *scientific poster* yang baik secara sistematis.
2. Menjamin **100% materi referensi** berasal dari sumber terpercaya, terverifikasi, dan memiliki atribusi jelas.
3. Menyediakan perangkat evaluasi mandiri (*checklist* berbasis rubrik juri) untuk meningkatkan kesiapan karya sebelum pengumpulan.

### 2.2 Metrik Keberhasilan (Success Metrics — MVP)
| Kategori | Metrik | Target Awal (90 Hari) |
| :--- | :--- | :--- |
| **Activation** | % pengguna baru yang menyelesaikan Modul 1 dalam 7 hari | >= 45% |
| **Engagement** | Rata-rata modul diselesaikan per pengguna aktif per minggu | >= 2 modul/minggu |
| **Completion** | % pengguna yang menyelesaikan minimal 1 Track (Paper atau Poster) | >= 25% |
| **Trust & Quality** | Rating manfaat & kredibilitas materi dari feedback pengguna | >= 4.5 / 5.0 |
| **Practical Utility** | % pengguna aktif yang menggunakan *Rubric Checklist* minimal 1 kali | >= 50% |

---

## 3. Target Pengguna & Persona

| Persona | Profil | Kebutuhan Utama | Pain Points |
| :--- | :--- | :--- | :--- |
| **1. Pemula Kompetisi (Primary)** | Mahasiswa semester 1–5 atau siswa SMA yang baru pertama kali ikut LKTI / *Paper & Poster Competition*. | Panduan langkah demi langkah dari mencari ide sampai membuat poster yang rapi. | Kewalahan membaca pedoman lomba yang panjang; takut salah format sitasi dan plagiarisme. |
| **2. Peserta Kompetitif (Secondary)** | Mahasiswa yang sudah pernah ikut lomba tapi sering gugur di tahap abstrak/full paper atau poster kurang menonjol. | Teknik mempertajam *novelty*, argumen ilmiah, visualisasi data, dan *storytelling* poster (misal *#BetterPoster*). | Sulit menemukan referensi standar internasional (Nature/Elsevier/MIT) yang dirangkum praktis. |
| **3. Tim Lomba (Tertiary)** | Kelompok 2–3 orang yang berbagi tugas (penulis paper, periset data, desainer poster). | Referensi seragam dan *checklist* final sebelum submit agar kualitas paper dan poster selaras. | Standar kualitas antar anggota tim berbeda-beda. |

---

## 4. Arsitektur Kurikulum (Learning Path)

Kurikulum dibagi menjadi **2 Jalur Utama (Tracks)** yang bisa dipelajari berurutan atau dipilih sesuai kebutuhan:

### Track A: Scientific Paper & LKTI Mastery
1. **Modul A1 — Memahami Lomba & Riset Ide:** Membaca *guidebook* lomba, membedah rubrik juri, mencari *research gap* & kebaruan (*novelty*), serta merumuskan *research question*.
2. **Modul A2 — Literature Review & Sumber Kredibel:** Cara mencari jurnal di Google Scholar/Scopus/DOAJ, menyaring sumber terpercaya, membaca paper secara efektif, dan menyusun matriks literatur.
3. **Modul A3 — Struktur Paper Ilmiah (IMRaD):** Penulisan Judul yang kuat, Abstrak padat, Pendahuluan (*funnel structure*), Metodologi yang reprodusibel, Hasil & Pembahasan (*Results & Discussion*), dan Kesimpulan.
4. **Modul A4 — Gaya Penulisan Ilmiah & Anti-Plagiarisme:** Kalimat aktif vs pasif, kejelasan argumen (*concise scientific writing*), parafrase etis, dan manajemen sitasi (APA 7th / IEEE / Vancouver menggunakan Zotero/Mendeley).
5. **Modul A5 — Review, Proofreading & Finalisasi:** Bedah kesalahan umum peserta lomba dan *self-audit* sebelum submit.

### Track B: Winning Scientific Poster & Pitching
1. **Modul B1 — Konsep & Transformasi Paper ke Poster:** Memilih pesan inti (*key takeaway*), memangkas teks (prinsip *less is more*, target 300–500 kata), dan menentukan audiens/juri.
2. **Modul B2 — Layout, Tipografi & Hierarki Visual:** Perbandingan layout Klasik vs *#BetterPoster* (Gen 1 & Gen 2) vs *#EvenBetterPoster*, aturan *white space*, ukuran font keterbacaan jarak jauh, dan kontras warna.
3. **Modul B3 — Visualisasi Data & Grafis Ilmiah:** Mengubah tabel mentah menjadi grafik/diagram yang langsung terbaca dalam 5 detik, resolusi cetak (DPI/CMYK), dan integrasi QR code untuk detail riset.
4. **Modul B4 — Poster Pitching & Q&A Juri:** Teknik *elevator pitch* 2–3 menit di depan poster dan menghadapi pertanyaan kritis juri.

---

## 5. Framework Kurasi Sumber Terpercaya (Trusted Resource Standard)

> [!IMPORTANT]
> Aplikasi **tidak** mengambil konten sembarangan dari blog anonim. Setiap materi eksternal (artikel web, PDF resmi, maupun video YouTube) wajib lulus **3-Tier Trust Verification** dan menampilkan **Trust Badge** beserta atribusi sumber aslinya.

### 5.1 Kriteria Sumber Terpercaya
- **Tier 1 — Institusi Akademik & Lembaga Resmi (Gold Standard):** Pusat penulisan universitas ternama (*Writing Center / CommLab*), penerbit jurnal bereputasi, dan pedoman kompetisi resmi pemerintah/kampus.
- **Tier 2 — Akademisi & Peneliti Terverifikasi:** Video/panduan dari dosen, peneliti bergelar Ph.D., atau praktisi komunikasi sains yang memiliki rekam jejak publikasi/pengajaran jelas.
- **Tier 3 — Platform Edukasi Akademik Bereputasi:** Platform edukasi riset dengan proses editorial ketat dan jutaan pengguna akademik (contoh: Scribbr).

### 5.2 Seed Bank Sumber Terpercaya (Contoh Terverifikasi)

| Modul | Jenis | Judul Sumber | Penerbit / Kreator | Tier | Tautan Resmi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **A1–A3** | Artikel / Panduan | *Writing a Research Paper & Research Overview* | Purdue OWL (Purdue University) | Tier 1 | [Purdue OWL Research Papers](https://owl.purdue.edu/owl/general_writing/common_writing_assignments/research_papers/index.html) |
| **A3** | Modul Online | *Structuring Your Article Correctly & Manuscript Preparation* | Elsevier Researcher Academy | Tier 1 | [Elsevier Researcher Academy](https://researcheracademy.elsevier.com/writing-research/fundamentals-manuscript-preparation) |
| **A4** | Video / Kursus | *Writing in the Sciences* | Dr. Kristin Sainani (Stanford University) | Tier 1 | [Stanford Writing in the Sciences](https://online.stanford.edu/courses/som-y0010-writing-sciences) / [YouTube Lecture](https://www.youtube.com/watch?v=PjhmDH3u98w) |
| **A4** | Panduan Sitasi | *APA Formatting and Style Guide (7th Edition)* | Purdue OWL | Tier 1 | [Purdue OWL APA 7th](https://owl.purdue.edu/owl/research_and_citation/apa_style/apa_formatting_and_style_guide/index.html) |
| **A1–A4** | Video YouTube | *5 Steps of the Academic Writing Process, Abstract, Methodology & Discussion Series* | Scribbr | Tier 3 | [Scribbr YouTube Channel](https://www.youtube.com/c/scribbr-us) |
| **A1 & B1** | Pedoman Resmi (ID) | *Panduan Program Kreativitas Mahasiswa (PKM) & PIMNAS* | Simbelmawa Kemdiktisaintek / Puspresnas | Tier 1 | [Panduan Umum PKM 2026 (PDF)](https://simbelmawa.kemdiktisaintek.go.id/portal/wp-content/uploads/2026/03/PKM-Panduan-Umum-2026_fix.pdf) |
| **B1–B2** | Panduan Web | *Poster Design CommKit & #EvenBetterPoster* | MIT Communication Lab | Tier 1 | [MIT CommLab Poster Design](https://mitcommlab.mit.edu/cee/commkit/poster-design/) |
| **B2** | Video YouTube | *How to Create a Better Research Poster in Less Time (Gen 1 & Gen 2)* | Mike Morrison, Ph.D. | Tier 2 | [BetterPoster Gen 1](https://www.youtube.com/watch?v=1RwJbhkCA58) / [BetterPoster Gen 2](https://www.youtube.com/watch?v=SYk29tnxASs) |
| **B2–B3** | Panduan Web | *Designing Conference Posters* | Prof. Colin Purrington (Swarthmore College) | Tier 2 | [Colin Purrington Poster Guide](https://colinpurrington.com/tips/poster-design/) |
| **B3** | Video / Panduan | *The Art and Science of Designing a Poster* | Harvard Catalyst | Tier 1 | [Harvard Catalyst Poster Design](https://catalyst.harvard.edu/writing-communication-center/poster-design/) |

### 5.3 Kepatuhan Hak Cipta & Etika Konten
- **Video YouTube:** Ditampilkan melalui **YouTube Official IFrame Embed API** (tidak mengunduh/re-upload video), dilengkapi ringkasan poin penting (*key takeaways*) dan *timestamp* navigasi yang ditulis orisinal oleh tim aplikasi.
- **Artikel & Pedoman Web:** Aplikasi menyajikan **ringkasan terstruktur orisinal (sintesis)** dalam Bahasa Indonesia + tautan langsung (*deep link*) ke sumber primer dengan kredit institusi/penulis penuh.

---

## 6. Spesifikasi Fitur (Functional Requirements)

### 6.1 Prioritas P0 — Minimum Viable Product (MVP)

| ID | Nama Fitur | Deskripsi Fungsional | Kriteria Penerimaan (Acceptance Criteria) |
| :--- | :--- | :--- | :--- |
| **F-01** | **Onboarding & Learning Path Selector** | Pengguna memilih fokus awal (*Paper*, *Poster*, atau *Keduanya*) dan level pengalaman (*Pemula* / *Menengah*). | Dashboard langsung menampilkan rekomendasi urutan modul dan estimasi waktu belajar. |
| **F-02** | **Structured Module & Lesson Viewer** | Halaman materi berisi: (1) Tujuan belajar, (2) Ringkasan konsep inti Bahasa Indonesia, (3) Embedded YouTube video dengan *chapter/timestamps*, (4) Daftar bacaan primer dengan **Trust Badge** (Tier 1/2/3), (5) Contoh *Do vs Don't*. | Video dapat diputar mulus di dalam halaman; klik timestamp langsung melompat ke detik terkait; semua link sumber terbuka di tab baru dengan metadata kredibilitas. |
| **F-03** | **Progress Tracker** | Menandai pelajaran selesai (*Mark as Complete*), persentase kemajuan per modul & track, serta tombol *Continue Learning*. | Status progres tersimpan persisten per akun (atau `localStorage` pada mode tamu sebelum login). |
| **F-04** | **Curated Resource Library & Filter** | Direktori seluruh artikel, PDF pedoman, dan video YouTube terkurasi dengan fitur pencarian dan filter (Topik, Track, Format: Video/Artikel/PDF, Bahasa: ID/EN, Trust Tier). | Pencarian mengembalikan hasil relevan < 300ms; filter dapat dikombinasikan. |
| **F-05** | **Interactive Paper & Poster Rubric Checklist** | Alat *self-evaluation* berbasis rubrik kompetisi (contoh: Checklist Abstrak, Checklist Struktur IMRaD, Checklist Keterbacaan & Layout Poster) dengan skor kesiapan otomatis (*Readiness Score* 0–100%). | Pengguna dapat mencentang item, melihat penjelasan kenapa tiap poin dinilai juri, dan mengekspor/menyimpan hasil evaluasi untuk proyek lombanya. |
| **F-06** | **Bookmark & Catatan Belajar** | Pengguna bisa menyimpan materi favorit (*Bookmark*) dan menulis catatan singkat per pelajaran. | Daftar bookmark dan catatan dapat diakses kembali dari halaman profil/ruang belajar. |

### 6.2 Prioritas P1 — V1.1 (Interactive Practice)
- **F-07 — Paper Outline & Poster Wireframe Builder:** Form terpandu untuk menyusun kerangka paper (Judul -> Rumusan Masalah -> Gap -> Metode -> Ekspektasi Hasil) dan *blueprint* blok konten poster (Klasik / *#BetterPoster*) yang bisa diekspor ke Markdown/PDF/DOCX.
- **F-08 — Interactive Case Study & Mini-Quiz:** Latihan singkat di akhir modul (contoh: *"Mana abstrak yang lebih kuat?"*, *"Temukan 3 kesalahan desain pada poster ini"*).
- **F-09 — Curated Resource Submission (Admin CMS + Link Health Monitor):** Panel kurator untuk menambah/memperbarui materi dan pengecekan otomatis tautan/video yang mati (*broken link checker*).

### 6.3 Prioritas P2 — Future / Scale
- **F-10 — AI Rubric Feedback Assistant:** Pengguna menempelkan draf abstrak/outline atau mengunggah gambar poster untuk mendapat umpan balik awal berbasis rubrik juri & prinsip MIT/Purdue/BetterPoster.
- **F-11 — Competition Calendar & Guidebook Hub:** Daftar kalender lomba LKTI/Paper/Poster aktif beserta ringkasan ketentuan tiap lomba.
- **F-12 — Peer Review Community:** Forum tukar masukan antar peserta sebelum submission.

---

## 7. Alur Pengguna (User Flow)

```mermaid
flowchart TD
    A["Landing Page"] --> B{"Pengguna Baru?"}
    B -- "Ya" --> C["Pilih Fokus Belajar (Paper / Poster / Keduanya)"]
    B -- "Tidak" --> D["Dashboard Progres Belajar"]
    C --> D

    D --> E["Pilih Track & Modul"]
    D --> F["Buka Resource Library (Filter & Cari)"]
    D --> G["Buka Rubric Checklist (Audit Karya)"]

    E --> H["Halaman Materi (Ringkasan + Video YouTube + Sumber Tier 1-3)"]
    H --> I["Catat / Bookmark Materi"]
    H --> J["Tandai Selesai (Update Progress)"]
    J --> K{"Modul Terakhir?"}
    K -- "Belum" --> E
    K -- "Ya" --> G

    G --> L["Hitung Readiness Score & Rekomendasi Perbaikan"]
    L --> M["Tautkan Kembali ke Materi Terkait untuk Poin yang Belum Terpenuhi"]
```

---

## 8. Kebutuhan Non-Fungsional & Rekomendasi Arsitektur

### 8.1 Non-Functional Requirements (NFR)
- **Performa:** Waktu muat halaman utama (*First Contentful Paint*) < 1.5 detik; video YouTube dimuat secara *lazy-load* (*facade/thumbnail*) agar tidak memberatkan halaman.
- **Responsivitas:** Optimal di layar laptop (untuk belajar sambil menulis paper/desain poster) maupun mobile (untuk menonton materi saat luang).
- **Aksesibilitas:** Kontras teks memenuhi WCAG AA, dukungan navigasi keyboard, dan indikator jelas untuk materi berbahasa Inggris (misal catatan ketersediaan subtitle YouTube).
- **Keamanan & Privasi:** Autentikasi aman (OAuth / email), sanitasi seluruh input catatan pengguna, dan tidak menyimpan draf karya pengguna secara publik tanpa izin.

### 8.2 Rekomendasi Tech Stack (Ringan & Cepat untuk MVP)
- **Frontend:** Next.js (React + TypeScript) + Tailwind CSS (SEO bagus, cepat, mudah dibuat responsif).
- **Backend & Database:** PostgreSQL (via Supabase atau Firestore) untuk menyimpan katalog materi terkurasi, progres pengguna, bookmark, catatan, dan hasil checklist.
- **Media Embed:** YouTube IFrame Player API (untuk mendukung kontrol *timestamp* dari ringkasan materi).
- **Content Management:** File terstruktur (MDX/JSON tervalidasi) pada tahap MVP, lalu ditingkatkan ke Admin CMS pada V1.1.

---

## 9. Roadmap Pengembangan (Phased Rollout)

| Fase | Fokus | Ruang Lingkup Utama | Estimasi Durasi |
| :--- | :--- | :--- | :--- |
| **Fase 0: Kurasi Konten & Desain UI** | Pondasi konten & wireframe | Finalisasi silabus 9 modul (A1–A5, B1–B4), kurasi minimal 25–30 sumber terpercaya (artikel + YouTube), dan desain UI/UX. | 1–2 Minggu |
| **Fase 1: MVP Launch (P0)** | Core learning experience | Learning Path, Lesson Viewer + YouTube timestamp, Trust Badge, Resource Library, Progress Tracker, Bookmark/Notes, dan Rubric Checklist. | 3–4 Minggu |
| **Fase 2: Interactive Practice (P1)** | Praktik & retensi | Outline & Poster Wireframe Builder, Mini-Quiz / Bedah Kasus, Admin CMS & Link Checker. | 3–4 Minggu |
| **Fase 3: Scale & Intelligence (P2)** | Diferensiasi | AI Rubric Reviewer (Paper & Poster), Kalender Lomba, dan Komunitas Peer Review. | Berkelanjutan |

---

## 10. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| **Link sumber mati atau video YouTube dihapus** | Pengalaman belajar terputus dan menurunkan kepercayaan. | Jadwalkan pengecekan link otomatis (*automated health check*) + tombol *"Laporkan Link Bermasalah"* + siapkan sumber cadangan per modul. |
| **Hambatan bahasa (banyak sumber terbaik berbahasa Inggris)** | Pengguna pemula di Indonesia kesulitan memahami materi. | Sediakan ringkasan inti & contoh terjemahan dalam Bahasa Indonesia di setiap pelajaran, serta beri label jelas `[ID]` / `[EN + Subtitle]`. |
| **Perbedaan aturan antar lomba** | Format LKTI lokal (misal PKM/PIMNAS) berbeda dengan konferensi internasional (IEEE/APA). | Pisahkan prinsip universal (*clarity, novelty, visual hierarchy*) dari aturan spesifik lomba, serta sediakan catatan *"Selalu cek guidebook lomba masing-masing"*. |
| **Isu hak cipta materi eksternal** | Pelanggaran copyright jika menyalin teks penuh artikel. | Terapkan kebijakan ketat: *curate, synthesize, embed officially, and link back* (tidak pernah copy-paste artikel penuh atau re-upload video). |

---

## 11. Pertanyaan Terbuka (Open Questions untuk Diskusi Lanjut)

Sebelum masuk ke tahap desain wireframe atau pembuatan kode, beberapa hal berikut perlu diputuskan:
1. **Target audiens paling spesifik:** Fokus utama ke **Mahasiswa Indonesia** (LKTI / PKM / PIMNAS + Konferensi) atau juga mencakup **Siswa SMA** (KIR / OPSI)?
2. **Akses pengguna:** Apakah semua materi MVP ingin **gratis & bisa diakses tanpa login** (login hanya opsional untuk simpan progres lintas perangkat), atau wajib login sejak awal?
3. **Nama & Branding:** Apakah sudah ada nama aplikasi dan nuansa visual yang diinginkan (misal: minimalis akademis seperti Notion/Linear, atau playful-modern seperti Duolingo)?
4. **Langkah berikutnya:** Setelah PRD ini disetujui, apakah kita mau langsung lanjut ke **desain arsitektur data + prototipe UI interaktif**, atau memperdalam **kurasi daftar lengkap materi & video per modul** terlebih dahulu?
