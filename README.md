# UC Makassar Student Portal

Buka `index.html` langsung di browser (tanpa server/build). Letakkan gambar berita di `assets/news.png`.

```
index.html              kerangka (topbar, rail, dialog, drawer) + urutan <link>/<script>
css/
  base.css              urutan @layer, design tokens, reset  (muat PERTAMA)
  utilities.css         utility class bergaya Tailwind (yang dipakai saja)
  layout.css            rail, topbar, konten, heading halaman
  components/           buttons, cards, tables, tabs, favorites, notice, dialog, drawer
  pages/                dashboard.css, academic.css
js/
  data/                 site.js (halaman, menu, config) · student.js (semua data tampilan)
  core/                 utils.js · store.js (state/localStorage) · router.js
  ui/                   icons, classes, notice, overlay, favorite-dialog, main-menu
  components/           academic.js (tab, toolbar, tabel periode — dipakai bersama)
  features/             favorites.js (toggle, refresh, rekomendasi)
  pages/                satu file per halaman: dashboard, academic, score,
                        class-presence, ekivalensi, point-form
  main.js               titik masuk
```

Tambah halaman baru: (1) daftarkan di `js/data/site.js`, (2) buat `js/pages/nama.js`
dengan `UC.registerPage("/path", () => "<html>")`, (3) tambahkan `<script>` di `index.html`.
