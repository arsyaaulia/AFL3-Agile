## Jira Issue
- **Jira Key:** `AK-XX` *(Ganti `XX` dengan nomor tiket Jira, contoh: `AK-12`)*
- **Link Jira:** `[https://student-team-k075u5bc.atlassian.net/browse/AK-XX](https://student-team-k075u5bc.atlassian.net/browse/AK-XX)` *(Ganti `AK-XX` sesuai key tiket di atas sebelum membuat PR)*

## Ringkasan Perubahan (Summary)
<!-- Jelaskan secara singkat apa yang diubah atau ditambahkan pada PR ini dan tujuannya -->
- [Ringkasan 1-2 kalimat mengenai perubahan yang dilakukan dan tujuannya]

## Risiko (Risk)
<!-- Sebutkan potensi dampak atau risiko dari perubahan ini terhadap fitur lain di UC Student Portal -->
- **Tingkat Risiko:** Low / Medium / High
- **Potensi Dampak:** [Jelaskan bagian atau fitur yang berpotensi terdampak]

## Rencana Rollback (Rollback Plan)
<!-- Sesuaikan langkah verifikasi akhir dengan fitur yang diubah pada PR ini -->
1. Buka tab **Pull Requests** pada repositori GitHub dan pilih PR yang sudah di-*merge* ini.
2. Klik tombol **Revert** untuk membuat PR pembalikan otomatis, lalu *merge* ke `main` (atau jalankan `git revert <commit-hash>` secara lokal).
3. Verifikasi kembali [sebutkan halaman/fitur spesifik yang diubah pada PR ini] melalui Live Server setelah *rollback*.

## Rencana Tes (Test Plan)
<!-- Tuliskan skenario pengujian manual, aksesibilitas, dan otomatis yang dilakukan -->
- [ ] **Tes Manual:** Menjalankan proyek secara lokal menggunakan VS Code Live Server (`[http://127.0.0.1:5500/](http://127.0.0.1:5500/)`) dan menguji alur fitur sesuai Acceptance Criteria.
- [ ] **Tes Aksesibilitas (khusus perubahan UI):** Memeriksa rasio kontras warna tombol/ikon dan memastikan elemen dapat dioperasikan menggunakan keyboard (`Tab` / `Enter`).
- [ ] **Tes Otomatis & CI:** Menjalankan *linter*, *unit test*, dan *secret scan* melalui workflow CI (atau jelaskan di sini jika *test suite* belum tersedia untuk bagian ini).
- [ ] Memastikan tidak ada *error* pada *Console* browser dan tampilan responsif tetap rapi.

## Screenshot / Bukti Visual
<!-- Lampirkan tangkapan layar tampilan UI sebelum/sesudah perubahan atau hasil pengujian -->
| Sebelum (Before) | Sesudah (After) |
| :---: | :---: |
| *(Tempel screenshot di sini)* | *(Tempel screenshot di sini)* |

## Checklist Definition of Done (DoD)
- [ ] PR ini hanya ditujukan untuk **satu issue Jira** dan diawali dengan Jira Key (`AK-XX`) pada branch, commit, serta judul PR.
- [ ] Kode berjalan sesuai Acceptance Criteria (Given/When/Then) pada tiket Jira terkait.
- [ ] Tidak ada *credentials*, token, atau data sensitif (*secrets*) yang ikut ter-commit.
- [ ] Seluruh *checks* tes dan CI berjalan serta berstatus hijau (*pass*).
- [ ] Sudah direview oleh minimal 1 anggota tim (*substantive review*, mencakup kebenaran logika, keamanan, tes, keterbacaan, dan aksesibilitas UI) sebelum di-*merge* ke `main`.
- [ ] Dokumentasi terkait (`README.md` atau `docs/PRD.md`) telah diperbarui jika ada perubahan alur/spesifikasi.
- [ ] Status dan detail issue di Jira telah diperbarui sesuai progres terkini.
- [ ] Catatan rilis (*release note*) telah diperbarui untuk mencantumkan perubahan ini.