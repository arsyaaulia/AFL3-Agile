/* ==========================================================================
   main.js — titik masuk aplikasi
   ========================================================================== */
(function () {
  const UC = window.UC;

  function onRoute() {
    UC.hideAll();
    UC.closeNotice();

    const p = UC.current();
    UC.state.visits[p.id] = (UC.state.visits[p.id] || 0) + 1;
    UC.save();

    UC.render();
    UC.checkRec();
  }

  function init() {
    UC.initMainMenu();
    UC.initOverlay();
    UC.initFavoriteDialog();
    window.addEventListener("hashchange", onRoute);
    onRoute();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
