/* ==========================================================================
   ScholarCraft — Interactive Learning & Paper Writing Studio
   12 Modules · 6-Part Paper Studio · 58 Verified Resources · 3-Mode Rubric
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
        "Membaca guidebook dan memetakan bobot penilaian juri sebelum mulai menulis",
        "Menemukan research gap dari kegagalan solusi eksisting dan data lokasi nyata",
        "Merumuskan 3–4 tujuan penelitian yang fokus, kuantitatif, dan terukur"
      ],
      doText: "Uji idemu dengan satu pertanyaan: apa pembeda nyatanya dibanding solusi yang sudah pernah dicoba di lapangan?",
      dontText: "Memilih topik terlalu umum tanpa data dasar lokasi atau melenceng dari subtema resmi lomba.",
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
      sub: "Google Scholar, penyaringan jurnal primer, matriks literatur",
      duration: "45 mnt",
      goal: "Menemukan jurnal bereputasi dengan cepat dan menyintesis penelitian terdahulu secara kritis—bukan sekadar merangkum artikel satu per satu.",
      topics: [
        "Strategi kata kunci di Google Scholar, DOAJ, ScienceDirect, dan indeks jurnal akademik",
        "Membedakan jurnal peer-reviewed & laporan riset resmi (mis. Deltares/IEEE) dari blog anonim",
        "Menyusun matriks literatur untuk memetakan celah metode dan parameter desain"
      ],
      doText: "Kelompokkan literatur berdasarkan pola kegagalan, metode, atau rentang angka parameter untuk membangun argumen.",
      dontText: "Mengutip Wikipedia, blog tanpa penulis jelas, atau menumpuk ringkasan artikel tanpa sintesis.",
      source: {
        title: "How to Write a Literature Review: 3 Minute Step-by-Step Guide",
        org: "Scribbr · YouTube (4,4 jt views)",
        tier: "Tier 3",
        format: "Video YouTube",
        url: "https://www.youtube.com/watch?v=zIYC6zG265E"
      }
    },
    {
      code: "A3",
      title: "Struktur Paper: IMRaD & Engineering Design",
      sub: "IMRaD eksperimen vs Engineering Design + Policy Framework Paper",
      duration: "55 mnt",
      goal: "Memilih arsitektur paper yang tepat: IMRaD standar untuk eksperimen, atau 6-bab Engineering Design (Site Diagnostics → Integrated Method → Sizing → Policy) untuk paper rekayasa.",
      topics: [
        "Anatomi IMRaD vs Engineering Design Paper (Diagnosis Lokasi → Kriteria Keputusan → Desain Teknis → Jalur Kebijakan)",
        "Urutan menulis anti-buntu: kunci angka & gambar dulu, lalu Metode/Hasil, baru Intro & Abstrak terakhir",
        "Menjaga benang merah agar setiap tujuan di Pendahuluan terjawab eksplisit di Hasil & Kesimpulan"
      ],
      doText: "Buat 1 tabel ringkas Design Input Parameters di Bab 2/3 agar seluruh data dasar mudah diverifikasi juri.",
      dontText: "Memaksa paper desain rekayasa ke format bab yang kaku sehingga alur perhitungan tidak nyambung.",
      source: {
        title: "Structure Your Paper — Conference & Engineering Paper Standards",
        org: "IEEE Author Center",
        tier: "Tier 1",
        format: "Panduan Resmi",
        url: "https://conferences.ieeeauthorcenter.ieee.org/write-your-paper/structure-your-paper/"
      }
    },
    {
      code: "A4",
      title: "Metodologi Kuantitatif, Persamaan & Sensitivitas",
      sub: "Menulis rumus, satuan SI, batas validitas, AHP & sensitivity analysis",
      duration: "55 mnt",
      goal: "Menuliskan persamaan teknis, asumsi parameter, dan uji sensitivitas secara ketat sehingga perhitunganmu tahan uji di hadapan juri ahli.",
      topics: [
        "Standar penulisan persamaan bernomor, definisi setiap simbol/variabel, dan konsistensi satuan SI",
        "Menyatakan asumsi desain & batas validitas rumus (mis. gelombang dangkal, daya dukung tanah lunak, CR < 0,1 pada AHP)",
        "Menyusun Sensitivity Analysis & Break-Even Analysis untuk menguji ketahanan desain pada skenario ekstrem"
      ],
      doText: "Tunjukkan secara transparan rentang validitas rumus yang kamu pakai dan buktikan apakah kondisi lokasimu masuk ke rentang tersebut.",
      dontText: "Menempel rumus dari jurnal lain tanpa menjelaskan satuan, asumsi input, atau batas keberlakuannya.",
      source: {
        title: "Fundamentals of Manuscript Preparation (12 Modul & Webinar)",
        org: "Elsevier Researcher Academy",
        tier: "Tier 1",
        format: "Modul Resmi",
        url: "https://researcheracademy.elsevier.com/writing-research/fundamentals-manuscript-preparation"
      }
    },
    {
      code: "A5",
      title: "Gambar Teknis, Peta, Cross-Section & Grafik",
      sub: "Self-contained caption, peta GIS, cross-section, metro map & DPI",
      duration: "50 mnt",
      goal: "Merancang gambar akademik berstandar jurnal—peta lokasi, skema cross-section, kurva sensitivitas, dan diagram alur—yang langsung terbaca tanpa membingungkan juri.",
      topics: [
        "Prinsip signal-to-noise ratio (MIT): 1 gambar = 1 pesan utama + bukti visual yang bersih tanpa chartjunk",
        "Merancang figure teknis: peta GIS, cross-section sebelum/sesudah desain, grafik sensitivitas, dan diagram jalur kebijakan",
        "Menulis caption yang berdiri sendiri (kalimat pertama = pesan utama) dan standar grafis ramah buta warna / cetak 300 DPI"
      ],
      doText: "Susun seluruh alur Bab Hasil mengikuti urutan Figure 1 sampai Figure terakhir; juri ahli sering menilai paper dari gambarnya dulu.",
      dontText: "Memakai grafik default Excel berantakan, label sumbu tanpa satuan, atau teks dalam gambar terlalu kecil saat dicetak.",
      source: {
        title: "Figure Design CommKit — Signal-to-Noise & Caption Standards",
        org: "MIT Biological Engineering CommLab",
        tier: "Tier 1",
        format: "Panduan Web",
        url: "https://mitcommlab.mit.edu/be/commkit/figure-design/"
      }
    },
    {
      code: "A6",
      title: "Gaya Penulisan, Sitasi Zotero & AI Disclosure",
      sub: "Concise scientific writing, APA 7th/IEEE & deklarasi AI resmi",
      duration: "45 mnt",
      goal: "Menulis kalimat ilmiah yang ringkas dan presisi, mengelola sitasi otomatis via Zotero, serta menyusun AI Disclosure Statement sesuai etika jurnal modern.",
      topics: [
        "Memangkas kata mubazir (cut the clutter) dan menggunakan kata kerja aktif yang tegas",
        "Sitasi otomatis bebas salah format (APA 7th / IEEE) memakai Zotero di Word & Google Docs",
        "Aturan etis penggunaan Generative AI (Elsevier/MIT/PKM 2026) dan template resmi AI Disclosure Statement"
      ],
      doText: "Gunakan AI hanya untuk cek grammar/bahasa dan selalu catat penggunaannya secara jujur di bagian AI Disclosure sebelum References.",
      dontText: "Membiarkan AI mengarang sitasi/angka atau menulis nama internal/tidak resmi pada pernyataan AI Disclosure.",
      source: {
        title: "Using Generative AI for Scientific Writing & Journal Policies",
        org: "MIT CEE Communication Lab",
        tier: "Tier 1",
        format: "Panduan Kebijakan",
        url: "https://mitcommlab.mit.edu/cee/2026/11/01/using-generative-ai-for-your-scientific-writing-be-aware-of-journal-policies/"
      }
    },
    {
      code: "A7",
      title: "Kelayakan, Keterbatasan & Antisipasi Juri",
      sub: "Constructability, estimasi biaya siklus hidup, trade-offs & limitations",
      duration: "40 mnt",
      goal: "Memperkuat Bab Diskusi dengan komparasi jujur terhadap solusi eksisting, kelayakan konstruksi/biaya, serta antisipasi pertanyaan teknis paling tajam dari juri.",
      topics: [
        "Menyusun tabel perbandingan solusi usulan vs solusi eksisting (umur layanan, biaya, perawatan, risiko)",
        "Membahas constructability di lapangan, estimasi CAPEX/OPEX indikatif, dan skema tata kelola",
        "Mengakui keterbatasan studi secara dewasa (data sekunder, kebutuhan uji fisik/bor tanah) sebagai rekomendasi pilot project"
      ],
      doText: "Tutup celah serangan juri lebih dulu dengan mengakui keterbatasan studi secara jujur dan menawarkan langkah validasi konkret.",
      dontText: "Mengklaim solusi usulanmu 100% sempurna tanpa membahas biaya pemeliharaan, risiko lapangan, atau batasan asumsi.",
      source: {
        title: "Journal Article: Results & Evidence-Based Narrative",
        org: "MIT Mechanical Engineering CommLab",
        tier: "Tier 1",
        format: "Panduan Web",
        url: "https://mitcommlab.mit.edu/meche/commkit/journal-article-results/"
      }
    },
    {
      code: "A8",
      title: "Transisi Abstrak → Full Paper & Proofreading",
      sub: "Update angka nyata di abstrak final, cek 3 lapis & kepatuhan guidebook",
      duration: "35 mnt",
      goal: "Mengubah abstrak tahap proposal menjadi abstrak full paper berbasis angka nyata, serta menuntaskan inspeksi 3 lapis sebelum submission.",
      topics: [
        "Mengganti kalimat prospektif ('is expected to yield') menjadi angka hasil perhitungan nyata di abstrak final",
        "Proofreading 3 lapis: (1) Benang merah logika, (2) Simbol/satuan/tabel/URL referensi, (3) Tata bahasa, typo & batas kata/halaman",
        "Verifikasi pedoman resmi lomba (format title case, Keywords, uji similaritas, dan kelengkapan lampiran)"
      ],
      doText: "Cek manual setiap URL/DOI di daftar pustaka, pastikan tidak ada typo spasi/titik ganda, dan sisakan 24 jam sebelum tenggat.",
      dontText: "Mengumpulkan full paper dengan abstrak lama yang masih berisi 'diharapkan menghasilkan' tanpa angka temuan.",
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
        org: "Mike Morrison, Ph.D. · YouTube (1,4 jt views)",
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

/* Interactive Paper Writing Studio Data (Bedah Bagian Paper) */
const PAPER_STUDIO = {
  abstract: {
    title: "1. Abstrak (150–250 Kata, 1 Paragraf Padat)",
    subtitle: "Bagian pertama yang dibaca juri—tapi selalu ditulis paling akhir setelah hasil selesai.",
    steps: [
      "<strong>Konteks & Angka Masalah (1–2 kalimat):</strong> Langsung sebut lokasi/masalah dan angkanya, jangan mulai dari definisi umum.",
      "<strong>Celah Solusi Lama (1 kalimat):</strong> Tunjukkan mengapa metode atau struktur yang ada saat ini gagal/terbatas.",
      "<strong>Inovasi & Metode Inti (2 kalimat):</strong> Sebut desain/model yang diusulkan dan metode analisis utamanya.",
      "<strong>Hasil Kuantitatif Utama (2 kalimat):</strong> Di Full Paper, ganti kalimat 'diharapkan menghasilkan' menjadi angka hasil perhitungan nyata.",
      "<strong>Implikasi & Kesimpulan (1 kalimat):</strong> Jelaskan dampak praktis dan batas penerapannya."
    ],
    weak: "Erosi pantai merupakan masalah besar di Indonesia yang merugikan masyarakat pesisir. Penelitian ini bertujuan membuat desain struktur batu untuk mengatasi erosi di Demak menggunakan metode AHP dan DAPP. Hasil penelitian ini diharapkan dapat membantu pemerintah dan masyarakat dalam menjaga pantai.",
    strong: "Di pesisir Sayung, Demak, penurunan tanah sebesar 8,35–8,71 cm/tahun memicu mundurnya garis pantai 7,25–19,87 m/tahun, membuat tanggul kaku rusak dan dam bambu lapuk dalam 2 tahun. Studi ini merancang segmented low-crested rock sill yang sengaja dibentuk ulang gelombang (controlled reshaping) di atas matras bambu-geotekstil, dipadukan dengan triase aset AHP (CR = 0,04) dan jalur adaptif DAPP. Hasil menunjukkan 38% segmen masuk prioritas Defend dengan Dn50 = 0,32 m, kebutuhan top-up 1,4 m³/m/tahun, dan ambang break-even subsidence 2,6 cm/tahun—membuktikan struktur ini membeli waktu 5–10 tahun sementara kebijakan air tanah menentukan transisi menuju mangrove permanen atau relokasi.",
    juryProbe: "Apakah abstrakmu berdiri sendiri tanpa perlu membaca naskah? Cek: apakah ada angka masalah, metode jelas, angka temuan nyata, dan kata kunci (3–5 keywords) yang konsisten?"
  },
  intro: {
    title: "2. Pendahuluan (Pola Corong / Funnel Structure)",
    subtitle: "Mengantar juri dari masalah nyata → kegagalan solusi lama → celah riset → tujuan terukur.",
    steps: [
      "<strong>Paragraf 1 (Masalah Spesifik & Bukti):</strong> Sajikan urgensi masalah dengan data terukur dari jurnal primer terbaru.",
      "<strong>Paragraf 2 (Evaluasi Solusi Eksisting):</strong> Bandingkan 2–3 pendekatan sebelumnya lengkap dengan angka keterbatasannya (umur, biaya, kondisi gagal).",
      "<strong>Paragraf 3 (Research Gap & Kebaruan):</strong> Rumuskan dengan tegas apa yang belum dipecahkan studi terdahulu dan mengapa pendekatanmu mengisi celah itu.",
      "<strong>Paragraf 4 (Tujuan & Peta Paper):</strong> Tulis 3–4 tujuan bernomor yang langsung bisa diverifikasi kembali di Bab Hasil."
    ],
    weak: "Menurut KBBI, pantai adalah batas antara daratan dan lautan. Banyak penelitian terdahulu membahas erosi pantai (A, 2018; B, 2019; C, 2020). Oleh karena itu, penulis tertarik untuk meneliti struktur baru yang inovatif di Demak.",
    strong: "Sementara tanggul beton kaku runtuh akibat differential settlement di lumpur lunak, dam bambu permeabel (Wilms et al., 2020; Winterwerp et al., 2020) lapuk dalam ~2 tahun dan hanya mampu mengimbangi kenaikan muka air relatif selama 5–7 tahun. Hingga kini, belum ada kerangka desain yang mengintegrasikan struktur batu low-crested yang fleksibel terhadap penurunan tanah dengan pemicu kebijakan adaptif. Studi ini bertujuan untuk: (1) memetakan prioritas aset berbasis AHP, (2) merancang dimensi dan stabilitas pondasi rock sill, serta (3) menentukan laju break-even subsidence dan jalur DAPP.",
    juryProbe: "Apakah research gap-mu didukung sitasi jurnal primer? Hindari klaim 'belum pernah diteliti sama sekali'—lebih kuat jika kamu tunjukkan keterbatasan spesifik dari studi yang sudah ada."
  },
  methods: {
    title: "3. Metodologi, Persamaan & Asumsi Desain",
    subtitle: "Juri teknik menilai ketelitian ilmiahmu dari keterulangan (reproducibility) dan batas validitas rumus.",
    steps: [
      "<strong>Diagram Alir & Tabel Input:</strong> Mulai dengan skema alur kerja (Input → Proses → Output) dan Tabel 1 berisi semua parameter desain, nilai, satuan SI, dan sumber datanya.",
      "<strong>Rumus Bernomor & Definisi Simbol:</strong> Setiap persamaan diberi nomor (Eq. 1, Eq. 2), diikuti penjelasan seluruh variabel dan satuannya.",
      "<strong>Batas Validitas & Asumsi:</strong> Nyatakan secara jujur kondisi batas (mis. depth-limited wave, undrained shear strength tanah lunak, Consistency Ratio AHP < 0,1).",
      "<strong>Uji Sensitivitas:</strong> Jelaskan skenario variasi parameter (mis. laju subsidence 1–10 cm/tahun) untuk menguji ketahanan desain."
    ],
    weak: "Untuk menentukan ukuran batu digunakan rumus Burcharth (2006) dan transmisi gelombang dihitung dengan rumus van der Meer (2005). Kemudian prioritas lokasi dihitung memakai metode AHP agar hasilnya akurat.",
    strong: "Ukuran batu armor (Dn50) ditentukan menggunakan persamaan stabilitas struktur low-crested Burcharth et al. (2006) (Eq. 1) dengan tinggi gelombang signifikan rencana Hs = 0,85 m yang dikontrol kedalaman (depth-limited, d = 1,6 m). Karena pesisir Surodadi berdasar lempung lunak (su = 8–12 kPa), distribusi beban sill di atas matras bambu-geotekstil dicek terhadap daya dukung izin (Eq. 3). Pembobotan AHP divalidasi dengan Consistency Ratio CR = 0,04 (< 0,10) dan diuji pada dua skenario bobot sensitivitas.",
    juryProbe: "Jika seorang insinyur lain membaca Bab 3-mu, bisakah dia menghitung ulang angkanya dari nol dan mendapatkan hasil yang sama? Jika belum, berarti masih ada parameter atau asumsi yang tersembunyi."
  },
  results: {
    title: "4. Hasil & Gambar Teknis (Organized by Figures)",
    subtitle: "Jangan menulis dinding paragraf angka—jangkarkan setiap subbab hasil pada 1 gambar atau 1 tabel utama.",
    steps: [
      "<strong>Kalimat Pembuka = Pesan Utama:</strong> Mulai paragraf dengan temuan inti, lalu rujuk gambarnya (contoh: 'Seperti terlihat pada Fig. 4, penurunan subsidence di bawah 2,6 cm/tahun...').",
      "<strong>Objektif Tanpa Spekulasi:</strong> Laporkan angka hasil, tren, dan hasil uji sensitivitas secara jujur; simpan interpretasi panjang untuk Bab Diskusi.",
      "<strong>Caption yang Berdiri Sendiri:</strong> Kalimat pertama caption menyatakan kesimpulan gambar; kalimat berikutnya menjelaskan simbol, satuan, dan metode singkat.",
      "<strong>Standar Grafis Jurnal:</strong> Ukuran font dalam grafik tetap terbaca (~9–10 pt saat dicetak), warna ramah buta warna, dan pembeda garis solid vs putus-putus."
    ],
    weak: "Gambar 5 menunjukkan grafik volume top-up. Terlihat dari grafik bahwa semakin tinggi subsidence maka volume batu yang dibutuhkan juga semakin banyak, yang artinya kebijakan air tanah sangat penting.",
    strong: "Fig. 5. Kebutuhan volume top-up tahunan meningkat linear terhadap laju land subsidence, dengan ambang break-even tercapai pada 2,6 cm/tahun. Pada laju saat ini (8,5 cm/tahun), segmen Defend memerlukan top-up 1,42 m³/m/tahun untuk menjaga freeboard rencana Rc = +0,30 m; sebaliknya, bila subsidence turun di bawah 2,6 cm/tahun melalui pembatasan air tanah, akresi sedimen (2,8 cm/tahun) melampaui penurunan tanah sehingga sill berfungsi sebagai penopang mangrove permanen.",
    juryProbe: "Tutup semua teks paragraf dan baca hanya Gambar + Caption-nya: apakah alur cerita dan bukti papermu sudah bisa dipahami? Jika ya, Bab Hasilmu sudah setara standar jurnal."
  },
  discussion: {
    title: "5. Diskusi, Kelayakan & Keterbatasan Jujur",
    subtitle: "Di sinilah juri membedakan paper mahasiswa pemula dari paper pemenang.",
    steps: [
      "<strong>Jawab Pertanyaan Utama & Bandingkan Literatur:</strong> Hubungkan angkanya dengan temuan studi terdahulu (mengapa hasilnya konsisten atau lebih baik).",
      "<strong>Tabel Komparasi & Kelayakan (Feasibility):</strong> Bandingkan solusi usulan vs solusi eksisting dari sisi umur layanan, kemudahan konstruksi di lapangan, dan estimasi biaya 10 tahun.",
      "<strong>Akui Keterbatasan secara Dewasa:</strong> Jelaskan apa yang belum tercakup (mis. data sekunder, belum ada uji fisik tangki gelombang/CPT lokal) tanpa merendahkan nilai studimu.",
      "<strong>Rekomendasi Tahap Lanjut:</strong> Ubah keterbatasan tadi menjadi roadmap konkret (mis. uji flume 2D & segmen pilot 100 m)."
    ],
    weak: "Desain reshaping rock sill yang kami usulkan terbukti sangat efektif, murah, dan menjadi solusi terbaik untuk mengatasi seluruh masalah banjir rob dan erosi di pesisir Utara Jawa.",
    strong: "Dibandingkan dam bambu permeabel yang memerlukan penggantian tiap 2 tahun (Wilms et al., 2020), rock sill memerlukan CAPEX awal lebih tinggi namun menawarkan ketahanan struktural dan fleksibilitas top-up untuk horizon 5–10 tahun (Table 3). Keterbatasan utama studi ini adalah ketergantungan pada parameter tanah sekunder dan formula empiris tanpa uji flume fisik di dasar lumpur. Oleh karena itu, investigasi CPT lokal dan uji segmen pilot sepanjang 50–100 m direkomendasikan sebelum skala penuh, sejalan dengan regulasi pengambilan air tanah.",
    juryProbe: "Pertanyaan favorit juri: 'Apa kelemahan terbesar dari desain kalian dan kapan solusi ini TIDAK layak dipakai?' Jawablah duluan di Bab Diskusi sebelum juri sempat menanyakannya."
  },
  disclosure: {
    title: "6. Kesimpulan, Proofreading 3 Lapis & AI Disclosure",
    subtitle: "Penutup yang bersih, tanpa ide baru, bebas typo fatal, dan patuh etika AI terbaru.",
    steps: [
      "<strong>Kesimpulan Padat (1–2 Paragraf):</strong> Jawab langsung seluruh tujuan di Bab 1 dengan 3–4 angka temuan kunci. Jangan masukkan sitasi atau argumen baru.",
      "<strong>Proofreading Lapis 1 (Logika & Angka):</strong> Pastikan angka di Abstrak, Tabel, Grafik, dan Kesimpulan 100% sama.",
      "<strong>Proofreading Lapis 2 (Referensi & Format):</strong> Cek spasi URL, DOI aktif, format Keywords, dan konsistensi APA/IEEE lewat Zotero.",
      "<strong>AI Disclosure Statement (Standar Elsevier/MIT):</strong> Tulis transparan sebelum References—sebut nama resmi alat AI, tujuan terbatasnya (mis. grammar polishing), dan tanggung jawab penuh penulis."
    ],
    weak: "Kesimpulannya, penelitian ini diharapkan bermanfaat bagi bangsa. (AI Disclosure: We used AI model X for helping our paper..)",
    strong: "Controlled reshaping rock sills menawarkan mekanisme transisi yang adaptif untuk pesisir berlumpur Sayung, Demak. Integrasi AHP, dimensi sill fleksibel (Dn50 = 0,32 m), dan anggaran freeboard tahunan menunjukkan struktur ini mampu melindungi aset prioritas selama 5–10 tahun, namun keberlanjutan permanen tetap bergantung pada penurunan subsidence di bawah ambang 2,6 cm/tahun. — AI Disclosure: During the preparation of this work, the authors used Google Gemini solely for grammar checking and language polishing. The authors reviewed and edited all content and take full responsibility for the manuscript.",
    juryProbe: "Sudahkah kamu cek detail kecil seperti titik ganda ('..'), kapitalisasi judul, spasi sebelum titik dua, serta memastikan tidak ada URL mati di daftar pustaka?"
  }
};

/* 58 Curated Resources: 34 Verified YouTube + 18 Verified Web/PDF + 6 Cross-Verified TikTok/IG Profiles */
const RESOURCES = [
  /* === NEWLY VERIFIED ENGINEERING, FIGURES & AI POLICY RESOURCES (8) === */
  {
    title: "Structure Your Paper — IEEE Engineering & Conference Paper Guide",
    org: "IEEE Author Center",
    desc: "Standar resmi IEEE untuk menyusun judul, abstrak <=250 kata tanpa rumus/singkatan, metode reprodusibel, persamaan, diskusi keterbatasan, & kesimpulan.",
    track: "paper", type: "article", formatLabel: "Panduan Resmi", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A3–A4",
    url: "https://conferences.ieeeauthorcenter.ieee.org/write-your-paper/structure-your-paper/"
  },
  {
    title: "Figure Design CommKit — Signal-to-Noise, Plot Types & Captions",
    org: "MIT Biological Engineering CommLab",
    desc: "Panduan emas MIT cara mendesain gambar/grafik paper: 1 gambar = 1 pesan, tabel vs grafik, aturan caption berdiri sendiri, & kode plotting R/Python.",
    track: "paper", type: "article", formatLabel: "Panduan Web", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A5",
    url: "https://mitcommlab.mit.edu/be/commkit/figure-design/"
  },
  {
    title: "Journal Article: Results — Organizing Results by Figures",
    org: "MIT Mechanical Engineering CommLab",
    desc: "Strategi insinyur MIT menyusun Bab Hasil berbasis urutan gambar, struktur paragraf (rationale → observation → closing), dan memilih data esensial.",
    track: "paper", type: "article", formatLabel: "Panduan Web", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A5 & A7",
    url: "https://mitcommlab.mit.edu/meche/commkit/journal-article-results/"
  },
  {
    title: "Improve Your Graphics — Format, Font Size & Colorblind-Safe Plots",
    org: "IEEE Author Center",
    desc: "Spesifikasi teknis grafis paper rekayasa: format vector/PNG/PDF, ukuran font 9–10 pt, kontras cetak greyscale, dan aksesibilitas warna (CVD).",
    track: "paper", type: "article", formatLabel: "Panduan Teknis", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A5",
    url: "https://conferences.ieeeauthorcenter.ieee.org/write-your-paper/improve-your-graphics/"
  },
  {
    title: "Using Generative AI for Scientific Writing? Journal Policies & Templates",
    org: "MIT CEE Communication Lab (Nov 2026)",
    desc: "Panduan terbaru kebijakan AI (Elsevier, Nature, Science, PLOS), contoh kalimat template resmi AI Disclosure Statement, & cara melacak penggunaan AI.",
    track: "paper", type: "article", formatLabel: "Panduan Kebijakan", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A6 & A8",
    url: "https://mitcommlab.mit.edu/cee/2026/11/01/using-generative-ai-for-your-scientific-writing-be-aware-of-journal-policies/"
  },
  {
    title: "Generative AI Policies for Journals (Official Author Standards)",
    org: "Elsevier Publishing Ethics",
    desc: "Kebijakan resmi penerbit Elsevier mengenai batas penggunaan AI untuk bahasa/keterbacaan, tanggung jawab penulis, dan format deklarasi wajib.",
    track: "paper", type: "article", formatLabel: "Kebijakan Resmi", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A6",
    url: "https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals"
  },
  {
    title: "How to MASSIVELY Enhance Clarity in Your Science Figures",
    org: "Di Carlo Lab UCLA (@DiCarloLabUCLA · 56 rb views)",
    desc: "Tutorial praktis dari peneliti UCLA mengatur ukuran kanvas figure sesuai lebar kolom paper, ukuran font minimum (7–11 pt), dan kejelasan skema.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "A5",
    url: "https://www.youtube.com/watch?v=1XKHm8MJt1I"
  },
  {
    title: "How To Create Strong Figures for Your Thesis or Research Paper",
    org: "YouTube Academic Tutorial",
    desc: "Cara menambahkan judul, legenda, scale bars, dan anotasi angka di caption agar pembaca/juri langsung menangkap hasil tanpa menebak grafik.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A5",
    url: "https://www.youtube.com/watch?v=caZ_wcOd6JM"
  },

  /* === YOUTUBE: PAPER & LKTI (18) === */
  {
    title: "5 Steps of the Academic Writing Process",
    org: "Scribbr (@Scribbr-us)",
    desc: "Alur lengkap 5 tahap menulis ilmiah: Prewriting (00:20), Outlining (01:13), First Draft (01:52), Revising (02:41), hingga Proofreading (03:13).",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A1–A8",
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
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A3 & A8",
    url: "https://www.youtube.com/watch?v=lbCh94nJqIo"
  },
  {
    title: "How to Write a Research Methodology in 4 Steps",
    org: "Scribbr (@Scribbr-us · 1,5 jt views)",
    desc: "Struktur 4 tahap bab metodologi: pendekatan riset, pengumpulan data, metode analisis, dan justifikasi pilihan metode.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A4",
    url: "https://www.youtube.com/watch?v=yplWZs3dqNQ"
  },
  {
    title: "How to Write a Discussion Section",
    org: "Scribbr (@Scribbr-us · 258 rb views)",
    desc: "4 elemen inti bagian pembahasan: interpretasi hasil, implikasi temuan, keterbatasan riset, dan rekomendasi studi lanjutan.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A7",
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
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A3 & A8",
    url: "https://www.youtube.com/watch?v=JMEnRBss6V4"
  },
  {
    title: "How to Write an Effective Research Paper (Full University Seminar)",
    org: "Wordvice · Kevin J. Heintz (1,1 jt views)",
    desc: "Seminar penuh penulisan paper ilmiah dari gambaran umum (01:51), struktur IMRaD (05:50), penulisan per bagian (11:05), hingga revisi.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "A3–A6",
    url: "https://www.youtube.com/watch?v=cMJWtNDqGzI"
  },
  {
    title: "Scientific Writing Tips — Cut the Clutter & Write with Verbs",
    org: "Dr. Kristin Sainani · Stanford University",
    desc: "Kuliah menulis sains yang jernih: membedah contoh kalimat (03:01), memangkas kata berlebih (16:34), kata kerja aktif (28:15), dan Q&A.",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A6",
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
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "A4–A6",
    url: "https://www.youtube.com/watch?v=_bYQ6fkDC6Q"
  },
  {
    title: "How to Write a Research Paper (You're Writing It in the Wrong Order)",
    org: "Dr. Andy Stapleton (@DrAndyStapleton)",
    desc: "Urutan menulis paper paling efektif: Figures & Results dulu (01:47), Methods (09:15), Discussion (11:59), Intro (15:30), Abstract terakhir (21:45).",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 2", tierClass: "tag--tier2", lang: "EN", module: "A3 & A5",
    url: "https://www.youtube.com/watch?v=A3OLu0pNEFw"
  },
  {
    title: "Zotero Tutorial — Referencing & Word/Google Docs Integration",
    org: "Georgetown University Library",
    desc: "Tutorial resmi pustakawan universitas: menyimpan sitasi (03:04), mengelola pustaka (07:51), dan integrasi otomatis di Word & Google Docs (10:50).",
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A6",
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
    track: "paper", type: "video", formatLabel: "YouTube", tier: "Tier 3", tierClass: "tag--tier3", lang: "ID", module: "A3–A8",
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
    track: "paper", type: "video", formatLabel: "YouTube Shorts", tier: "Tier 2", tierClass: "tag--tier2", lang: "ID", module: "A5",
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
    track: "paper", type: "article", formatLabel: "Panduan Sitasi", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A6",
    url: "https://owl.purdue.edu/owl/research_and_citation/apa_style/apa_formatting_and_style_guide/index.html"
  },
  {
    title: "Fundamentals of Manuscript Preparation (12 Modul & Webinar)",
    org: "Elsevier Researcher Academy",
    desc: "Kumpulan 12 modul resmi (4+ jam): struktur artikel, menulis abstrak tajam, visualisasi data, visual abstract, hingga manajemen referensi.",
    track: "paper", type: "article", formatLabel: "Modul Resmi", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A3–A6",
    url: "https://researcheracademy.elsevier.com/writing-research/fundamentals-manuscript-preparation"
  },
  {
    title: "Writing in the Sciences — Silabus 8 Minggu (Free Audit)",
    org: "Stanford Online · Dr. Kristin Sainani",
    desc: "Kursus resmi Stanford School of Medicine (bisa diaudit gratis di Coursera): minggu 1–4 gaya penulisan efektif, minggu 5–8 manuskrip ilmiah & etika.",
    track: "paper", type: "article", formatLabel: "Kursus Online", tier: "Tier 1", tierClass: "tag--tier1", lang: "EN", module: "A6",
    url: "https://online.stanford.edu/courses/som-y0010-writing-sciences"
  },
  {
    title: "How to Write a Research Paper: Beginner's Guide + 14-Item Checklist",
    org: "Scribbr Knowledge Base",
    desc: "Panduan tertulis lengkap dari riset awal, tesis, outline, draf pertama, revisi 2 lapis, hingga checklist interaktif 14 poin & slide kuliah gratis.",
    track: "paper", type: "article", formatLabel: "Artikel Web", tier: "Tier 3", tierClass: "tag--tier3", lang: "EN", module: "A1–A8",
    url: "https://www.scribbr.com/category/research-paper/"
  },
  {
    title: "Buku Panduan Umum Program Kreativitas Mahasiswa (PKM) 2026",
    org: "Simbelmawa · Kemdiktisaintek RI",
    desc: "Dokumen PDF resmi pemerintah: kriteria 10 bidang PKM, luaran wajib artikel ilmiah, ketentuan penggunaan AI (hlm. 16), dan uji similaritas.",
    track: "paper", type: "article", formatLabel: "PDF Resmi", tier: "Tier 1", tierClass: "tag--tier1", lang: "ID", module: "A1 & A8",
    url: "https://simbelmawa.kemdiktisaintek.go.id/portal/wp-content/uploads/2026/03/PKM-Panduan-Umum-2026_fix.pdf"
  },
  {
    title: "Panduan PIMNAS 39 Tahun 2026 (+ Formulir Penilaian Artikel & Poster)",
    org: "Kemdiktisaintek / Universitas Diponegoro",
    desc: "PDF resmi berisi tata tertib presentasi, tata kelola poster ilmiah (Bab 4.6), penilaian poster (Bab 4.10), artikel ilmiah, dan lampiran rubrik juri.",
    track: "poster", type: "article", formatLabel: "PDF Resmi", tier: "Tier 1", tierClass: "tag--tier1", lang: "ID", module: "A8 & B1–B4",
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

  /* === TIKTOK & INSTAGRAM REELS (6) === */
  {
    title: "Prof. Tirta Mursitama — TikTok (@tirtamursitama)",
    org: "Guru Besar & Edukator Riset Indonesia",
    desc: "Video pendek tips metodologi, penulisan bab hasil/pendahuluan karya ilmiah, dan persiapan presentasi. (Akun resmi dari kanal YouTube; buka via app/login TikTok).",
    track: "paper", type: "social", formatLabel: "TikTok", tier: "Akun Resmi", tierClass: "tag--social", lang: "ID", module: "A1–A6",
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
    track: "paper", type: "social", formatLabel: "IG Reels", tier: "Akun Resmi", tierClass: "tag--social", lang: "EN", module: "A3 & A6",
    url: "https://www.instagram.com/scribbr_/"
  },
  {
    title: "DrawBioMed — Instagram (@drawbiomed)",
    org: "Scientific Illustrator & Poster Designer",
    desc: "Tips visualisasi data, grafik ilmiah, dan tata letak poster profesional untuk presentasi riset. (Akun resmi dari kanal YouTube; buka via app/login IG).",
    track: "poster", type: "social", formatLabel: "IG Reels", tier: "Akun Resmi", tierClass: "tag--social", lang: "EN", module: "A5 & B2–B3",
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
  engineering: [
    {
      id: "e1",
      title: "Diagnosis lokasi & data dasar tersaji dalam Tabel Input bersumber primer",
      why: "Juri teknik langsung memeriksa kejelasan parameter input (nilai, satuan SI, dan sumber jurnal/satelitnya).",
      checked: true
    },
    {
      id: "e2",
      title: "Seluruh persamaan bernomor, variabel didefinisikan, dan batas validitas rumus dijelaskan",
      why: "Mencegah serangan juri saat rumus empiris (mis. stabilitas gelombang/struktur) dipakai di kondisi lokasi berbeda.",
      checked: true
    },
    {
      id: "e3",
      title: "Ada verifikasi geoteknik/fisik dan Consistency Ratio (jika memakai MCDA/AHP)",
      why: "Menunjukkan desain tidak hanya bagus di atas kertas, tetapi realistis terhadap kondisi fisik lapangan dan objektif.",
      checked: false
    },
    {
      id: "e4",
      title: "Tersedia uji sensitivitas (Sensitivity / Break-Even Analysis) pada skenario berbeda",
      why: "Membuktikan kapan desainmu bekerja optimal dan pada ambang batas mana solusi harus beralih jalur.",
      checked: false
    },
    {
      id: "e5",
      title: "Gambar teknis lengkap (peta, cross-section, grafik) dengan caption berdiri sendiri",
      why: "Juri ahli sering memindai seluruh Figure + Caption lebih dulu sebelum membaca isi paragraf.",
      checked: false
    },
    {
      id: "e6",
      title: "Diskusi mencakup komparasi solusi lama, estimasi biaya/constructability, dan keterbatasan jujur",
      why: "Menutup potensi pertanyaan kritis juri soal kelayakan implementasi dan menunjukkan kedewasaan ilmiah.",
      checked: false
    },
    {
      id: "e7",
      title: "Abstrak final sudah berisi angka hasil nyata (bukan lagi 'diharapkan menghasilkan')",
      why: "Kesalahan paling sering pada lomba 2 tahap: lupa memperbarui abstrak proposal saat mengirim full paper.",
      checked: false
    },
    {
      id: "e8",
      title: "Daftar pustaka bebas typo/URL mati dan AI Disclosure Statement sesuai format resmi",
      why: "Detail kecil seperti typo URL, titik ganda, atau AI disclosure yang kurang rapi menurunkan kesan ketelitian tim.",
      checked: false
    }
  ],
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
      title: "Ada QR code ke paper/lampiran dan skrip elevator pitch 30 detik & 2 menit siap dilatih",
      why: "Memungkinkan juri mengecek detail teknis tanpa memenuhi poster, sekaligus memperkuat sesi tanya jawab.",
      checked: false
    }
  ]
};

let activeTrack = "paper";
let activeModuleIndex = 0;
let activeStudioKey = "abstract";
let activeFilter = "all";
let searchQuery = "";
let activeRubric = "engineering";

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

const studioTabs = document.querySelectorAll(".studio-tab");
const studioContentEl = document.getElementById("studio-content");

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
  specimenTag.textContent = isPoster ? "Format #BetterPoster" : "IMRaD + Engineering";
}

focusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const focus = btn.dataset.focus;
    focusButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

    if (focus === "paper") {
      focusHint.textContent = "Jalur disarankan: Track A (8 modul lengkap · IMRaD + Desain Rekayasa + AI Disclosure)";
      selectSpecimen("paper");
      switchTrack("paper");
    } else if (focus === "poster") {
      focusHint.textContent = "Jalur disarankan: Track B (4 modul · desain, grafik & pitching poster)";
      selectSpecimen("poster");
      switchTrack("poster");
    } else {
      focusHint.textContent = "Jalur disarankan: Track A lalu Track B (12 modul lengkap · ±8 jam belajar)";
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

/* Paper Writing Studio Renderer */
function renderStudio() {
  const item = PAPER_STUDIO[activeStudioKey];
  if (!studioContentEl || !item) return;

  studioContentEl.innerHTML = `
    <h3 class="heading-md">${item.title}</h3>
    <p class="module-sheet__goal">${item.subtitle}</p>
    <div class="studio-grid">
      <div>
        <h4 class="sheet-heading">Rumus Penulisan Kalimat-per-Kalimat</h4>
        <ol class="blueprint-steps">
          ${item.steps.map((s) => `<li>${s}</li>`).join("")}
        </ol>
        <div class="jury-probe">
          <strong>Uji Cepat Sebelum Lanjut:</strong> ${item.juryProbe}
        </div>
      </div>
      <div class="compare-stack">
        <div class="example-box example-box--weak">
          <span class="example-box__tag">Draf Lemah (Sering Gugur)</span>
          <p>${item.weak}</p>
        </div>
        <div class="example-box example-box--strong">
          <span class="example-box__tag">Draf Kuat (Standar Juri &amp; Jurnal)</span>
          <p>${item.strong}</p>
        </div>
      </div>
    </div>
  `;
}

studioTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeStudioKey = tab.dataset.studio;
    studioTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    renderStudio();
  });
});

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
      "Karyamu sudah berada di jalur yang benar. Bereskan poin tersisa agar naskah atau poster makin sulit dicela juri.";
  } else if (pct >= 20) {
    readinessStatusEl.textContent = "Perlu Penguatan Struktur & Bukti";
    readinessAdviceEl.textContent =
      "Tinjau poin yang belum tercentang lalu buka Studio Bedah Paper atau modul terkait untuk memperkuat argumen ilmiah sebelum pengumpulan.";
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
renderStudio();
renderResources();
renderRubric();
