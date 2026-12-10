/* ==========================================================================
   data/student.js — data mahasiswa (profil, nilai, kehadiran, poin, dll.)
   Semua halaman membaca dari sini; ganti ke API nanti cukup di file ini.
   ========================================================================== */
(function () {
  const UC = (window.UC = window.UC || {});

  UC.data = {
    student: { name: "Arsya Aulia Amira", program: "Informatics" },

    period: {
      label: "2026–1 (Odd)",
      eyebrow: "2026–1 (ODD)",
      range: "Sep 2026 – Feb 2027",
      academicYear: "2026 / 2027"
    },

    /* ---- Dashboard ---- */
    dashboard: {
      studyPeriod: { done: 5, total: 14 },
      surveyCompleted: 0,
      libraryOverdue: 0,
      gpa: "3.78",
      credits: 76,
      unpaidBills: "Rp 0,00",
      upcomingBills: 0,
      creditPoints: "174/100",
      approval: 0
    },

    news: {
      image: "assets/news.png",
      alt: "Peraturan Akademik UC Makassar",
      title: "Peraturan Akademik UCM",
      date: "October 3, 2022",
      excerpt: "Sistem pendidikan di Perguruan Tinggi berbeda dengan sistem Pendidikan di Sekolah Menengah Atas."
    },

    // "Remaining" dihitung otomatis; baris Total memakai angka tetap dari portal.
    creditPointSummary: {
      rows: [
        { type: "Oweek",                         required: 6,  finish: 7 },
        { type: "CampJur",                       required: 4,  finish: 4 },
        { type: "Upacara",                       required: 4,  finish: 4 },
        { type: "Pra LDK",                       required: 4,  finish: 0 },
        { type: "Organisasi",                    required: 20, finish: 15 },
        { type: "Mentoring",                     required: 12, finish: 0 },
        { type: "Talkshow BMA",                  required: 6,  finish: 6 },
        { type: "Kompetisi",                     required: 4,  finish: 24 },
        { type: "Kepanitiaan",                   required: 8,  finish: 26 },
        { type: "Penelitian & Pengabdian Masyarakat", required: 10, finish: 56 },
        { type: "Lainnya",                       required: 25, finish: 32 }
      ],
      total: { required: 100, finish: 174, remaining: 21 }
    },

    /* ---- Academic › Status Histories ---- */
    statusHistories: {
      info: [
        "5 semester = Jumlah semester yang ditempuh",
        "11 semester = Sisa masa studi dari total 16 semester",
        "2030/2031 Genap = Periode habis masa studi"
      ],
      rows: [
        { period: "20241", name: "2024-1 (Odd)",  status: "Aktif", doc: "" },
        { period: "20242", name: "2024-2(Even)",  status: "Aktif", doc: "" },
        { period: "20251", name: "2025-1 (Odd)",  status: "Aktif", doc: "" },
        { period: "20252", name: "2025-2 (Even)", status: "Aktif", doc: "" },
        { period: "20261", name: "2026-1 (Odd)",  status: "Aktif", doc: "" }
      ]
    },

    /* ---- Score / Class Presence / Ekivalensi (mata kuliah semester ini) ---- */
    // eqCredits: SKS yang tampil di Ekivalensi bila berbeda dari SKS di Score.
    courses: [
      { code: "IMT02203503", name: "Cyber Security",              credits: 3, grade: "A",  points: 4.0, attended: 12, total: 12 },
      { code: "IMT02203502", name: "Computer Graphics",           credits: 3, grade: "A",  points: 4.0, attended: 11, total: 12 },
      { code: "IMT02206502", name: "Agile Software Development",  credits: 3, grade: "B+", points: 3.5, attended: 12, total: 12 },
      { code: "IMT02207611", name: "Virtual & Augmented Reality", credits: 3, grade: "A",  points: 4.0, attended: 12, total: 12 },
      { code: "IMT02207602", name: "Academic Writing",            credits: 3, grade: "A",  points: 4.0, attended: 12, total: 12 },
      { code: "UNC00204002", name: "3D Design",                   credits: 2, eqCredits: 3, grade: "A", points: 4.0, attended: 12, total: 12 },
      { code: "IMT02203504", name: "Artificial Intelligence",     credits: 3, grade: "A",  points: 4.0, attended: 12, total: 12 }
    ],

    /* ---- Point Form ---- */
    pointForm: {
      activity: "Oweek",
      rows: [
        { activity: "Oweek — Student Orientation", date: "2024-08-19", points: 8, status: "Approved", statusClass: "text-success" },
        { activity: "Campus Organization",         date: "2026-10-12", points: 4, status: "Pending",  statusClass: "text-gold" }
      ]
    }
  };
})();
