/* ==========================================================================
   ScholarCraft Landing Page — Interactive Prototype Logic
   50 Curated & Checked Resources (YouTube, University Guides, PDFs, Social)
   ========================================================================== */

const CURRICULUM = {
  paper: [
    {
      code: "A1",
      title: "Memahami Lomba & Riset Ide",
      sub: "Guidebook, rubrik juri, research gap & novelty",
      duration: "35 mnt",
      goal: "Membedah pedoman lomba secara tepat serta merumuskan masalah dan kebaruan (novelty) yang langsung menjawab kriteria juri.",
      topics: [
        "Membaca guidebook dan memetakan bobot penilaian sebelum mulai menulis",
        "Menemukan research gap dari permasalahan nyata dan studi terbaru",
        "Merumuskan pertanyaan penelitian yang fokus, spesifik, dan terukur"
      ],
      doText: "Uji idemu dengan satu pertanyaan: apa pembeda nyatanya dibanding solusi atau penelitian yang sudah ada?",
      dontText: "Memilih topik terlalu umum tanpa batasan masalah atau melenceng dari subtema resmi lomba.",
      source: {
        title: "Writing a Research Paper & Where to Begin",
        org: "Purdue OWL · Purdue University",
        tier: "Tier 1",
        format: "Artikel Panduan",
        url: "https://owl.purdue.edu/owl/general_writing/common_writing_assignments/research_papers/index.html"
      }
    },
    {
      code: "A2",
      title: "Literature Review & Sumber Kredibel",
      sub: "Google Scholar, penyaringan jurnal, matriks literatur",
      duration: "45 mnt",
      goal: "Menemukan jurnal bereputasi dengan cepat dan menyintesis penelitian terdahulu secara kritis—bukan sekadar merangkum artikel satu per satu.",
      topics: [
        "Strategi kata kunci di Google Scholar, DOAJ, dan indeks jurnal akademik",
        "Membedakan sumber primer kredibel dari blog anonim atau jurnal predator",
        "Menyusun matriks literatur untuk memperlihatkan posisi risetmu"
      ],
      doText: "Kelompokkan bacaan berdasarkan pola metode atau perdebatan temuan untuk membangun argumen.",
      dontText: "Mengutip Wikipedia, blog tanpa penulis jelas, atau menumpuk ringkasan tanpa sintesis.",
      source: {
        title: "How to Write a Literature Review: 3 Minute Step-by-Step Guide",
        org: "Scribbr · YouTube (4,4 jt tayangan)",
        tier: "Tier 3",
        format: "Video YouTube",
        url: "https://www.youtube.com/watch?v=zIYC6zG265E"
      }
    },
    {
      code: "A3",
      title: "Struktur Paper Ilmiah (IMRaD)",
      sub: "Judul, Abstrak, Pendahuluan, Metode, Hasil & Diskusi",
      duration: "60 mnt",
      goal: "Menyusun setiap bagian naskah secara logis mengikuti standar IMRaD agar alur berpikir ilmiah mudah diikuti oleh reviewer dan juri.",
      topics: [
        "Menulis judul presisi dan abstrak padat yang merangkum keseluruhan nilai riset",
        "Pendahuluan berbentuk corong (funnel) dan metodologi yang bisa direplikasi",
        "Memisahkan data objektif (Results) dari interpretasi kritis (Discussion)"
      ],
      doText: "Tulis abstrak paling akhir setelah data dan kesimpulan selesai agar seluruh angka konsisten.",
      dontText: "Mencampur opini pribadi di bagian Hasil atau menulis metode tanpa alasan pemilihan instrumen.",
      source: {
        title: "Fundamentals of Manuscript Preparation (12 Modul Gratis)",
        org: "Elsevier Researcher Academy",
        tier: "Tier 1",
        format: "Modul Resmi",
        url: "https://researcheracademy.elsevier.com/writing-research/fundamentals-manuscript-preparation"
      }
    },
    {
      code: "A4",
      title: "Gaya Penulisan Ilmiah & Anti-Plagiarisme",
      sub: "Kalimat jelas & ringkas, parafrase etis, APA 7th / Zotero",
      duration: "45 mnt",
      goal: "Menghasilkan tulisan ilmiah yang enak dibaca, ringkas, dan rapi dalam manajemen sitasi tanpa risiko plagiarisme.",
      topics: [
        "Memangkas kata mubazir dan memakai kalimat aktif yang langsung ke inti",
        "Teknik parafrase etis tanpa mengubah makna temuan penulis asli",
        "Manajemen sitasi otomatis (APA 7th / IEEE / Vancouver) memakai Zotero"
      ],
      doText: "Utamakan kejelasan kalimat dan konsistensi satu gaya sitasi dari halaman pertama hingga daftar pustaka.",
      dontText: "Menganggap kalimat yang panjang, pasif, dan rumit terdengar lebih ilmiah.",
      source: {
        title: "Writing in the Sciences (Dr. Kristin Sainani)",
        org: "Stanford Online · Free Audit",
        tier: "Tier 1",
        format: "Kursus & Video",
        url: "https://online.stanford.edu/courses/som-y0010-writing-sciences"
      }
    },
    {
      code: "A5",
      title: "Review, Proofreading & Finalisasi",
      sub: "Self-audit rubrik juri, cek konsistensi & format PKM/PIMNAS",
      duration: "30 mnt",
      goal: "Melakukan pemeriksaan akhir atas logika argumen, format teknis pedoman lomba, penomoran tabel/gambar, dan kebersihan naskah.",
      topics: [
        "Cek benang merah antara rumusan masalah, metode, hasil, dan kesimpulan",
        "Verifikasi syarat teknis pedoman (margin, batas halaman, uji similaritas & aturan AI)",
        "Pemeriksaan akhir sitasi, kualitas gambar, dan kelengkapan lampiran"
      ],
      doText: "Sisakan minimal satu hari sebelum tenggat untuk membaca ulang naskah dengan kacamata juri.",
      dontText: "Mengunggah draf pertama di menit terakhir tanpa mengecek kesesuaian format guidebook.",
      source: {
        title: "Panduan Umum PKM 2026 & Panduan PIMNAS 39",
        org: "Simbelmawa · Kemdiktisaintek RI",
        tier: "Tier 1",
        format: "PDF Resmi (ID)",
        url: "https://simbelmawa.kemdiktisaintek.go.id/portal/wp-content/uploads/2026/03/PKM-Panduan-Umum-2026_fix.pdf"
      }
    }
  ],
  poster: [
    {
      code: "B1",
      title: "Konsep & Transformasi Paper ke Poster",
      sub: "Memilih pesan inti, memangkas teks, fokus audiens juri",
      duration: "30 mnt",
      goal: "Mengubah naskah panjang menjadi media visual yang pesan utamanya langsung tertangkap juri dalam 5–10 detik pertama.",
      topics: [
        "Menentukan satu temuan utama (main takeaway) sebagai pusat perhatian",
        "Disiplin jumlah kata: target 300–500 kata, bukan salinan paragraf paper",
        "Menyesuaikan istilah teknis dengan profil juri dan pengunjung pameran"
      ],
      doText: "Rancang poster sebagai pemantik diskusi visual yang menyorot bukti paling kuat.",
      dontText: "Memadatkan seluruh isi paper dengan huruf kecil hingga poster menjadi dinding teks.",
      source: {
        title: "Poster Design CommKit & #EvenBetterPoster",
        org: "MIT Communication Lab",
        tier: "Tier 1",
        format: "Panduan Web",
        url: "https://mitcommlab.mit.edu/cee/commkit/poster-design/"
      }
    },
    {
      code: "B2",
      title: "Layout, Tipografi & Hierarki Visual",
      sub: "Klasik vs #BetterPoster vs Poster 1.5, keterbacaan jarak jauh",
      duration: "45 mnt",
      goal: "Menyusun tata letak poster yang bersih, memiliki arah baca jelas, dan tetap terbaca nyaman dari jarak 1,5–3 meter.",
      topics: [
        "Membandingkan layout 3 kolom klasik, #BetterPoster Gen 1/2, dan #EvenBetterPoster",
        "Menjaga ruang kosong (white space minimal 30%) agar mata mudah memindai",
        "Memilih font sans-serif yang bersih, judul >= 44pt, dan kontras warna tinggi"
      ],
      doText: "Batasi palet maksimal 2–3 warna harmonis dan uji keterbacaan teks sebelum dicetak.",
      dontText: "Memakai latar belakang penuh motif atau menumpuk terlalu banyak logo di area judul.",
      source: {
        title: "How to Create a Better Research Poster in Less Time",
        org: "Mike Morrison, Ph.D. · YouTube (1,4 jt tayangan)",
        tier: "Tier 2",
        format: "Video YouTube",
        url: "https://www.youtube.com/watch?v=1RwJbhkCA58"
      }
    },
    {
      code: "B3",
      title: "Visualisasi Data & Grafis Ilmiah",
      sub: "Grafik terbaca 5 detik, tutorial PowerPoint/Canva, cetak 300 DPI",
      duration: "40 mnt",
      goal: "Mengubah tabel angka yang padat menjadi grafik, diagram metode, dan visual beresolusi tinggi yang langsung menjelaskan pola temuan.",
      topics: [
        "Memilih jenis grafik yang akurat dan menghapus elemen visual yang tidak perlu",
        "Praktik langsung membuat poster ilmiah di PowerPoint atau Canva",
        "Persiapan cetak: resolusi 300 DPI, warna konsisten, dan QR code ke paper lengkap"
      ],
      doText: "Tambahkan anotasi singkat langsung pada angka puncak atau perbandingan terpenting di grafik.",
      dontText: "Menempel tangkapan layar tabel Excel buram ke kanvas poster ukuran cetak besar.",
      source: {
        title: "Scientific Poster Layout Guide (Classic vs Poster 2.0 vs 1.5)",
        org: "KU Leuven ICTS",
        tier: "Tier 1",
        format: "Panduan Web",
        url: "https://admin.kuleuven.be/icts/english/research/dissemination/sciposter/poster-layout"
      }
    },
    {
      code: "B4",
      title: "Poster Pitching & Q&A Juri",
      sub: "Elevator pitch 30 detik–2 menit & teknik menjawab pertanyaan kritis",
      duration: "35 mnt",
      goal: "Menyampaikan penjelasan lisan yang runtut di depan poster dan menjawab pertanyaan tajam dewan juri dengan tenang berbasis data.",
      topics: [
        "Alur elevator pitch 30 detik & 2 menit: Masalah → Metode → Temuan Inti → Dampak",
        "Memanfaatkan grafik pada poster sebagai penunjuk visual tanpa membaca teks",
        "Latihan menghadapi pertanyaan kritis soal validitas, keterbatasan, dan implementasi"
      ],
      doText: "Siapkan dua versi penjelasan (30 detik dan 2 menit) sesuai ritme waktu kunjungan juri.",
      dontText: "Membelakangi juri untuk membacakan teks poster kalimat demi kalimat.",
      source: {
        title: "Giving an Effective Poster Presentation (6 Golden Rules)",
        org: "Prof. George Hess (NC State) · YouTube",
        tier: "Tier 1",
        format: "Video YouTube",
        url: "https://www.youtube.com/watch?v=vMSaFUrk-FA"
      }
    }
  ]
};

/* 50 Curated Resources: 32 Verified YouTube + 12 Verified Web/PDF + 6 Cross-Verified TikTok/IG Profiles */
const RESOURCES = [
  /* === YOUTUBE: PAPER & LKTI (18) === */
  {
    title: "5 Steps of the Academic Writing Process",
    org: "Scribbr (@Scribbr-us)",
    desc: "Alur lengkap 5 tahap menulis ilmiah: Prewriting (00:20), Outlining (01:13), First Draft (01:52), Revising (02:41), hingga Proofreading (03:13).",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A1–A5",
    url: "https://www.youtube.com/watch?v=xM7sAD_oEDk"
  },
  {
    title: "How to Develop a STRONG Research Question",
    org: "Scribbr (@Scribbr-us · 1 jt views)",
    desc: "Panduan 5 langkah merumuskan pertanyaan penelitian yang tajam, 3 jenis research question, dan checklist pengujiannya.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A1",
    url: "https://www.youtube.com/watch?v=71-GucBaM8U"
  },
  {
    title: "How to Write a Literature Review: 3 Minute Step-by-Step Guide",
    org: "Scribbr (@Scribbr-us · 4,4 jt views)",
    desc: "5 langkah cepat mencari literatur, mengevaluasi sumber, menemukan gap & perdebatan, hingga menyusun struktur kajian pustaka.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A2",
    url: "https://www.youtube.com/watch?v=zIYC6zG265E"
  },
  {
    title: "How to Write a Clear & Concise Abstract",
    org: "Scribbr (@Scribbr-us · 607 rb views)",
    desc: "Cara merangkum seluruh riset ke dalam abstrak 150–300 kata: Objectives (01:13), Methods (01:56), Results (02:14), Conclusion (02:34).",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A3",
    url: "https://www.youtube.com/watch?v=lbCh94nJqIo"
  },
  {
    title: "How to Write a Research Methodology in 4 Steps",
    org: "Scribbr (@Scribbr-us · 1,5 jt views)",
    desc: "Struktur 4 tahap bab metodologi: pendekatan riset, pengumpulan data, metode analisis, dan justifikasi pilihan metode.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A3",
    url: "https://www.youtube.com/watch?v=yplWZs3dqNQ"
  },
  {
    title: "How to Write a Discussion Section",
    org: "Scribbr (@Scribbr-us · 258 rb views)",
    desc: "4 elemen inti bagian pembahasan: interpretasi hasil, implikasi temuan, keterbatasan riset, dan rekomendasi studi lanjutan.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A3",
    url: "https://www.youtube.com/watch?v=LfCGoWtF_tc"
  },
  {
    title: "How to Write a Research Paper Introduction",
    org: "Wordvice (@Wordvice · 1,1 jt views)",
    desc: "Panduan struktur corong (broad to specific), kapan menulis pendahuluan, serta daftar Do & Don't agar juri langsung paham konteks.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A3",
    url: "https://www.youtube.com/watch?v=FTC-5P1VFFU"
  },
  {
    title: "How to Write an Abstract for a Research Paper (+ Contoh Nyata)",
    org: "Wordvice (@Wordvice · 634 rb views)",
    desc: "Bedah 5 komponen wajib abstrak (Motivasi, Masalah, Metode, Hasil, Kesimpulan) lengkap dengan contoh abstrak kalimat per kalimat.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A3",
    url: "https://www.youtube.com/watch?v=JMEnRBss6V4"
  },
  {
    title: "How to Write an Effective Research Paper (Full University Seminar)",
    org: "Wordvice · Kevin J. Heintz (1,1 jt views)",
    desc: "Seminar penuh penulisan paper ilmiah dari gambaran umum (01:51), struktur IMRaD (05:50), penulisan per bagian (11:05), hingga revisi.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "A3–A4",
    url: "https://www.youtube.com/watch?v=cMJWtNDqGzI"
  },
  {
    title: "Scientific Writing Tips — Cut the Clutter & Write with Verbs",
    org: "Dr. Kristin Sainani · Stanford University",
    desc: "Kuliah menulis sains yang jernih: membedah contoh kalimat (03:01), memangkas kata berlebih (16:34), kata kerja aktif (28:15), dan Q&A.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A4",
    url: "https://www.youtube.com/watch?v=PjhmDH3u98w"
  },
  {
    title: "How To Write The Perfect Introduction To Your Research Paper",
    org: "Prof. David Stuckler (@profdavidstuckler · 128 rb views)",
    desc: "Strategi profesor dengan 400+ publikasi peer-reviewed dalam menyusun alur argumen dan gap riset di pendahuluan.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "A3",
    url: "https://www.youtube.com/watch?v=8HTQoADbbGA"
  },
  {
    title: "How To Write a Research Paper Fast and Easy (3 Tips + PEER System)",
    org: "Prof. David Stuckler (@profdavidstuckler · 91 rb views)",
    desc: "Metode dua langkah menulis cepat, teknik mulai dari bab Methods (01:45), dan sistem struktur paragraf PEER (03:20).",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "A3–A4",
    url: "https://www.youtube.com/watch?v=_bYQ6fkDC6Q"
  },
  {
    title: "How to Write a Research Paper (You're Writing It in the Wrong Order)",
    org: "Dr. Andy Stapleton (@DrAndyStapleton)",
    desc: "Urutan menulis paper paling efektif: Figures & Results dulu (01:47), Methods (09:15), Discussion (11:59), Intro (15:30), Abstract terakhir (21:45).",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "A3",
    url: "https://www.youtube.com/watch?v=A3OLu0pNEFw"
  },
  {
    title: "Zotero Tutorial — Referencing & Word/Google Docs Integration",
    org: "Georgetown University Library",
    desc: "Tutorial resmi pustakawan universitas: menyimpan sitasi (03:04), mengelola pustaka (07:51), dan integrasi otomatis di Word & Google Docs (10:50).",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A4",
    url: "https://www.youtube.com/watch?v=0s21iTUPVT4"
  },
  {
    title: "Cara Menentukan Judul Penelitian Karya Tulis Ilmiah (LKTI & PKM)",
    org: "Ilmuan Muda (@IlmuanMuda · 81 rb views)",
    desc: "Panduan praktis berbahasa Indonesia untuk merumuskan judul KTI/PKM yang spesifik, menarik perhatian juri, dan sesuai tema lomba.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "ID", module: "A1",
    url: "https://www.youtube.com/watch?v=1djUm1EYm90"
  },
  {
    title: "Cara Menulis Artikel Ilmiah dari Judul hingga Publikasi Jurnal Nasional",
    org: "Ipung Dev Academy (@ipungdevacademy · 139 rb views)",
    desc: "Penjelasan runtut berbahasa Indonesia mengenai anatomi artikel ilmiah dari judul, abstrak, isi, hingga standar publikasi bereputasi.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "ID", module: "A3–A5",
    url: "https://www.youtube.com/watch?v=2Oa-2V4KQP4"
  },
  {
    title: "Tips & Trik Menulis Karya Tulis Ilmiah untuk Lomba (LKTI & PKM)",
    org: "Versenesia / Sentosa Foundation",
    desc: "Pengenalan struktur KTI (Pendahuluan, Isi & Pembahasan, Penutup), cara memilih topik lomba, dan kaidah penulisan ilmiah bagi pemula.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "ID", module: "A1",
    url: "https://www.youtube.com/watch?v=pnn8qGFeMJU"
  },
  {
    title: "Cara Menulis Hasil Penelitian / Skripsi yang Benar (Shorts)",
    org: "Prof. Tirta Mursitama",
    desc: "Video pendek padat dari Guru Besar tentang cara menyajikan bab hasil secara objektif, urut sesuai pertanyaan riset, dengan tabel & grafik.",
    track: "paper", type: "video", formatLabel: "YouTube Shorts", tier: "Tier 2", tierClass: "tag--tier2", lang: "ID", module: "A3",
    url: "https://www.youtube.com/shorts/UuerjCDFMPw"
  },

  /* === YOUTUBE: SCIENTIFIC POSTER & PITCHING (14) === */
  {
    title: "How to Create a Better Research Poster in Less Time (Gen 1)",
    org: "Mike Morrison, Ph.D. (@MikeMorrisonPhD · 1,4 jt views)",
    desc: "Video perintis gerakan #BetterPoster: kenapa poster dinding teks gagal dan bagaimana layout temuan utama + QR code menarik lebih banyak juri.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B1–B2",
    url: "https://www.youtube.com/watch?v=1RwJbhkCA58"
  },
  {
    title: "How to Create a WAY Better Research Poster in Less Time (Gen 2)",
    org: "Mike Morrison, Ph.D. (@MikeMorrisonPhD · 327 rb views)",
    desc: "Versi lanjutan berbasis riset UX & psikologi kognitif untuk mempercepat transfer informasi dan meningkatkan kualitas diskusi di sesi poster.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B2",
    url: "https://www.youtube.com/watch?v=SYk29tnxASs"
  },
  {
    title: "What Do People Look At On Your Research Poster? (Eye-Tracking Study)",
    org: "Mike Morrison, Ph.D. (@MikeMorrisonPhD)",
    desc: "Bukti studi eye-tracking tentang pola desain poster ilmiah mana yang benar-benar dilihat pengunjung dan mana yang diabaikan.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B2",
    url: "https://www.youtube.com/watch?v=4x0SLtCVFho"
  },
  {
    title: "What Makes a Great Research Poster? [Good and Bad Examples]",
    org: "Dr. Andy Stapleton (@DrAndyStapleton · 471 rb views)",
    desc: "Perbandingan langsung poster bagus vs buruk (05:18), ciri poster unggulan (01:11), dan penerapan prinsip better poster (07:45).",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B1–B2",
    url: "https://www.youtube.com/watch?v=ZwiTqrVfDFU"
  },
  {
    title: "Making a Better Research Poster (8 Essential Tips)",
    org: "AJE Journal Experts (@journalexperts · 868 rb views)",
    desc: "8 aturan ringkas dari tim ilustrator jurnal: pangkas teks, 40% ruang kosong, palet warna, font, judul ringkas, dan sederhanakan grafik.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B1–B3",
    url: "https://www.youtube.com/watch?v=AwMFhyH7_5g"
  },
  {
    title: "How to Make a Good Research Poster in PowerPoint (Full Walkthrough)",
    org: "Simplified Science (@simplifiedsciencevideos · 72 rb views)",
    desc: "Tutorial lengkap langkah demi langkah: setup ukuran slide (00:10), teks (02:05), gambar/diagram (07:48), grafik data (11:33), dan export cetak (16:22).",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "B2–B3",
    url: "https://www.youtube.com/watch?v=_eUDO13iGU4"
  },
  {
    title: "How to Make a Research Poster in PowerPoint (Like a Scientific Illustrator)",
    org: "DrawBioMed (@DrawBioMed · 75 rb views)",
    desc: "Tips ilustrator sains: pengaturan ukuran slide (00:19), ukuran teks & pilihan font (02:21), format gambar (03:20), plus daftar situs ikon sains gratis.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B2–B3",
    url: "https://www.youtube.com/watch?v=VY39TavJJNo"
  },
  {
    title: "How to Create a Research Poster Using Canva (Step-by-Step Guide)",
    org: "GrowWithRachel (@GrowWithRachel)",
    desc: "Tutorial praktis membuat poster penelitian profesional di Canva dari nol, menyusun struktur konten hingga penataan elemen visual.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "B2–B3",
    url: "https://www.youtube.com/watch?v=NNP12Z1lfdM"
  },
  {
    title: "Cara Membuat Poster Ilmiah Pakai Canva (Bahasa Indonesia)",
    org: "Sinau Farmasi & Desain (@sinaufarmasidesain · 15 rb views)",
    desc: "Praktik langsung berbahasa Indonesia mendesain poster ilmiah kesehatan/riset menggunakan Canva agar rapi dan mudah diikuti pemula.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "ID", module: "B2–B3",
    url: "https://www.youtube.com/watch?v=mN9oquZ1ATQ"
  },
  {
    title: "Bedah Desain Poster Medali Emas PIMNAS & Brainstorming Ide",
    org: "Dendi Adi Saputra (@DendiAdiSaputra · 43 rb views)",
    desc: "Analisis langsung contoh poster pemenang Medali Emas PIMNAS: bagaimana komposisi visual, alur informasi, dan pesan utamanya memikat juri.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "ID", module: "B1–B2",
    url: "https://www.youtube.com/watch?v=YGeeTft3Ots"
  },
  {
    title: "Giving an Effective Poster Presentation (6 Golden Rules)",
    org: "Prof. George Hess · NC State University (986 rb views)",
    desc: "Klasik terbaik untuk presentasi poster: jangan membaca poster, gunakan visual sebagai pemandu, kontak mata, dan cara jujur saat tidak tahu jawaban.",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "B4",
    url: "https://www.youtube.com/watch?v=vMSaFUrk-FA"
  },
  {
    title: "How To Present Research Posters to Any Audience",
    org: "Science Grad School Coach (@SciGradCoach)",
    desc: "Cara menyesuaikan gaya presentasi untuk 4 tipe pengunjung/juri: Engaged (00:48), Questioning (03:20), Inquisition/Kritis (04:45), dan Passing By (07:13).",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B4",
    url: "https://www.youtube.com/watch?v=-FC_vjSrpiE"
  },
  {
    title: "How To Give a Conference Poster Presentation (30s & 2-Min Pitch)",
    org: "XploreBio (@XploreBio)",
    desc: "Panduan berjenjang: Level 1 overview 30 detik (05:00), Level 2 narasi 2 menit (06:15), bahasa tubuh (09:00), dan menangani pertanyaan juri (10:30).",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B4",
    url: "https://www.youtube.com/watch?v=5Kkco-OgmrA"
  },
  {
    title: "How To Give An Effective Poster Presentation (7 Mistakes + 30s Pitch)",
    org: "Dr. Andy Stapleton (@DrAndyStapleton)",
    desc: "Membahas 7 kesalahan desain & presentasi poster (termasuk warna, grafik copy-paste) plus struktur elevator pitch 30 detik (11:59).",
    track: "poster", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B2 & B4",
    url: "https://www.youtube.com/watch?v=4SNFobStTRQ"
  },

  /* === ARTIKEL WEB, UNIVERSITAS & PDF RESMI (12) === */
  {
    title: "Writing a Research Paper & Research Overview",
    org: "Purdue OWL · Purdue University",
    desc: "Panduan komprehensif dari Purdue University: perbedaan analitis vs argumentatif, memilih topik, memahami audiens, hingga langkah awal riset.",
    track: "paper", type: "article", formatLabel: "Artikel Web", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A1–A3",
    url: "https://owl.purdue.edu/owl/general_writing/common_writing_assignments/research_papers/index.html"
  },
  {
    title: "APA Formatting and Style Guide (7th Edition)",
    org: "Purdue OWL · Purdue University",
    desc: "Rujukan lengkap sitasi dalam teks, daftar pustaka jurnal/buku/media online, penulisan tabel & gambar, hingga contoh paper APA 7th.",
    track: "paper", type: "article", formatLabel: "Panduan Sitasi", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A4",
    url: "https://owl.purdue.edu/owl/research_and_citation/apa_style/apa_formatting_and_style_guide/index.html"
  },
  {
    title: "Fundamentals of Manuscript Preparation (12 Modul & Webinar)",
    org: "Elsevier Researcher Academy",
    desc: "Kumpulan 12 modul resmi (4+ jam): struktur artikel, menulis abstrak tajam, visualisasi data, visual abstract, hingga manajemen referensi.",
    track: "paper", type: "article", formatLabel: "Modul Resmi", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A3–A4",
    url: "https://researcheracademy.elsevier.com/writing-research/fundamentals-manuscript-preparation"
  },
  {
    title: "Writing in the Sciences — Silabus 8 Minggu (Free Audit)",
    org: "Stanford Online · Dr. Kristin Sainani",
    desc: "Kursus resmi Stanford School of Medicine (bisa diaudit gratis di Coursera): minggu 1–4 gaya penulisan efektif, minggu 5–8 manuskrip ilmiah & etika.",
    track: "paper", type: "article", formatLabel: "Kursus Online", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A4",
    url: "https://online.stanford.edu/courses/som-y0010-writing-sciences"
  },
  {
    title: "How to Write a Research Paper: Beginner's Guide + 14-Item Checklist",
    org: "Scribbr Knowledge Base",
    desc: "Panduan tertulis lengkap dari riset awal, tesis, outline, draf pertama, revisi 2 lapis, hingga checklist interaktif 14 poin & slide kuliah gratis.",
    track: "paper", type: "article", formatLabel: "Artikel Web", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A1–A5",
    url: "https://www.scribbr.com/category/research-paper/"
  },
  {
    title: "Buku Panduan Umum Program Kreativitas Mahasiswa (PKM) 2026",
    org: "Simbelmawa · Kemdiktisaintek RI",
    desc: "Dokumen PDF resmi pemerintah: kriteria 10 bidang PKM, luaran wajib artikel ilmiah, ketentuan penggunaan AI (hlm. 16), dan uji similaritas.",
    track: "paper", type: "article", formatLabel: "PDF Resmi", tier: "Tier 1", tierClass: "tag--tier1", lang: "ID", module: "A1 & A5",
    url: "https://simbelmawa.kemdiktisaintek.go.id/portal/wp-content/uploads/2026/03/PKM-Panduan-Umum-2026_fix.pdf"
  },
  {
    title: "Panduan PIMNAS 39 Tahun 2026 (+ Formulir Penilaian Artikel & Poster)",
    org: "Kemdiktisaintek / Universitas Diponegoro",
    desc: "PDF resmi berisi tata tertib presentasi, tata kelola poster ilmiah (Bab 4.6), penilaian poster (Bab 4.10), artikel ilmiah, dan lampiran rubrik juri.",
    track: "poster", type: "article", formatLabel: "PDF Resmi", tier: "Tier 1", tierClass: "tag--tier1", lang: "ID", module: "A5 & B1–B4",
    url: "https://pimnas39.undip.ac.id/wp-content/uploads/2026/10/Panduan-PIMNAS_39_2026.pdf"
  },
  {
    title: "Poster Design CommKit — Kriteria Sukses, Tipografi & Pitch 20 Detik",
    org: "MIT Communication Lab (CEE)",
    desc: "Panduan resmi MIT mengenai tujuan poster, ukuran font baca jarak jauh, pemilihan kontras warna, penggunaan grafik, dan latihan pitch 20 detik.",
    track: "poster", type: "article", formatLabel: "Panduan Web", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "B1–B2",
    url: "https://mitcommlab.mit.edu/cee/commkit/poster-design/"
  },
  {
    title: "Towards an #EvenBetterPoster: Evaluasi Pro-Kontra & Template MIT",
    org: "MIT Biological Engineering CommLab",
    desc: "Analisis mendalam kelebihan & kekurangan #BetterPoster serta sketsa template #EvenBetterPoster yang menyeimbangkan visual menarik dan bukti ilmiah.",
    track: "poster", type: "article", formatLabel: "Panduan Web", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "B2",
    url: "https://mitcommlab.mit.edu/be/2023/09/27/toward-an-evenbetterposter-improving-the-betterposter-template/"
  },
  {
    title: "Poster Design — Video 50 Menit + PDF Rubric Evaluating Scientific Posters",
    org: "Harvard Catalyst · Writing & Communication Center",
    desc: "Sesi penuh Dr. Cheryl Vaughan tentang desain poster & visualisasi data, lengkap dengan handout PDF kualitas poster dan rubrik penilaian resmi.",
    track: "poster", type: "article", formatLabel: "Panduan & PDF", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "B2–B4",
    url: "https://catalyst.harvard.edu/writing-communication-center/poster-design/"
  },
  {
    title: "Scientific Poster Layout — Perbandingan Classic vs Poster 2.0 vs Poster 1.5",
    org: "KU Leuven ICTS",
    desc: "Panduan terperinci tentang evolusi 3 gaya tata letak poster ilmiah (Klasik, Better Poster 2.0, Butter Poster 1.5), kapan memilih masing-masing, & daftar template.",
    track: "poster", type: "article", formatLabel: "Panduan Web", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "B2–B3",
    url: "https://admin.kuleuven.be/icts/english/research/dissemination/sciposter/poster-layout"
  },
  {
    title: "How to Make an Academic Poster: 8 Steps, Layout Table & Common Mistakes",
    org: "Academia Insider · Dr. Andy Stapleton",
    desc: "Panduan terbaru (Des 2026) dengan tabel perbandingan layout Traditional vs Better Poster vs Hybrid serta tabel 7 kesalahan umum & cara memperbaikinya.",
    track: "poster", type: "article", formatLabel: "Artikel Web", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "B1–B3",
    url: "https://academiainsider.com/how-to-make-an-academic-poster/"
  },

  /* === TIKTOK & INSTAGRAM REELS — AKUN KREATOR RESMI TERVERIFIKASI DARI YOUTUBE (6) === */
  {
    title: "Prof. Tirta Mursitama — TikTok (@tirtamursitama)",
    org: "Guru Besar & Edukator Riset Indonesia",
    desc: "Video pendek tips metodologi, penulisan bab hasil/pendahuluan karya ilmiah, dan persiapan presentasi. (Akun resmi dari kanal YouTube; buka via app/login TikTok).",
    track: "paper", type: "social", formatLabel: "TikTok", tier: "Akun Resmi", tierClass: "tag--social", lang: "ID", module: "A1–A4",
    url: "https://www.tiktok.com/@tirtamursitama"
  },
  {
    title: "Science Grad School Coach — TikTok (@scigradcoach)",
    org: "Dr. Alana Rister · Edukator Riset",
    desc: "Klip singkat cara menulis paper ilmiah, manajemen riset, dan tips presentasi poster konferensi. (Akun resmi dari kanal YouTube; buka via app/login TikTok).",
    track: "poster", type: "social", formatLabel: "TikTok", tier: "Akun Resmi", tierClass: "tag--social", lang: "EN", module: "A3 & B4",
    url: "https://www.tiktok.com/@scigradcoach"
  },
  {
    title: "Scribbr — Instagram Reels (@scribbr_)",
    org: "Scribbr Academic Writing",
    desc: "Reels & karosel singkat tentang sitasi APA 7th, menghindari plagiarisme, dan penulisan abstrak. (Akun resmi dari kanal YouTube; buka via app/login IG).",
    track: "paper", type: "social", formatLabel: "IG Reels", tier: "Akun Resmi", tierClass: "tag--social", lang: "EN", module: "A3–A4",
    url: "https://www.instagram.com/scribbr_/"
  },
  {
    title: "DrawBioMed — Instagram (@drawbiomed)",
    org: "Scientific Illustrator & Poster Designer",
    desc: "Tips visualisasi data, grafik ilmiah, dan tata letak poster profesional untuk presentasi riset. (Akun resmi dari kanal YouTube; buka via app/login IG).",
    track: "poster", type: "social", formatLabel: "IG Reels", tier: "Akun Resmi", tierClass: "tag--social", lang: "EN", module: "B2–B3",
    url: "https://www.instagram.com/drawbiomed/"
  },
  {
    title: "Ilmuan Muda — Instagram (@ilmuan_muda)",
    org: "Komunitas Karya Tulis Ilmiah Indonesia",
    desc: "Tips singkat lomba LKTI/KTI, pencarian ide riset, dan penentuan judul karya ilmiah mahasiswa/pelajar. (Akun resmi dari kanal YouTube; buka via app/login IG).",
    track: "paper", type: "social", formatLabel: "IG Reels", tier: "Akun Resmi", tierClass: "tag--social", lang: "ID", module: "A1",
    url: "https://www.instagram.com/ilmuan_muda/"
  },
  {
    title: "Sentosa Foundation — Instagram (@sentosafoundation)",
    org: "Penyelenggara & Edukasi LKTI Indonesia",
    desc: "Konten singkat edukasi penulisan KTI, esai ilmiah, dan informasi kompetisi ilmiah pelajar/mahasiswa. (Akun resmi dari kanal YouTube; buka via app/login IG).",
    track: "paper", type: "social", formatLabel: "IG Reels", tier: "Akun Resmi", tierClass: "tag--social", lang: "ID", module: "A1",
    url: "https://www.instagram.com/sentosafoundation/"
  }
];

const RUBRICS = {
  paper: [
    {
      id: "p1",
      title: "Judul spesifik dan abstrak memuat Masalah, Metode, serta Hasil Utama",
      why: "Juri menyaring puluhan hingga ratusan karya di tahap awal terutama dari kekuatan judul dan kepadatan abstrak.",
      checked: true
    },
    {
      id: "p2",
      title: "Pendahuluan menunjukkan research gap dan kebaruan (novelty) yang jelas",
      why: "Kebaruan dan urgensi masalah umumnya menyumbang bobot 25–35% dalam rubrik penilaian LKTI dan paper competition.",
      checked: true
    },
    {
      id: "p3",
      title: "Metodologi cukup rinci untuk direplikasi oleh pembaca lain",
      why: "Menunjukkan ketelitian ilmiah bahwa hasil diperoleh lewat prosedur terukur, bukan sekadar asumsi.",
      checked: false
    },
    {
      id: "p4",
      title: "Diskusi membandingkan temuan dengan studi primer dan mengakui keterbatasan",
      why: "Membedakan draf pemula dengan naskah kompetitif yang objektif, kritis, dan jujur secara akademik.",
      checked: false
    },
    {
      id: "p5",
      title: "Sitasi konsisten (APA/IEEE), mayoritas jurnal mutakhir, dan bebas plagiarisme",
      why: "Daftar pustaka yang tidak konsisten atau kemiripan teks tinggi dapat langsung menggugurkan naskah.",
      checked: false
    }
  ],
  poster: [
    {
      id: "s1",
      title: "Pesan utama (key takeaway) bisa ditangkap dalam 5–10 detik dari jarak 2 meter",
      why: "Juri pameran poster meninjau banyak peserta dalam waktu singkat—hierarki visual menentukan kesan pertama.",
      checked: true
    },
    {
      id: "s2",
      title: "Teks ringkas (300–500 kata) dengan ruang kosong minimal 30%",
      why: "Ruang kosong menjaga kenyamanan mata dan membuat alur baca poster terasa rapi serta terencana.",
      checked: false
    },
    {
      id: "s3",
      title: "Grafik dan diagram bersih, beresolusi 300 DPI, menggantikan tabel panjang",
      why: "Visualisasi data menyampaikan tren dan perbandingan bukti jauh lebih cepat daripada tabel angka mentah.",
      checked: true
    },
    {
      id: "s4",
      title: "Ukuran font isi cukup besar (minimal 28pt) dengan kontras warna tinggi",
      why: "Menjamin teks tetap mudah dibaca dalam kondisi pencahayaan ruang pameran yang beragam.",
      checked: false
    },
    {
      id: "s5",
      title: "Ada QR code ke paper/lampiran dan skrip elevator pitch 2 menit siap dilatih",
      why: "Memungkinkan juri mengecek detail teknis tanpa memenuhi poster, sekaligus memperkuat sesi tanya jawab.",
      checked: false
    }
  ]
};

let activeTrack = "paper";
let activeModuleIndex = 0;
let activeFilter = "all";
let searchQuery = "";
let activeRubric = "paper";

const mobileToggle = document.getElementById("mobile-menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const focusButtons = document.querySelectorAll(".focus-pill");
const focusHint = document.getElementById("focus-hint");

const specimenTabs = document.querySelectorAll(".specimen-tab[role='tab'][aria-controls]");
const specimenPaper = document.getElementById("specimen-paper");
const specimenPoster = document.getElementById("specimen-poster");
const specimenTag = document.getElementById("specimen-tag");

const trackTabs = document.querySelectorAll(".track-btn");
const moduleListEl = document.getElementById("module-list");
const moduleDetailEl = document.getElementById("module-detail");

const filterBtns = document.querySelectorAll(".filter-btn");
const resourceSearchEl = document.getElementById("resource-search");
const resourceGridEl = document.getElementById("resource-grid");
const resourceCountEl = document.getElementById("resource-count");

const rubricTabs = document.querySelectorAll("[data-rubric]");
const rubricChecklistEl = document.getElementById("rubric-checklist");
const readinessScoreEl = document.getElementById("readiness-score");
const readinessFillEl = document.getElementById("readiness-fill");
const readinessBarEl = document.getElementById("readiness-bar");
const readinessStatusEl = document.getElementById("readiness-status");
const readinessAdviceEl = document.getElementById("readiness-advice");

/* Mobile Navigation */
if (mobileToggle && mobileDrawer) {
  mobileToggle.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("is-open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("is-open");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* Specimen & Hero Focus Sync */
function selectSpecimen(kind) {
  const isPoster = kind === "poster";
  specimenPaper.hidden = isPoster;
  specimenPoster.hidden = !isPoster;
  document.getElementById("tab-specimen-paper").setAttribute("aria-selected", String(!isPoster));
  document.getElementById("tab-specimen-poster").setAttribute("aria-selected", String(isPoster));
  specimenTag.textContent = isPoster ? "Format #BetterPoster" : "Standar IMRaD";
}

focusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const focus = btn.dataset.focus;
    focusButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

    if (focus === "paper") {
      focusHint.textContent = "Jalur disarankan: Track A (5 modul · estimasi 3,5 jam belajar)";
      selectSpecimen("paper");
      switchTrack("paper");
    } else if (focus === "poster") {
      focusHint.textContent = "Jalur disarankan: Track B (4 modul · estimasi 2,5 jam belajar)";
      selectSpecimen("poster");
      switchTrack("poster");
    } else {
      focusHint.textContent = "Jalur disarankan: Track A lalu Track B (9 modul · estimasi 6 jam belajar)";
      selectSpecimen("paper");
      switchTrack("paper");
    }
  });
});

specimenTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("aria-controls") === "specimen-poster" ? "poster" : "paper";
    selectSpecimen(target);
  });
});

/* Curriculum Master-Detail */
function renderModuleDetail(mod) {
  const tierClass =
    mod.source.tier === "Tier 1"
      ? "tag--tier1"
      : mod.source.tier === "Tier 2"
      ? "tag--tier2"
      : "tag--tier3";

  moduleDetailEl.innerHTML = `
    <div class="module-sheet__meta">
      <span class="tag ${tierClass}">Modul ${mod.code} · ${mod.source.tier}</span>
      <span>Estimasi ${mod.duration}</span>
    </div>
    <h3 class="heading-md">${mod.title}</h3>
    <p class="module-sheet__goal">${mod.goal}</p>

    <h4 class="sheet-heading">Materi Inti</h4>
    <ul class="topic-list">
      ${mod.topics.map((t) => `<li>${t}</li>`).join("")}
    </ul>

    <div class="do-dont">
      <div class="do-dont__item do-dont__item--do">
        <span class="do-dont__label">Lakukan (Standar Juri)</span>
        ${mod.doText}
      </div>
      <div class="do-dont__item do-dont__item--dont">
        <span class="do-dont__label">Hindari</span>
        ${mod.dontText}
      </div>
    </div>

    <h4 class="sheet-heading">Referensi Primer</h4>
    <div class="source-callout">
      <div>
        <div class="source-callout__title">${mod.source.title}</div>
        <div class="source-callout__org">${mod.source.org} · ${mod.source.format}</div>
      </div>
      <a href="${mod.source.url}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">Buka Sumber ↗</a>
    </div>
  `;
}

function renderModules() {
  const list = CURRICULUM[activeTrack];
  moduleListEl.innerHTML = list
    .map(
      (mod, idx) => `
      <button type="button" class="module-btn" role="option" aria-selected="${idx === activeModuleIndex}" data-index="${idx}">
        <span class="module-btn__code">${mod.code}</span>
        <span>
          <span class="module-btn__title">${mod.title}</span>
          <span class="module-btn__sub">${mod.sub}</span>
        </span>
        <span class="module-btn__dur">${mod.duration}</span>
      </button>
    `
    )
    .join("");

  moduleListEl.querySelectorAll(".module-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeModuleIndex = Number(btn.dataset.index);
      renderModules();
    });
  });

  renderModuleDetail(list[activeModuleIndex]);
}

function switchTrack(track) {
  activeTrack = track;
  activeModuleIndex = 0;
  trackTabs.forEach((tab) => tab.setAttribute("aria-selected", String(tab.dataset.track === track)));
  renderModules();
}

trackTabs.forEach((tab) => tab.addEventListener("click", () => switchTrack(tab.dataset.track)));

/* Scannable Academic Resource Index with Filter + Search */
function renderResources() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = RESOURCES.filter((item) => {
    let matchesFilter = true;
    if (activeFilter === "paper" || activeFilter === "poster") {
      matchesFilter = item.track === activeFilter;
    } else if (activeFilter === "id") {
      matchesFilter = item.lang === "ID";
    } else if (activeFilter !== "all") {
      matchesFilter = item.type === activeFilter;
    }

    if (!matchesFilter) return false;
    if (!q) return true;

    const hay = `${item.title} ${item.org} ${item.desc} ${item.formatLabel} ${item.module} ${item.lang}`.toLowerCase();
    return hay.includes(q);
  });

  resourceCountEl.textContent = `Menampilkan ${filtered.length} dari ${RESOURCES.length} sumber terkurasi`;

  if (filtered.length === 0) {
    resourceGridEl.innerHTML = `<div class="directory-empty">Tidak ada sumber yang cocok dengan pencarian "${searchQuery}". Coba kata kunci lain atau pilih filter "Semua".</div>`;
    return;
  }

  resourceGridEl.innerHTML = filtered
    .map(
      (item) => `
      <article class="resource-row">
        <div>
          <h3 class="resource-row__title">${item.title}</h3>
          <p class="resource-row__desc">${item.desc}</p>
        </div>
        <div class="resource-row__meta">
          <span class="resource-row__org">${item.org}</span>
          <span class="resource-row__sub">${item.formatLabel} · ${item.lang} · Modul ${item.module}</span>
        </div>
        <div class="resource-row__action">
          <span class="tag ${item.tierClass}">${item.tier}</span>
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="resource-link">Buka ↗</a>
        </div>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    renderResources();
  });
});

if (resourceSearchEl) {
  resourceSearchEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderResources();
  });
}

/* Interactive Rubric Checklist */
function updateScore() {
  const items = RUBRICS[activeRubric];
  const checkedCount = items.filter((i) => i.checked).length;
  const pct = Math.round((checkedCount / items.length) * 100);

  readinessScoreEl.textContent = `${pct}%`;
  readinessFillEl.style.width = `${pct}%`;
  readinessBarEl.setAttribute("aria-valuenow", String(pct));

  if (pct === 100) {
    readinessStatusEl.textContent = "Siap Submit & Presentasi";
    readinessAdviceEl.textContent =
      "Seluruh kriteria inti sudah terpenuhi. Lakukan satu kali proofreading terakhir dan pastikan format sesuai pedoman lomba.";
  } else if (pct >= 60) {
    readinessStatusEl.textContent = "Fondasi Kuat, Tinggal Lengkapi Detail";
    readinessAdviceEl.textContent =
      "Karyamu sudah berada di jalur yang benar. Bereskan 1–2 poin tersisa agar naskah atau poster makin sulit dicela juri.";
  } else if (pct >= 20) {
    readinessStatusEl.textContent = "Perlu Penguatan Struktur & Bukti";
    readinessAdviceEl.textContent =
      "Tinjau poin yang belum tercentang lalu buka modul terkait untuk memperkuat argumen ilmiah dan kepatuhan format sebelum pengumpulan.";
  } else {
    readinessStatusEl.textContent = "Mulai dari Dasar Kurikulum";
    readinessAdviceEl.textContent =
      "Belum ada kriteria yang terpenuhi—langkah tercepat adalah mulai dari Modul A1 (Paper) atau Modul B1 (Poster).";
  }
}

function renderRubric() {
  const items = RUBRICS[activeRubric];
  rubricChecklistEl.innerHTML = items
    .map(
      (item, idx) => `
      <label class="check-row ${item.checked ? "is-checked" : ""}" for="chk-${item.id}">
        <input type="checkbox" id="chk-${item.id}" data-idx="${idx}" ${item.checked ? "checked" : ""} />
        <span>
          <span class="check-row__title">${item.title}</span>
          <span class="check-row__why">${item.why}</span>
        </span>
      </label>
    `
    )
    .join("");

  rubricChecklistEl.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.addEventListener("change", () => {
      const idx = Number(input.dataset.idx);
      RUBRICS[activeRubric][idx].checked = input.checked;
      input.closest(".check-row").classList.toggle("is-checked", input.checked);
      updateScore();
    });
  });

  updateScore();
}

rubricTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeRubric = tab.dataset.rubric;
    rubricTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    renderRubric();
  });
});

// Initial Render
renderModules();
renderResources();
renderRubric();
