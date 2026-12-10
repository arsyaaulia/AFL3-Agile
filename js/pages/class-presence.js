/* pages/class-presence.js — My Academic › Class Presence (#/class-presence) */
(function () {
  const UC = window.UC;

  UC.registerPage("/class-presence", function () {
    const { cell } = UC;
    const rows = UC.data.courses.map((c) =>
      `<tr>${cell.code(c.code)}${cell.name(c.name)}<td>${c.attended}</td><td>${c.total}</td>${cell.badge(Math.round((c.attended / c.total) * 100) + "%")}</tr>`
    );

    return `<section class="section-shell">
      ${UC.academicHeading("My Academic", true)}
      ${UC.academicTabs("presence")}
      <div class="p-5 md:p-7">
        ${UC.academicToolbar()}
        ${UC.periodTable({ title: "Class Presence", headers: ["Code", "Subject Name", "Attended", "Total Classes", "Attendance"], rows })}
      </div>
    </section>`;
  });
})();
