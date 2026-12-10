/* ==========================================================================
   features/favorites.js — logika favorit: toggle, sinkronisasi tampilan,
   dan rekomendasi otomatis ("Add a favorite shortcut?")
   ========================================================================== */
(function () {
  const UC = (window.UC = window.UC || {});

  /* Tambah/hapus favorit. silent=true → tanpa notifikasi */
  UC.toggle = function (id, silent) {
    const S = UC.state;
    const added = !UC.isFav(id);
    S.favorites = added ? S.favorites.concat(id) : S.favorites.filter((i) => i !== id);
    UC.save();
    UC.refresh();
    if (!silent) UC.notice({ kind: added ? "added" : "removed", id });
  };

  function renderShortcuts(panel) {
    const { esc } = UC;
    const old = panel.querySelector(".favorite-chips,.favorite-empty");
    const favs = UC.state.favorites.slice(0, 8);
    const el = document.createElement("div");

    if (favs.length) {
      el.className = "favorite-chips";
      el.innerHTML = favs.map((id) => {
        const q = UC.page(id);
        return `<a class="favorite-shortcut" href="#${q.path}"><strong>${esc(q.name)}</strong><span>${esc(q.section)} &gt; ${esc(q.name)}</span></a>`;
      }).join("");
    } else {
      el.className = "favorite-empty";
      el.textContent = "Click star on any page to save it here.";
    }

    if (old) old.replaceWith(el); else panel.appendChild(el);

    const dashSave = panel.querySelector(".dashboard-save");
    if (dashSave) {
      dashSave.setAttribute("aria-pressed", UC.isFav("dashboard"));
      const svg = dashSave.querySelector("svg");
      if (svg) svg.classList.toggle("fill-current", UC.isFav("dashboard"));
    }
  }

  /* Sinkronkan semua bagian UI yang bergantung pada state favorit */
  UC.refresh = function () {
    const { $ } = UC;
    const S = UC.state;
    const p = UC.current();

    // tombol bintang di heading halaman
    const favBtn = $("#fav-btn");
    if (favBtn) {
      const saved = UC.isFav(p.id);
      const label = saved ? "Remove from Favorites" : "Add to Favorites";
      favBtn.classList.toggle("saved", saved);
      favBtn.setAttribute("aria-pressed", saved);
      favBtn.setAttribute("aria-label", label);
      favBtn.title = label;
      $("#fav-label").textContent = saved ? "Saved to Favorites" : "Add to Favorites";
    }

    // panel "My Favorites" di dashboard
    const panel = document.querySelector("#content .favorite-panel");
    if (panel) renderShortcuts(panel);

    // statistik demo
    const stats = $("#stats");
    if (stats) {
      stats.textContent =
        "Visits: " + (S.visits[p.id] || 0) +
        " · Recommendations shown: " + S.shown +
        " · Accepted: " + S.accepted +
        " · Acceptance rate: " + (S.shown ? Math.round((S.accepted / S.shown) * 100) : 0) +
        "% · Target: ≥ 30%";
    }

    // bintang di Main Menu
    document.querySelectorAll(".drawer-star").forEach((e) => {
      e.classList.toggle("hidden", !UC.isFav(e.dataset.id));
    });

    // dialog favorit bila sedang terbuka
    if (!$("#fav-dialog").classList.contains("hidden")) UC.renderFav();
  };

  /* Sarankan favorit bila halaman sering dikunjungi dan belum difavoritkan */
  UC.checkRec = function () {
    const p = UC.current();
    const visits = UC.state.visits[p.id] || 0;
    if (visits > UC.config.VISIT_THRESHOLD && !UC.isFav(p.id) && UC.dismissed.indexOf(p.id) < 0 && !UC.prompted[p.id]) {
      UC.prompted[p.id] = 1;
      UC.state.shown++;
      UC.save();
      UC.refresh();
      UC.notice({ kind: "suggestion", id: p.id });
    }
  };
})();
