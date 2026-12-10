/* ==========================================================================
   components/academic.js — potongan UI yang dipakai bersama halaman akademik
   (tab My Academic, toolbar periode, tabel per periode)
   ========================================================================== */
(function () {
  const UC = (window.UC = window.UC || {});
  const { esc } = UC;

  const TABS = [
    { key: "schedule",    label: "Schedule" },
    { key: "score",       label: "Score",          href: "#/score" },
    { key: "presence",    label: "Class Presence", href: "#/class-presence" },
    { key: "result-card", label: "Result Card" },
    { key: "transcript",  label: "Academic Transcript" },
    { key: "histories",   label: "Status Histories" },
    { key: "curriculum",  label: "Curriculum" },
    { key: "archive",     label: "Document Archive" },
    { key: "cpl",         label: "CPL Report" }
  ];

  /* active: "histories" | "score" | "presence" */
  UC.academicTabs = function (active) {
    const onHistories = active === "histories";
    const items = TABS.map((t) => {
      if (t.key === "schedule") {
        return onHistories
          ? `<button class="${UC.cls.btnTab}">Schedule</button>`
          : `<a class="${UC.cls.btnTab}" href="#/academic">Schedule</a>`;
      }
      if (t.key === "histories" && onHistories) {
        return `<button class="${UC.cls.btnTab} active">Status Histories</button>`;
      }
      if (t.href) {
        return t.key === active
          ? `<a class="academic-tab active" href="${t.href}" data-status="active" aria-current="page">${t.label}</a>`
          : `<a class="academic-tab" href="${t.href}">${t.label}</a>`;
      }
      return `<span class="academic-tab">${t.label}</span>`;
    });
    return `<nav class="academic-tabs" aria-label="Academic tabs">${items.join("")}</nav>`;
  };

  /* Heading biru: ikon + judul + (opsional) label periode */
  UC.academicHeading = function (title, showPeriod) {
    return `<div class="section-heading"><span class="flex items-center gap-2">${UC.icon("user-round", 23)}${title}</span>${showPeriod ? `<span class="text-[10px] font-normal opacity-80">${UC.data.period.label}</span>` : ""}</div>`;
  };

  /* Baris tombol "Current Academic Guidelines / Calendar" + chip periode */
  UC.academicToolbar = function () {
    const p = UC.data.period;
    const chip = "inline-flex items-center gap-2 rounded bg-gold-soft px-3 py-2.5 text-[11px] font-medium text-gold";
    return `<div class="mb-8 flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2"><span class="${chip}">${UC.icon("download", 14)}Current Academic Guidelines</span><span class="${chip}">${UC.icon("calendar-days", 14)}Current Academic Calendar</span></div><span class="rounded border border-border bg-card px-3 py-2.5 text-[11px]">${p.label} · ${p.range}</span></div>`;
  };

  /* Tabel per periode: judul, header kolom, dan baris (HTML <tr> sudah jadi) */
  UC.periodTable = function ({ title, headers, rows }) {
    const p = UC.data.period;
    return `<div class="mb-3 flex flex-wrap items-center justify-between gap-3"><div><p class="text-[10px] font-medium text-muted-foreground">PERIOD: ${p.eyebrow}</p><h2 class="mt-1 text-lg font-semibold">${title}</h2></div><span class="text-[11px] text-muted-foreground">${rows.length} subjects</span></div><div class="table-wrap rounded-md border border-border"><table class="portal-table"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div><div class="mt-5 flex items-center justify-between text-[11px] text-muted-foreground"><span>Showing ${rows.length} subjects</span><span>Academic year ${p.academicYear}</span></div>`;
  };

  /* Sel yang sering muncul */
  UC.cell = {
    code: (c) => `<td class="text-muted-foreground">${esc(c)}</td>`,
    name: (n) => `<td class="font-medium">${esc(n)}</td>`,
    badge: (text) => `<td><span class="rounded bg-success-soft px-2 py-1 font-semibold text-success">${text}</span></td>`
  };
})();
