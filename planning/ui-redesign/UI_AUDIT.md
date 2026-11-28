# UI Audit

## Struktur aktor saat ini
- Entry aktif: `src/App.tsx`.
- Penyimpanan aktif: `StoreProvider` di `src/services/store.tsx`.
- Styling aktif: `src/styles.css`.
- Halaman: Dashboard, Mata Kuliah, Tugas, Catatan, Perkembangan, Pengaturan, Pencarian, Waktu Belajar, Target.
- Komponen UI: Modal, EmptyState, Attachments, StudySchedules, AuthPanel, MigrationPanel.
- Routing: masih menggunakan state/internal navigation; `src/app/router.tsx` hanya scaffold kosong saat ini.

## Kondisi visual saat ini
- Light mode sebagai default visual dan dark mode sebagai override parsial.
- Layout desktop memakai sidebar lebar 238 px.
- Mobile memakai sidebar drawer.
- CSS masih berada dalam satu stylesheet besar yang perlu ditata ulang menjadi design tokens dan komponen modular.
- Banyak markup halaman menggunakan satu baris atau JSX padat, sehingga maintenance dan validasi visual sulit.
- `App.css`, `index.css`, dan `styles.css` memiliki kemungkinan overlap; aturan aktif utama saat ini perlu dipastikan sebelum implementasi.
- Terdapat warna purple yang berasal dari implementasi lama dan belum sepenuhnya konsisten.
- Card, form, modal, dan status memakai variasi styling yang belum terstandarkan.

## Halaman dan kebutuhan audit
### Dashboard
- Sudah action-oriented.
- Masih terlalu bergantung pada card generic dan statistik sederhana.
- Perlu headline hari ini, daftar deadline terdekat, jadwal hari ini, quick action, dan progres ringkas.

### Mata Kuliah
- Memakai split layout kursus dan detail.
- Perlu hierarchy lebih jelas dan attachment tetap mudah ditemukan.

### Tugas
- Form sudah menyederhanakan detail, tetapi perlu deadline tanggal/jam lebih jelas.
- Status, prioritas, overdue, filter, dan completion perlu hierarki visual lebih konsisten.

### Catatan
- Grid catatan layak dipertahankan.
- Perlu tampilan editor dan pin yang lebih tenang.

### Target
- Saat ini goal card memerlukan visual progres yang lebih ringkas.

### Waktu Belajar
- Perlu timer/sesi yang lebih mudah dipahami pada mobile.

### Perkembangan
- Statistik perlu dikurangi agar tidak menjadi dashboard kedua.

### Pencarian
- Perlu visual result type dan target yang jelas.

### Pengaturan
- Padat dan terdiri dari beberapa concern: tema, akun, migrasi, reminder, jadwal, backup.
- Perlu section grouping yang lebih modular tanpa menghilangkan fitur.

## Risiko selama redesign
- Mengubah markup dapat memutus handler bisnis yang terikat event custom.
- Banyak komponen memakai state lokal; tidak boleh merombak store secara visual-only.
- Modal attachment dan task form harus tetap menjaga referensi IndexedDB.
- Navigasi custom tidak boleh terganti tanpa kompatibilitas state.
- Backup/import/reset dan autentikasi harus tetap terhubung ke UI baru.
