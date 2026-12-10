/* ui/overlay.js — overlay gelap + penutup dialog/drawer (klik luar, Esc, [data-close]) */
(function () {
  const UC = (window.UC = window.UC || {});

  UC.show = function (selector) {
    UC.$("#overlay").classList.remove("hidden");
    UC.$(selector).classList.remove("hidden");
  };

  UC.hideAll = function () {
    ["#overlay", "#fav-dialog", "#drawer"].forEach((s) => UC.$(s).classList.add("hidden"));
  };

  UC.initOverlay = function () {
    UC.$("#overlay").onclick = UC.hideAll;

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) UC.hideAll();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!UC.$("#overlay").classList.contains("hidden")) UC.hideAll();
      else UC.closeNotice();
    });
  };
})();
