/* ==========================================================================
   core/router.js — routing berbasis hash (#/score, #/academic, ...)
   Halaman mendaftar lewat UC.registerPage(path, renderFn) di js/pages/*.js
   ========================================================================== */
(function () {
  const UC = (window.UC = window.UC || {});
  const templates = {};

  UC.registerPage = (path, render) => { templates[path] = render; };

  UC.page = (id) => UC.pages.find((p) => p.id === id);

  UC.current = function () {
    const path = location.hash.replace(/^#/, "") || "/";
    return UC.pages.find((p) => p.path === path) || UC.pages[0];
  };

  UC.crumb = (p) => p.section.split(" > ").join(" / ") + " / " + p.name;

  function headingRow(p) {
    const { esc } = UC;
    return `<div class="page-heading-row">
      <div class="page-breadcrumb"><span>${esc(p.section.split(" > ").join(" / "))} / <strong>${esc(p.name)}</strong></span><h1 class="sr-only">${esc(p.name)}</h1></div>
      <div class="page-favorite-control"><span class="favorite-label text-sm font-semibold" id="fav-label"></span><button class="inline-flex items-center justify-center rounded-md cursor-pointer favorite-button h-9 px-4 py-2" id="fav-btn">${UC.svg.star}</button></div>
    </div>`;
  }

  const FOOTER = `<footer class="mt-7 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted-foreground"><span>UC Makassar · Student Portal</span><span><button class="n-btn" id="sim">Simulate 6 visits</button><button class="n-btn" id="stats-btn">Demo stats</button></span></footer><div id="stats" class="hidden mt-2 border-t border-border pt-3 text-xs text-muted-foreground"></div>`;

  UC.render = function () {
    const { $ } = UC;
    const p = UC.current();
    const content = $("#content");

    content.className = "portal-content" + (p.id === "dashboard" ? " dashboard-content" : "");
    content.innerHTML = (p.id === "dashboard" ? "" : headingRow(p)) + templates[p.path]() + FOOTER;

    // tombol bintang di heading halaman
    const favBtn = $("#fav-btn");
    if (favBtn) favBtn.onclick = () => UC.toggle(p.id);

    // footer demo
    $("#sim").onclick = () => {
      delete UC.prompted[p.id];
      UC.state.visits[p.id] = 6;
      UC.save();
      UC.checkRec();
    };
    $("#stats-btn").onclick = () => { $("#stats").classList.toggle("hidden"); UC.refresh(); };

    // kontrol panel favorit di dashboard
    const viewAll = content.querySelector(".favorites-view-all");
    if (viewAll) viewAll.onclick = UC.openFav;
    const dashSave = content.querySelector(".dashboard-save");
    if (dashSave) dashSave.onclick = () => UC.toggle("dashboard");

    UC.refresh();
    window.scrollTo(0, 0);
  };
})();
