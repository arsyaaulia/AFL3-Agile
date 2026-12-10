/* pages/dashboard.js — halaman Dashboard (#/) */
(function () {
  const UC = window.UC;
  const { icon, esc } = UC;

  const statCompact = (s) =>
    `<div class="stat-card compact-stat${s.cls ? " " + s.cls : ""}"><div><strong>${s.value}</strong><p class="stat-label ${s.labelClass}">${s.label}</p></div><span class="stat-symbol ${s.symbolClass}">${icon(s.icon, 24)}</span></div>`;

  const statTinted = (cls, label, value) =>
    `<div class="stat-card tinted ${cls}"><p>${label}</p><strong>${value}</strong></div>`;

  const panel = (iconName, iconSize, title, body) =>
    `<section class="section-shell"><div class="section-heading"><span class="flex items-center gap-2">${icon(iconName, iconSize)}${title}</span>${icon("external-link", 16)}</div>${body}</section>`;

  function stats(d) {
    return [
      statCompact({ value: `${d.studyPeriod.done}/${d.studyPeriod.total} <span class="text-xs">semesters</span>`, label: "Study Period", labelClass: "study-label", symbolClass: "study-symbol", icon: "calendar-days" }),
      statCompact({ value: d.surveyCompleted, label: "Survey Needs<br>Completed", labelClass: "survey-label", symbolClass: "survey-symbol", icon: "check" }),
      statCompact({ value: d.libraryOverdue, label: "Library Loan<br>Overdue", labelClass: "library-label", symbolClass: "library-symbol", icon: "book-open" }),
      statTinted("gpa", "Cumulative GPA", d.gpa),
      statTinted("credit", "Cumulative Credits", d.credits),
      statCompact({ cls: "unpaid-stat", value: d.unpaidBills, label: "Unpaid Bills", labelClass: "bill-label", symbolClass: "bill-symbol", icon: "banknote" }),
      statCompact({ cls: "upcoming-stat", value: d.upcomingBills, label: "Upcoming Bills", labelClass: "bill-label", symbolClass: "bill-symbol", icon: "banknote" }),
      statTinted("points", "Credit Points", d.creditPoints),
      statTinted("approval", "Approval", d.approval)
    ].join("");
  }

  function favoritesPanel() {
    return `<section class="favorite-panel section-shell"><div class="favorites-heading"><h2 class="flex items-center gap-2">${icon("star", 16, "fill-current")}My Favorites</h2><div class="flex items-center"><button class="${UC.cls.btnIcon} dashboard-save" aria-label="Add Dashboard to Favorites" aria-pressed="false" title="Favorite Dashboard">${icon("star", 24)}</button><button class="${UC.cls.btnLink} favorites-view-all">View All${icon("arrow-right", 14)}</button></div></div><div class="favorite-empty">Click ⭐ on any page to save it here.</div></section>`;
  }

  function newsPanel(n) {
    return panel("list", 17, "News and Events",
      `<div class="news-content"><img src="${n.image}" alt="${esc(n.alt)}"><div><div class="news-title"><span>NEWS</span><strong>${esc(n.title)}</strong></div><p class="mt-2 flex items-center gap-1">${icon("calendar-days", 13)}${n.date}</p><p class="mt-2 leading-relaxed">${esc(n.excerpt)}</p></div></div>`);
  }

  function summaryPanel(s) {
    const row = (r) => {
      const remaining = Math.max(r.required - r.finish, 0);
      return `<tr><td>${esc(r.type)}</td><td>${r.required}</td><td class="${remaining === 0 ? "summary-finished" : "summary-unfinished"}">${r.finish}</td><td>${remaining}</td></tr>`;
    };
    const t = s.total;
    const total = `<tr class="summary-total"><td>Total</td><td>${t.required}</td><td class="${t.remaining === 0 ? "summary-finished" : "summary-unfinished"}">${t.finish}</td><td>${t.remaining}</td></tr>`;
    return panel("graduation-cap", 18, "Credit Point Summary",
      `<div class="summary-content"><div class="table-wrap"><table class="portal-table summary-table"><thead><tr><th>Type</th><th>Required</th><th>Finish</th><th>Remaining</th></tr></thead><tbody>${s.rows.map(row).join("")}${total}</tbody></table></div></div>`);
  }

  UC.registerPage("/", function () {
    const d = UC.data;
    return `<div class="dashboard-layout"><h1 class="sr-only">My Dashboard</h1>
      <div class="dashboard-stats">${stats(d.dashboard)}</div>
      ${favoritesPanel()}
      <div class="dashboard-panels">
        ${newsPanel(d.news)}
        ${panel("clipboard-list", 17, "Survey", `<div class="survey-content">No New Survey</div>`)}
        ${summaryPanel(d.creditPointSummary)}
        ${panel("lightbulb", 17, "Improvement Suggestion", `<div class="improvement-content"><span class="inline-flex items-center gap-1 rounded bg-success px-3 py-1.5 text-xs text-primary-foreground">${icon("plus", 14)}Input Improvement</span></div>`)}
      </div>
    </div>`;
  });
})();
