/* core/utils.js — helper DOM & string */
(function () {
  const UC = (window.UC = window.UC || {});

  UC.$ = (selector) => document.querySelector(selector);

  UC.esc = (value) =>
    String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
})();
