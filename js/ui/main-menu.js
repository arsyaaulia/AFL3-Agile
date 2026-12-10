/* ui/main-menu.js — drawer "Main Menu" (grup & daftar halaman) */
(function () {
  const UC = (window.UC = window.UC || {});

  function buildHtml() {
    const star = (id) => `<span class="drawer-star hidden" data-id="${id}">★</span>`;

    let html = `<a class="drawer-link" href="#/" data-close>Dashboard ${star("dashboard")}</a>`;

    UC.groups.forEach((g, i) => {
      const children = g[1].length
        ? g[1].map((id) => {
            const p = UC.page(id);
            return `<a class="drawer-link drawer-child" href="#${p.path}" data-close><span>${p.name}</span>${star(id)}</a>`;
          }).join("")
        : '<div class="py-2 pl-12 text-xs">No available menus</div>';

      html += `<div><button class="drawer-group" aria-expanded="false" data-g="${i}"><span class="flex-1 text-left">${g[0]}</span></button><div class="hidden" id="g${i}">${children}</div></div>`;
    });

    return html;
  }

  UC.initMainMenu = function () {
    const { $ } = UC;
    const nav = $("#drawer-nav");

    nav.innerHTML = buildHtml();

    // buka/tutup grup
    nav.onclick = (e) => {
      const btn = e.target.closest("[data-g]");
      if (!btn) return;
      const group = $("#g" + btn.dataset.g);
      group.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", !group.classList.contains("hidden"));
    };

    // tombol hamburger di rail kiri
    const menuBtn = document.querySelector('[aria-label="Open Main Menu"]');
    if (menuBtn) menuBtn.onclick = () => UC.show("#drawer");
  };
})();
