/* ==========================================================================
   ui/notice.js — notifikasi favorit (added / removed / suggestion)
   ========================================================================== */
(function () {
  const UC = (window.UC = window.UC || {});
  let timer = null;

  UC.closeNotice = function () {
    clearInterval(timer);
    UC.$("#notice").innerHTML = "";
  };

  function template(n, q) {
    const { esc } = UC;
    const suggestion = n.kind === "suggestion";
    const duration = UC.config.NOTICE_DURATION;

    const title = suggestion ? "Add a favorite shortcut?" : n.kind === "added" ? "Added to Favorites" : "Removed from Favorites";
    const message = suggestion ? `You often open ${q.name}. Add it to Favorites?` : UC.crumb(q);
    const actions = suggestion
      ? '<button class="n-btn primary" data-a="accept">Add to Favorites</button><button class="n-btn" data-a="dismiss">Not now</button>'
      : '<button class="n-btn" data-a="undo">Undo</button>' + (n.kind === "added" ? '<button class="n-btn" data-a="view">View Favorites</button>' : "");
    const progress = suggestion
      ? ""
      : `<progress class="notice-progress" max="${duration}" value="${duration}" aria-label="Notification time remaining"></progress>`;

    return `<div class="favorite-notice ${n.kind}" role="status" aria-live="polite"><div class="notice-icon">${UC.svg.star}</div><div class="notice-content"><p class="text-sm font-bold">${title}</p><p class="mt-1 text-xs leading-relaxed text-muted-foreground">${esc(message)}</p><div class="mt-2 flex flex-wrap items-center gap-1">${actions}</div></div><button class="notice-close x-close" aria-label="Close notification" data-a="${suggestion ? "dismiss" : "close"}">${UC.svg.x}</button>${progress}</div>`;
  }

  UC.notice = function (n) {
    UC.closeNotice();
    const S = UC.state;
    const box = UC.$("#notice");
    const q = UC.page(n.id);
    const suggestion = n.kind === "suggestion";

    box.innerHTML = template(n, q);

    const card = box.firstChild;
    const bar = card.querySelector("progress");
    let left = UC.config.NOTICE_DURATION;
    let paused = 0;   // bit 1 = hover, bit 2 = fokus

    // jeda hitung mundur saat di-hover / difokus
    card.onmouseenter = () => { paused |= 1; };
    card.onmouseleave = () => { paused &= ~1; };
    card.addEventListener("focusin", () => { paused |= 2; });
    card.addEventListener("focusout", (e) => { if (!card.contains(e.relatedTarget)) paused &= ~2; });

    if (!suggestion) {
      timer = setInterval(() => {
        if (paused) return;
        left -= 100;
        bar.value = left;
        if (left <= 0) UC.closeNotice();
      }, 100);
    }

    card.onclick = (e) => {
      const btn = e.target.closest("[data-a]");
      if (!btn) return;
      const action = btn.dataset.a;

      if (action === "close") UC.closeNotice();

      if (action === "undo") {
        S.favorites = n.kind === "added"
          ? S.favorites.filter((i) => i !== n.id)
          : (UC.isFav(n.id) ? S.favorites : S.favorites.concat(n.id));
        UC.save();
        UC.refresh();
        UC.closeNotice();
      }

      if (action === "view") { UC.closeNotice(); UC.openFav(); }

      if (action === "accept") { S.accepted++; UC.toggle(n.id); }

      if (action === "dismiss") { UC.dismiss(n.id); UC.closeNotice(); }
    };
  };
})();
