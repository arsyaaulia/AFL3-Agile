/* pages/academic.js — My Academic › Status Histories (#/academic) */
(function () {
  const UC = window.UC;

  UC.registerPage("/academic", function () {
    const h = UC.data.statusHistories;
    const rows = h.rows.map((r) =>
      `<tr><td class="font-medium">${r.period}</td><td class="font-medium">${r.name}</td><td class="font-medium">${r.status}</td><td class="font-medium">${r.doc}</td></tr>`
    ).join("");

    return `<section class="section-shell histories-shell">
      ${UC.academicHeading("My Academic", false)}
      ${UC.academicTabs("histories")}
      <div class="p-5 md:p-7">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-3 histories-title"><div><h2 class="mt-1 text-lg font-semibold">Status Histories</h2></div></div>
        <div class="histories-info">${h.info.map((t) => `<p>${t}</p>`).join("")}</div>
        <div class="table-wrap"><table class="portal-table histories-table"><thead><tr><th>Period</th><th>Period Name</th><th>Status</th><th>Document No.</th></tr></thead><tbody>${rows}</tbody></table></div>
      </div>
    </section>`;
  });
})();
