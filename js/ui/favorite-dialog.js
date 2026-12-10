/* ==========================================================================
   ui/favorite-dialog.js — dialog "Favorite Menu" (daftar favorit / semua menu)
   ========================================================================== */
(function () {
  const UC = (window.UC = window.UC || {});
  let addMode = false;   // false = tab "My Favorites", true = "Available menus"
  let query = "";

  UC.openFav = function () {
    addMode = false;
    query = "";
    UC.$("#fav-search").value = "";
    UC.show("#fav-dialog");
    UC.renderFav();
    UC.$("#fav-search").focus();
  };

  function rowHtml(p) {
    const { esc } = UC;
    const fav = UC.isFav(p.id);
    return `<div class="fav-row"><a href="#${p.path}" data-close><div class="text-sm font-semibold">${esc(p.name)}</div><div class="mt-1 text-[11px] text-muted-foreground">${esc(p.section)} &gt; ${esc(p.name)}</div></a><button class="icon-btn${fav ? " filled" : ""}" data-t="${p.id}" aria-label="${fav ? "Remove " : "Add "}${esc(p.name)}${fav ? " from" : " to"} Favorites">${UC.svg.star}</button></div>`;
  }

  function emptyHtml() {
    return `<div class="py-8 text-center"><p class="font-medium">${query ? "No matching favorites" : "A little shortcut to your day"}</p><p class="mt-2 text-xs text-muted-foreground">${query ? "Try another menu name." : "Save a page with its star and find it here."}</p></div>`;
  }

  UC.renderFav = function () {
    const { $ } = UC;
    const total = UC.state.favorites.length;
    const list = UC.pages.filter((p) =>
      (addMode || UC.isFav(p.id)) &&
      (p.name + " " + p.section).toLowerCase().indexOf(query.toLowerCase()) > -1
    );

    $("#fav-tab").textContent = addMode ? "Available menus (" + UC.pages.length + ")" : "My Favorites (" + total + ")";
    $("#fav-add").innerHTML = addMode ? UC.svg.x : UC.svg.plus;
    $("#fav-add").setAttribute("aria-label", addMode ? "Show My Favorites" : "Add a favorite");
    $("#fav-list").innerHTML = list.length ? list.map(rowHtml).join("") : emptyHtml();
    $("#fav-foot").textContent = total + " saved " + (total === 1 ? "page" : "pages");
  };

  UC.initFavoriteDialog = function () {
    const { $ } = UC;

    $("#fav-search").oninput = function () { query = this.value; UC.renderFav(); };

    $("#fav-add").onclick = function () {
      addMode = !addMode;
      query = "";
      $("#fav-search").value = "";
      UC.renderFav();
    };

    // klik bintang pada baris menu
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-t]");
      if (t) UC.toggle(t.dataset.t);
    });
  };
})();
