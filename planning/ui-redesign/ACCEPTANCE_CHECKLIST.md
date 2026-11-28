# Acceptance Checklist

## Visual
- [ ] Dark mode elegan dan menjadi default tampilan yang jelas.
- [ ] Light mode tetap berfungsi tanpa pemutusan data.
- [ ] Warna, radius, border, dan spacing konsisten.
- [ ] Tipografi mudah dibaca pada 320 px hingga desktop.
- [ ] Tidak ada glassmorphism berlebihan.
- [ ] Iconography konsisten dan tidak ambigu.
- [ ] Aksen biru digunakan sebagai primary state, bukan dekorasi berlebihan.

## Dashboard
- [ ] Deadline terdekat terlihat dalam beberapa detik.
- [ ] Deadline menunjukkan tanggal dan jam.
- [ ] Jadwal hari ini terlihat jika tersedia.
- [ ] Quick action menambah tugas berfungsi.
- [ ] Quick action akses materi berfungsi.
- [ ] Materi aktif/progres ringkas tersedia.
- [ ] Tidak ada fake data.

## Fitur lama
- [ ] CRUD mata kuliah, materi, submateri, tugas, catatan, target, dan sesi tetap berfungsi.
- [ ] Attachment IndexedDB dapat dibuka, diganti, dan dihapus.
- [ ] Search hasil dapat dibuka dan menavigasi target yang benar.
- [ ] Reminder/local notification tetap berfungsi.
- [ ] Supabase/auth/migration UI tidak hilang.
- [ ] Google Drive integration states tidak hilang.
- [ ] LocalStorage dan IndexedDB data tetap utuh.
- [ ] Backup dan restore tetap berfungsi sesuai implementasi.

## Accessibility
- [ ] Semua tombol memiliki accessible name.
- [ ] Keyboard dapat mencapai semua control.
- [ ] Focus indicator terlihat.
- [ ] Modal menutup dengan Escape/backdrop bila implementasi mendukung.
- [ ] Kontras teks sekunder memadai.
- [ ] Status tidak hanya memakai warna.
- [ ] Reduced motion diterapkan.

## Responsive
- [ ] Tidak ada horizontal overflow pada mobile.
- [ ] Navigasi mobile mudah dijangkau.
- [ ] Bottom navigation atau drawer tidak menutupi konten utama.
- [ ] Form dan modal usable pada layar kecil.
- [ ] Desktop tidak sekadar mengembangkan layout mobile.

## Validation
- [ ] TypeScript check dijalankan.
- [ ] Lint dijalankan jika tersedia.
- [ ] Automated tests dijalankan jika tersedia.
- [ ] Production build dijalankan.
- [ ] Folder dist benar-benar terverifikasi.
- [ ] Browser console tidak memiliki error baru.
- [ ] Data pengguna diuji tetap utuh setelah tampilan berubah.
