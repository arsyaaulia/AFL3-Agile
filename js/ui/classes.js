/* ui/classes.js — string class utility yang dipakai ulang di banyak tombol */
(function () {
  const UC = (window.UC = window.UC || {});

  const FOCUS = "focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

  UC.cls = {
    // tombol ikon persegi (mis. bintang di panel favorit)
    btnIcon: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors ${FOCUS} hover:bg-accent hover:text-accent-foreground h-9 w-9`,
    // tombol teks bergaris bawah saat hover (mis. "View All")
    btnLink: `inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium cursor-pointer transition-colors ${FOCUS} underline-offset-4 hover:underline h-8 rounded-md px-3 text-xs text-primary-foreground`,
    // tab My Academic yang berupa <button>/<a> dengan gaya tombol
    btnTab: `inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors ${FOCUS} hover:bg-accent hover:text-accent-foreground px-4 py-2 academic-tab h-auto rounded-none`
  };
})();
