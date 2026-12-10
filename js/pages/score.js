/* pages/score.js — My Academic › Score (#/score) */
(function () {
  const UC = window.UC;

  UC.registerPage("/score", function () {
    const { cell } = UC;
    const rows = UC.data.courses.map((c) =>
      `<tr>${cell.code(c.code)}${cell.name(c.name)}<td>${c.credits}</td>${cell.badge(c.grade)}<td>${c.points.toFixed(2)}</td></tr>`
    );

    return `<section class="section-shell">
      ${UC.academicHeading("My Academic", true)}
      ${UC.academicTabs("score")}
      <div class="p-5 md:p-7">
        ${UC.academicToolbar()}
        ${UC.periodTable({ title: "Academic Scores", headers: ["Code", "Subject Name", "Credits", "Grade", "Grade Points"], rows })}
      </div>
    </section>`;
  });
})();
