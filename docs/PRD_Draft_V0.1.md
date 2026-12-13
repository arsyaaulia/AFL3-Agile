# Product Requirements Document (PRD)

## Product Overview
* **Product Owner:** Arnold Nasir
* **Target Date:** 17 May 2027
* **Document Status:** DRAFT V0.1
* **Team Members:** Arsya Aulia Amira & Keihan Pradika Muzaki
* **Quick Links:**
  * Evidence Memo: https://github.com/arsyaaulia/AFL3-Agile.git
  * Designs: [Figma](https://www.figma.com/design/iCGWz6WWmWHJOlNQ4Rhwlk/Agile-AFL3?node-id=0-1&t=IIM73Ewgc2Fj8xpe-1)
  * Loom Demo: -
  * Work Tracker: https://student-team-k075u5bc.atlassian.net/jira/software/projects/AK/boards/2/backlog?atlOrigin=eyJpIjoiNzU1OGUzNWFmMDA4NGExYjhkMDczMDViZmFiZjQ4NjAiLCJwIjoiaiJ9

---

## Objective
Untuk mempermudah pencarian informasi dalam platform CEdX Ciputra.

---

## Success Metrics
| Goal | Metric |
| :--- | :--- |
| Menyederhanakan navigasi menu | Waktu rata-rata pengguna menemukan menu yang dituju berkurang ≥ 40% dibandingkan desain lama. |
| Meningkatkan kemudahan penggunaan fitur "Favourites" | • Tingkat penerimaan (acceptance rate) terhadap notifikasi saran auto-favourite mencapai ≥ 30%<br>• Jumlah langkah untuk menyimpan menu ke favourites berkurang 3 langkah |
| Meningkatkan akurasi & keandalan panduan AI Assistant | • Skor kepuasan pengguna terhadap bantuan AI Assistant meningkat 30%<br>• Tingkat kegagalan pencarian informasi melalui AI Assistant turun hingga <5% |
| Meningkatkan kemandirian pengguna melalui kelengkapan User Guides | 80% menu dan halaman utama pada portal memiliki User Guide yang lengkap |
| Meningkatkan visibilitas fitur pencarian agar lebih mudah ditemukan pengguna | Waktu yang dibutuhkan pengguna untuk menemukan search bar berkurang menjadi < 5 detik sejak membuka halaman. |
| Mempercepat alur akses dokumen peraturan akademik UCM | Jumlah langkah untuk melihat keseluruhan isi peraturan akademik UCM dari halaman dashboard berkurang dari 3 klik menjadi 1-2 klik saja |
| Menyelaraskan label section Event & News dan konten menjadi "Peraturan Akademik" | 100% kesesuaian antara judul section dengan isi dokumen yang ditampilkan tidak lagi memakai label Event & News |

---

## Assumptions
| Category | Assumption |
| :--- | :--- |
| Users | Pengguna tidak menyadari keberadaan fitur Favourites karena ukurannya yang kecil serta membutuhkan 2-10 langkah untuk menyimpan satu halaman favorit. |
| Users | Pengguna kesulitan dan kewalahan menemukan menu yang dibutuhkan karena banyaknya pilihan menu dan sub-menu di sidebar. |
| Users | Pengguna merasa membuang-buang waktu ketika harus melewati 3 langkah dan berpindah ke Google Drive terpisah hanya untuk membaca Peraturan Akademik UCM. |
| Technical Constraint | Sulit karena servernya di Surabaya. |
| Business Goals | Akan memakan banyak biaya dari operasional dan sosialisasi. |

---

## Milestones
* [**Roadmap Link:**](https://student-team-k075u5bc.atlassian.net/jira/software/projects/AK/summary?atlOrigin=eyJpIjoiZWViMjhmNGE2OWE4NDU1OGFiMDc0ZWY4ZmZjMzk3MTMiLCJwIjoiaiJ9) -

---

## Requirements
| Requirement | User Story | Importance | Jira Issue | Notes |
| :--- | :--- | :--- | :--- | :--- |
| R-01: Tombol simpan favorite dalam satu kali klik di setiap halaman | Sebagai mahasiswa, saya ingin menambahkan halaman yang sedang saya buka ke dalam daftar favorites hanya dengan satu kali klik, agar saya tidak perlu melewati langkah berlapis. | HIGH | TBD | Must. Evidence E05. |
| R-02: Peningkatan ukuran dan kontras ikon Favorite | Sebagai mahasiswa, saya ingin ikon favorite memiliki ukuran yang lebih besar dan warna yang lebih kontras di setiap halaman, agar saya dapat langsung menyadari keberadaan fitur tersebut. | HIGH | TBD | Must. Evidence E02. |
| R-03: Indikator status visual halaman sudah tersimpan di Favorites | Sebagai mahasiswa, saya ingin melihat perbedaan tampilan ikon bintang yang pernah saya simpan setiap kali saya membukanya lagi agar saya tahu halaman tersebut sudah ada di daftar favorites tanpa harus membuka menu favorite. | MEDIUM | TBD | Must. Evidence E02, E05 |
| R-04: Panel akses cepat daftar menu favorites di dashboard | Sebagai mahasiswa, saya ingin melihat daftar pintasan menu favorite saya secara langsung melalui panel yang mudah dijangkau di dashboard, agar saya bisa membuka menu rutin dalam sekali klik. | MEDIUM | TBD | Must. Evidence E02 |
| R-05: Notifikasi rekomendasi otomatis untuk menu yang sering diakses | Sebagai mahasiswa, saya ingin mendapatkan notifikasi saran untuk menambahkan suatu menu ke favorite setelah saya mengunjunginya lebih dari 5 kali agar menu rutin saya otomatis terkumpul. | MEDIUM | TBD | Should. Evidence E02 |
| R-06: Indikator konfirmasi visual saat berhasil menyimpan menu favorite | Sebagai mahasiswa saya ingin melihat notifikasi pesan singkat saat halaman berhasil ditambahkan ke favourites agar saya yakin halaman tersebut sudah tersimpan. | LOW | TBD | Should. Evidence E05 |
| R-07: Pengelompokan dan pengurutan pada menu favorite | Sebagai mahasiswa, saya ingin mengatur urutan dan mengelompokkan menu favorite saya secara opsional, agar daftar menu favorite yang banyak tetap rapi dan mudah dicari. | LOW | TBD | Could. Evidence E02 |
| R-08: Penyederhanaan kategori menu utama pada sidebar desktop | Sebagai mahasiswa, saya ingin daftar menu di sidebar dikelompokkan ulang berdasarkan relevansi aktivitas mahasiswa, agar saya tidak kewalahan melihat terlalu banyak pilihan menu. | HIGH | TBD | Must. Evidence E01 |
| R-09: Desain ulang sidebar navigasi responsif yang untuk tampilan mobile | Sebagai mahasiswa yang mengakses portal lewat HP, saya ingin tampilan menu navigasi dibuat ringkas agar saya bisa berpindah menu dengan nyaman. | HIGH | TBD | Must. Evidence E01 |
| R-10: Peningkatan kontras warna pada kolom search bar utama | Sebagai mahasiswa, saya ingin searchbar dibuat dengan warna yang menonjol di bagian atas halaman, agar saya bisa langsung menemukannya saat butuh mencari sesuatu. | HIGH | TBD | Must. Evidence E06 |
| R-11: Shortcut langsung menuju Peraturan Akademik UCM dari dashboard | Sebagai mahasiswa, saya ingin mengakses menu peraturan Akademik UCM langsung dari halaman dashboard, agar saya tidak perlu melewati 3 langkah terpisah. | HIGH | TBD | Must. Evidence E07. |
| R-12: Pratinjau dokumen Peraturan Akademik langsung di dalam Portal (Embed) | Sebagai mahasiswa, saya ingin membaca keseluruhan isi Peraturan Akademik langsung di halaman portal tanpa harus dialihkan ke tab Google Drive terpisah agar lebih cepat dan praktis. | MEDIUM | TBD | Should. Evidence E07 |
| R-13: Integrasi hasil pencarian utama dengan dokumen di Student Document Information | Sebagai mahasiswa saya ingin pencarian utama di dashboard juga menampilkan dokumen dari student document information agar saya tidak perlu mencari keyword lain atau mencari di menu lebih lama lagi. | MEDIUM | TBD | Should. Evidence E07 |
| R-14: Penyesuaian label bagian News & Events | Sebagai mahasiswa, saya ingin label pada bagian News & Events diganti menjadi Peraturan Akademik agar saya tidak terjebak dengan label sectionnya. | MEDIUM | TBD | Must. Evidence E08 |
| R-15: Tombol unduh langsung PDF Peraturan Akademik UCM | Sebagai mahasiswa saya ingin mengunduh file PDF Peraturan Akademik terbaru langsung dari halaman pratinjau di portal, agar saya dapat menyimpannya untuk dibaca secara offline. | LOW | TBD | Could. Evidence E07 |
| R-16: Update informasi peraturan akademik | Sebagai mahasiswa, saya ingin agar informasi peraturan akademik terus update tiap tahunnya agar saya tidak menerima informasi yang mungkin sudah tidak berlaku. | MEDIUM | TBD | Should. Evidence E08 |
| R-17: Pembaruan basis pengetahuan layanan CIS pada AI Assistant | Sebagai mahasiswa saya ingin AI assistant mengenali seluruh layanan dan formulir yang tersedia di portal agar saya mendapatkan jawaban yang akurat. | MEDIUM | TBD | Should. Evidence E03 |
| R-18: Penambahan pertanyaan saran cepat pada AI Assistant | Sebagai mahasiswa, saya ingin melihat contoh saran pertanyaan di chat AI Assistant agar saya tahu layanan apa saja yang bisa ditanyakan. | LOW | TBD | Could. Evidence E03 |
| R-19: Penambahan tombol bantuan "User Guide" kontekstual di seluruh halaman utama | Sebagai mahasiswa, saya ingin setiap halaman layanan memiliki user guide yang lengkap agar saya tidak bingung memahami fungsi halaman yang baru dibuka pertama kali. | LOW | TBD | Could. Evidence E04 |
| R-20: Pencarian kata kunci di dalam halaman User Guides | Sebagai mahasiswa, saya ingin mencari topik panduan tertentu menggunakan kolom pencarian di halaman User Guides, agar saya tidak perlu membaca seluruh panduan dari atas ke bawah. | LOW | TBD | Could. Evidence E04 |

---

## Out of Scope
Saat ini hanya fokus pada perbaikan UI sehingga untuk perbaikan yang melibatkan logika sistem backend dan integrasi data akan dikeluarkan dari ruang lingkup saat ini dan akan dijadwalkan pada sprint selanjutnya dengan alokasi waktu pengembangan yang lebih panjang.

---

## Design
* [Figma](https://www.figma.com/design/iCGWz6WWmWHJOlNQ4Rhwlk/Agile-AFL3?node-id=0-1&t=IIM73Ewgc2Fj8xpe-1)

---

## Open Questions
| Question | Answer | Date Answered |
| :--- | :--- | :--- |
| e.g., How might we make users more aware of this feature? | e.g., We'll announce the feature with a blog post and a presentation | Type/date to add a date |

---

## Reference Links
* -