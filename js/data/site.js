/* ==========================================================================
   data/site.js — daftar halaman, grup menu, dan konfigurasi
   Tambah halaman baru: daftarkan di UC.pages, masukkan ke UC.groups,
   lalu buat file js/pages/<nama>.js.
   ========================================================================== */
(function () {
  const UC = (window.UC = window.UC || {});

  UC.config = {
    STORAGE_KEY: "uc-favorites-v1",
    NOTICE_DURATION: 4000,   // ms sebelum notifikasi favorit hilang
    VISIT_THRESHOLD: 5       // rekomendasi favorit muncul bila kunjungan > nilai ini
  };

  UC.pages = [
    { id: "dashboard",      path: "/",               name: "Dashboard",      section: "Student Portal" },
    { id: "academic",       path: "/academic",       name: "Academic",       section: "My Information" },
    { id: "ekivalensi",     path: "/ekivalensi",     name: "Ekivalensi",     section: "My Learning" },
    { id: "score",          path: "/score",          name: "Score",          section: "My Information > Academic" },
    { id: "class-presence", path: "/class-presence", name: "Class Presence", section: "My Information > Academic" },
  ];

  // [judul grup, [id halaman...]]
  UC.groups = [
    ["My Information", ["academic", "score", "class-presence"]],
    ["My Learning",    ["ekivalensi"]],
    ["My Activity", []],
    ["Other Information", []],
    ["Tools", []]
  ];
})();
