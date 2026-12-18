/* ==========================================================================
   ScholarCraft Landing Page — Interactive Prototype Logic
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
        title: "How to Write a Literature Review: Step-by-Step Guide",
        org: "Scribbr · YouTube Academic Series",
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
        title: "Fundamentals of Manuscript Preparation & Structuring Your Article",
        org: "Elsevier Researcher Academy",
        tier: "Tier 1",
        format: "Modul Resmi",
        url: "https://researcheracademy.elsevier.com/writing-research/fundamentals-manuscript-preparation"
      }
    },
    {
      code: "A4",
      title: "Gaya Penulisan Ilmiah & Anti-Plagiarisme",
      sub: "Kalimat jelas & ringkas, parafrase etis, APA 7th / IEEE",
      duration: "45 mnt",
      goal: "Menghasilkan tulisan ilmiah yang enak dibaca, ringkas, dan rapi dalam manajemen sitasi tanpa risiko plagiarisme.",
      topics: [
        "Memangkas kata mubazir dan memakai kalimat aktif yang langsung ke inti",
        "Teknik parafrase etis tanpa mengubah makna temuan penulis asli",
        "Manajemen sitasi otomatis (APA 7th / IEEE / Vancouver) memakai Zotero atau Mendeley"
      ],
      doText: "Utamakan kejelasan kalimat dan konsistensi satu gaya sitasi dari halaman pertama hingga daftar pustaka.",
      dontText: "Menganggap kalimat yang panjang, pasif, dan rumit terdengar lebih ilmiah.",
      source: {
        title: "Writing in the Sciences (Dr. Kristin Sainani)",
        org: "Stanford Online · YouTube Lecture",
        tier: "Tier 1",
        format: "Kursus & Video",
        url: "https://online.stanford.edu/courses/som-y0010-writing-sciences"
      }
    },
    {
      code: "A5",
      title: "Review, Proofreading & Finalisasi",
      sub: "Self-audit rubrik juri, cek konsistensi & format PKM/LKTI",
      duration: "30 mnt",
      goal: "Melakukan pemeriksaan akhir atas logika argumen, format teknis pedoman lomba, penomoran tabel/gambar, dan kebersihan naskah.",
      topics: [
        "Cek benang merah antara rumusan masalah, metode, hasil, dan kesimpulan",
        "Verifikasi syarat teknis pedoman (margin, batas halaman, template LKTI/PKM)",
        "Pemeriksaan akhir sitasi, kualitas gambar, dan uji kemiripan naskah"
      ],
      doText: "Sisakan minimal satu hari sebelum tenggat untuk membaca ulang naskah dengan kacamata juri.",
      dontText: "Mengunggah draf pertama di menit terakhir tanpa mengecek kesesuaian format guidebook.",
      source: {
        title: "Panduan Umum Program Kreativitas Mahasiswa (PKM) 2026",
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
      sub: "Klasik vs #BetterPoster, ruang kosong, keterbacaan jarak jauh",
      duration: "45 mnt",
      goal: "Menyusun tata letak poster yang bersih, memiliki arah baca jelas, dan tetap terbaca nyaman dari jarak 1,5–3 meter.",
      topics: [
        "Membandingkan layout 3 kolom klasik, #BetterPoster, dan #EvenBetterPoster",
        "Menjaga ruang kosong (white space minimal 30%) agar mata mudah memindai",
        "Memilih font sans-serif yang bersih, judul >= 44pt, dan kontras warna tinggi"
      ],
      doText: "Batasi palet maksimal 2–3 warna harmonis dan uji keterbacaan teks sebelum dicetak.",
      dontText: "Memakai latar belakang penuh motif atau menumpuk terlalu banyak logo di area judul.",
      source: {
        title: "How to Create a Better Research Poster in Less Time",
        org: "Mike Morrison, Ph.D. · YouTube",
        tier: "Tier 2",
        format: "Video YouTube",
        url: "https://www.youtube.com/watch?v=1RwJbhkCA58"
      }
    },
    {
      code: "B3",
      title: "Visualisasi Data & Grafis Ilmiah",
      sub: "Grafik terbaca 5 detik, resolusi cetak 300 DPI, QR Code",
      duration: "40 mnt",
      goal: "Mengubah tabel angka yang padat menjadi grafik, diagram metode, dan visual beresolusi tinggi yang langsung menjelaskan pola temuan.",
      topics: [
        "Memilih jenis grafik yang akurat dan menghapus garis bantu yang tidak perlu",
        "Menulis keterangan grafik yang langsung menyatakan temuan, bukan sekadar label",
        "Persiapan cetak: resolusi 300 DPI, warna konsisten, dan QR code ke paper lengkap"
      ],
      doText: "Tambahkan anotasi singkat langsung pada angka puncak atau perbandingan terpenting di grafik.",
      dontText: "Menempel tangkapan layar tabel Excel buram ke kanvas poster ukuran cetak besar.",
      source: {
        title: "Designing Conference Posters",
        org: "Prof. Colin Purrington · Swarthmore College",
        tier: "Tier 2",
        format: "Panduan Web",
        url: "https://colinpurrington.com/tips/poster-design/"
      }
    },
    {
      code: "B4",
      title: "Poster Pitching & Q&A Juri",
      sub: "Elevator pitch 2–3 menit & teknik menjawab pertanyaan kritis",
      duration: "35 mnt",
      goal: "Menyampaikan penjelasan lisan yang runtut di depan poster dan menjawab pertanyaan tajam dewan juri dengan tenang berbasis data.",
      topics: [
        "Alur elevator pitch 2 menit: Masalah → Metode → Temuan Inti → Dampak",
        "Memanfaatkan grafik pada poster sebagai penunjuk visual tanpa membaca teks",
        "Latihan menghadapi pertanyaan kritis soal validitas, keterbatasan, dan implementasi"
      ],
      doText: "Siapkan dua versi penjelasan (60 detik dan 3 menit) sesuai ritme waktu kunjungan juri.",
      dontText: "Membelakangi juri untuk membacakan teks poster kalimat demi kalimat.",
      source: {
        title: "The Art and Science of Designing & Presenting a Poster",
        org: "Harvard Catalyst",
        tier: "Tier 1",
        format: "Video & Panduan",
        url: "https://catalyst.harvard.edu/writing-communication-center/poster-design/"
      }
    }
  ]
};

const RESOURCES = [
  {
    title: "Writing a Research Paper & Research Overview",
    org: "Purdue OWL · Purdue University",
    desc: "Panduan dasar hingga lanjutan mengenai perumusan topik, argumen berbasis bukti, dan struktur draf paper akademik.",
    track: "paper",
    type: "article",
    formatLabel: "Artikel Web",
    tier: "Tier 1",
    tierClass: "tag--tier1",
    lang: "EN",
    module: "A1–A3",
    url: "https://owl.purdue.edu/owl/general_writing/common_writing_assignments/research_papers/index.html"
  },
  {
    title: "Fundamentals of Manuscript Preparation",
    org: "Elsevier Researcher Academy",
    desc: "Modul resmi penerbit jurnal internasional mengenai struktur IMRaD dan persiapan manuskrip yang memenuhi kaidah ilmiah.",
    track: "paper",
    type: "article",
    formatLabel: "Modul Resmi",
    tier: "Tier 1",
    tierClass: "tag--tier1",
    lang: "EN",
    module: "A3",
    url: "https://researcheracademy.elsevier.com/writing-research/fundamentals-manuscript-preparation"
  },
  {
    title: "Writing in the Sciences — Scientific Writing Tips",
    org: "Dr. Kristin Sainani · Stanford University",
    desc: "Kuliah menulis sains yang fokus pada kejelasan kalimat, pemangkasan kata berlebih, dan alur baca yang enak diikuti.",
    track: "paper",
    type: "video",
    formatLabel: "Video YouTube",
    tier: "Tier 1",
    tierClass: "tag--tier1",
    lang: "EN",
    module: "A4",
    url: "https://www.youtube.com/watch?v=PjhmDH3u98w"
  },
  {
    title: "APA Formatting and Style Guide (7th Edition)",
    org: "Purdue OWL · Purdue University",
    desc: "Rujukan lengkap format sitasi dalam teks, daftar pustaka, tabel, dan penulisan standar APA edisi ke-7.",
    track: "paper",
    type: "article",
    formatLabel: "Panduan Sitasi",
    tier: "Tier 1",
    tierClass: "tag--tier1",
    lang: "EN",
    module: "A4",
    url: "https://owl.purdue.edu/owl/research_and_citation/apa_style/apa_formatting_and_style_guide/index.html"
  },
  {
    title: "Academic Writing Process, Abstract & Discussion Series",
    org: "Scribbr YouTube Channel",
    desc: "Seri video singkat 3–6 menit yang membedah research question, literature review, abstrak, hasil, dan pembahasan.",
    track: "paper",
    type: "video",
    formatLabel: "Video YouTube",
    tier: "Tier 3",
    tierClass: "tag--tier3",
    lang: "EN + Sub",
    module: "A1–A4",
    url: "https://www.youtube.com/c/scribbr-us"
  },
  {
    title: "Panduan Umum PKM & Pedoman PIMNAS 2026",
    org: "Simbelmawa · Kemdiktisaintek RI",
    desc: "Dokumen resmi standar penulisan artikel ilmiah, luaran riset, dan ketentuan pameran poster kompetisi mahasiswa nasional.",
    track: "paper",
    type: "article",
    formatLabel: "PDF Resmi",
    tier: "Tier 1",
    tierClass: "tag--tier1",
    lang: "ID",
    module: "A1 & B1",
    url: "https://simbelmawa.kemdiktisaintek.go.id/portal/wp-content/uploads/2026/03/PKM-Panduan-Umum-2026_fix.pdf"
  },
  {
    title: "Poster Design CommKit & #EvenBetterPoster",
    org: "MIT Communication Lab",
    desc: "Panduan laboratorium komunikasi MIT mengenai tipografi jarak jauh, penyusunan konten ringkas, dan layout poster modern.",
    track: "poster",
    type: "article",
    formatLabel: "Panduan Web",
    tier: "Tier 1",
    tierClass: "tag--tier1",
    lang: "EN",
    module: "B1–B2",
    url: "https://mitcommlab.mit.edu/cee/commkit/poster-design/"
  },
  {
    title: "How to Create a Better Research Poster in Less Time",
    org: "Mike Morrison, Ph.D.",
    desc: "Penjelasan berbasis riset UX tentang cara pengunjung membaca poster ilmiah dan penerapan format #BetterPoster.",
    track: "poster",
    type: "video",
    formatLabel: "Video YouTube",
    tier: "Tier 2",
    tierClass: "tag--tier2",
    lang: "EN + Sub",
    module: "B2",
    url: "https://www.youtube.com/watch?v=1RwJbhkCA58"
  },
  {
    title: "Designing Conference Posters",
    org: "Prof. Colin Purrington · Swarthmore College",
    desc: "Panduan rinci tentang kesalahan desain poster ilmiah, penyederhanaan grafik, pemilihan font, dan persiapan cetak.",
    track: "poster",
    type: "article",
    formatLabel: "Panduan Web",
    tier: "Tier 2",
    tierClass: "tag--tier2",
    lang: "EN",
    module: "B2–B3",
    url: "https://colinpurrington.com/tips/poster-design/"
  },
  {
    title: "The Art and Science of Designing a Poster",
    org: "Harvard Catalyst",
    desc: "Sesi pelatihan komunikasi riset dari Harvard untuk menyusun narasi visual poster agar efektif saat dipresentasikan ke juri.",
    track: "poster",
    type: "video",
    formatLabel: "Video & Panduan",
    tier: "Tier 1",
    tierClass: "tag--tier1",
    lang: "EN",
    module: "B3–B4",
    url: "https://catalyst.harvard.edu/writing-communication-center/poster-design/"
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

/* Scannable Academic Resource Index */
function renderResources() {
  const filtered = RESOURCES.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "paper" || activeFilter === "poster") return item.track === activeFilter;
    return item.type === activeFilter;
  });

  resourceCountEl.textContent = `${filtered.length} sumber terverifikasi`;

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
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="resource-link">Akses ↗</a>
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
