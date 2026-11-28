# Implementation Plan

Tahap ini menjadi referensi hanya setelah planning disetujui.

## 1. Design foundation
- Tambahkan/organisasi kembali CSS variables untuk light dan dark mode.
- Definisikan typography, radius, spacing, elevation, dan interaction tokens.
- Buat primitive components yang tidak mengubah Store atau API.

## 2. Application shell
- Standarkan header, sidebar, bottom/drawer navigation.
- Pisahkan navigation label dan section state agar search/navigation tetap kompatibel.
- Pastikan active state dan keyboard focus jelas.

## 3. Dashboard
- Susun ulang hierarchy menggunakan data nyata.
- Tambahkan deadline date/time, jadwal hari ini, quick action, materi terbaru, dan progres ringkas.
- Hilangkan card statistik yang tidak memiliki dampak pada keputusan hari ini.

## 4. Halaman utama
Urutan bertahap:
1. Tugas.
2. Mata Kuliah dan lampiran.
3. Dashboard final.
4. Catatan.
5. Target dan Perkembangan.
6. Waktu Belajar.
7. Pencarian.
8. Pengaturan dan autentikasi cloud.

## 5. Interaction polish
- Modal/sheet, dropdown, toast, empty/loading/error states.
- Hover, focus, pressed, disabled, overdue, completed states.
- Animasi halus dan reduced-motion support.

## 6. Responsive validation
- Minimum 320 px untuk mobile.
- 390 px sebagai target utama smartphone.
- 768 px tablet.
- 1024 px laptop.
- 1440 px desktop.
- Tanpa horizontal overflow.

## 7. Validation
- TypeScript check.
- Lint.
- Automated tests yang tersedia.
- Production build.
- Verifikasi folder dist.
- Browser manual untuk navigation, forms, modal, attachment, theme, search, dan cloud fallback.

## Stop points
Setiap tahap berhenti setelah build dan review visual; jangan melanjutkan halaman lain tanpa validasi bertahap.
