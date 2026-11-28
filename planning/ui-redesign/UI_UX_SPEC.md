# UI/UX Page Specification

## Shell
Desktop:
- Sidebar kiri 220–232 px.
- Header singkat dengan pencarian global.
- Konten memiliki max-width 1180 px.
- Navigation aktif ditandai background dan indikator kiri atau aksen biru lembut.

Mobile:
- Sidebar diganti bottom navigation atau compact drawer.
- Menu utama hanya Ringkasan, Tugas, Mata Kuliah, Catatan, dan Pengaturan.
- Waktu Belajar, Perkembangan, dan Target tersedia sebagai shortcut atau secondary menu agar tidak membebani tab bar.
- Header compact tanpa shadow berat.

## Dashboard
Urutan:
1. Sapaan singkat dan tanggal hari ini.
2. Satu panel "Yang perlu dilakukan" berisi maksimal lima tugas terdekat.
3. Jadwal belajar hari ini dalam satu baris atau card kompak.
4. Dua quick actions: Tambah tugas dan Tambah catatan.
5. Materi terkini atau mata kuliah aktif.
6. Perkembangan ringkas 1 indikator saja.

Deadline harus menampilkan tanggal, jam, mata kuliah, status tugas, dan indikator terlambat secara jelas.

## Mata Kuliah
- Daftar mata kuliah sebagai rail/kartu kiri pada desktop.
- Mobile menjadi daftar vertikal, detail dibuka sebagai panel berikutnya.
- Materi dan submateri menggunakan hierarchy indentasi ringan.
- Lampiran ditampilkan dengan nama, ekstensi, ukuran, dan action open/remove.

## Tugas
- Toolbar pencarian dan filter satu baris.
- List diurutkan berdasarkan deadline terdekat.
- Satu row memuat checkbox, nama, mata kuliah, deadline lengkap, dan status priority.
- Modal add/edit hanya menampilkan nama, mata kuliah, deadline, jam, dan prioritas lebih dulu; detail tambahan collapsed.

## Catatan
- Grid 2–3 kolom desktop, satu kolom mobile.
- Pin terlihat dengan ikon sederhana.
- Editor tetap sederhana dan tidak memerlukan rich text kompleks.

## Target dan Perkembangan
- Target disajikan sebagai daftar ringkas, bukan dashboard statistik penuh.
- Hanya metrik yang memiliki tindakan nyata: topik selesai, tugas selesai, waktu belajar, mata kuliah aktif.

## Waktu Belajar
- Timer atau form sesi terfokus.
- Tidak menampilkan statistik berlebih selama sesi aktif.

## Pencarian
- Hasil dikelompokkan berdasarkan tipe.
- Setiap item dapat diklik dan mengarah ke entity terkait.
- Empty state dan no-results harus jelas.

## Pengaturan
- Card section dipisahkan berdasarkan: Akun, Tampilan, Pengingat, Jadwal, Cadangan, Tentang.
- Informasi cloud dan status koneksi ditampilkan sebagai status, bukan form panjang.

## Modal dan sheets
- Desktop: modal centered.
- Mobile: bottom sheet atau modal hampir penuh dengan handle visual.
- Tutup lewat close button dan backdrop.
- Validasi dan pesan error dekat field.
