# UC Student Portal — Favourites Feature Enhancement

## Product Context
Proyek ini berfokus pada penyederhanaan antarmuka dan alur interaksi fitur **Favourites** pada **UC Student Portal** (`https://employee.ciputra.ac.id/`). Berdasarkan observasi pengguna, ikon *favourites* yang berukuran kecil dan alur penyimpanan yang berlapis (memerlukan 10 langkah untuk pengaturan folder awal serta 2 langkah tanpa konfirmasi untuk menyimpan halaman aktif) menghambat akses cepat mahasiswa ke layanan rutin. Pada rilis *2-week slice* ini, tim mengimplementasikan tombol simpan *favourites* 1 kali klik, indikator status visual, panel akses cepat di dashboard, serta simulasi autentikasi sesi pengguna.

---

## Project Links
* **Product Requirements Document (PRD):** [PRD Document .md](./docs)
* **Jira Work Tracker:** [Jira Board Project AK](https://student-team-k075u5bc.atlassian.net/jira/software/projects/AK/boards/2/backlog)
* **Design Prototype:** [Figma](https://www.figma.com/design/iCGWz6WWmWHJOlNQ4Rhwlk/Agile-AFL3?node-id=0-1&t=IIM73Ewgc2Fj8xpe-1)

---

## Setup & Running the Project
Proyek ini merupakan aplikasi web *front-end* statis (HTML, CSS, JavaScript) yang dijalankan menggunakan ekstensi **Live Server** di Visual Studio Code:

1. **Clone repositori ini** ke komputer lokal dengan menjalankan perintah `git clone [https://github.com/arsyaaulia/AFL3-Agile.git](https://github.com/arsyaaulia/AFL3-Agile.git)` lalu masuk ke folder `AFL3-Agile`.
2. **Buka folder proyek** tersebut menggunakan aplikasi **Visual Studio Code**.
3. **Install ekstensi Live Server:** Buka menu **Extensions** di VS Code (`Ctrl + Shift + X` di Windows/Linux atau `Cmd + Shift + X` di macOS), cari ekstensi bernama **Live Server** (oleh *Ritwick Dey*), lalu klik **Install**.
4. **Jalankan proyek:** Buka file utama proyek (`index.html` atau `login.html`), lalu klik tombol **Go Live** pada bilah status di pojok kanan bawah jendela VS Code hingga proyek terbuka di browser (`[http://127.0.0.1:5500/](http://127.0.0.1:5500/)`).