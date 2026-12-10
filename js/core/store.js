/* ==========================================================================
   core/store.js — state aplikasi (favorit, kunjungan, statistik rekomendasi)
   disimpan di localStorage; daftar "Not now" disimpan di sessionStorage.
   ========================================================================== */
(function () {
  const UC = (window.UC = window.UC || {});
  const KEY = UC.config.STORAGE_KEY;
  const DISMISS_KEY = "uc-dismissed";

  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || "null");
      if (v && typeof v === "object") {
        return {
          favorites: (v.favorites || []).filter((id) => UC.pages.some((p) => p.id === id)),
          visits: v.visits || {},
          shown: v.shown || 0,
          accepted: v.accepted || 0
        };
      }
    } catch (e) { /* abaikan data rusak */ }
    return { favorites: [], visits: {}, shown: 0, accepted: 0 };
  }

  UC.state = load();

  UC.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(UC.state)); } catch (e) { /* storage penuh/diblok */ }
  };

  UC.isFav = (id) => UC.state.favorites.indexOf(id) > -1;

  /* Rekomendasi yang ditolak pada sesi ini */
  UC.dismissed = [];
  try { UC.dismissed = JSON.parse(sessionStorage.getItem(DISMISS_KEY) || "[]"); } catch (e) { /* abaikan */ }

  UC.dismiss = function (id) {
    UC.dismissed.push(id);
    try { sessionStorage.setItem(DISMISS_KEY, JSON.stringify(UC.dismissed)); } catch (e) { /* abaikan */ }
  };

  /* Halaman yang sudah pernah direkomendasikan pada sesi ini (tidak disimpan) */
  UC.prompted = {};
})();
