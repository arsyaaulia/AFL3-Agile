/* pages/ekivalensi.js — My Learning › Ekivalensi (#/ekivalensi) */
(function () {
  const UC = window.UC;

  UC.registerPage("/ekivalensi", function () {
    const { cell } = UC;
    const s = UC.data.student;
    const rows = UC.data.courses.map((c) =>
      `<tr>${cell.code(c.code)}${cell.name(c.name)}<td>Fundamental Study Program</td><td>${c.eqCredits || c.credits}</td><td>C</td><td class="font-semibold text-success">${c.grade}</td></tr>`
    );

    return `<section class="section-shell">
      ${UC.academicHeading("My Learning · Ekivalensi", true)}
      <div class="p-5 md:p-7">
        ${UC.academicToolbar()}
        <div class="mb-6 grid gap-3 border-b border-border pb-6 text-xs sm:grid-cols-2"><p><span class="text-muted-foreground">Student name</span><strong class="ml-4">${s.name}</strong></p><p><span class="text-muted-foreground">Study program</span><strong class="ml-4">${s.program}</strong></p></div>
        ${UC.periodTable({ title: "Semester 1", headers: ["Subject Code", "Subject Name", "Type", "Credits", "Passing Grade", "Current Grade"], rows })}
      </div>
    </section>`;
  });
})();
