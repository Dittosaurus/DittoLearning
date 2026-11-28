# Design Direction

## Identitas visual
DittoLearning tetap menjadi pendamping belajar mahasiswa: tenang, jelas, personal, dan mudah dipindai.

## Referensi yang dianalisis
1. **Dark dashboard:** layout modular, kartu berbentuk lembut, navigasi bawah minimal, hierarki ringkas, dan informasi penting menonjol.
2. **Minimal dark application:** charcoal/black, daftar bersih, teks sekunder redup, serta tidak banyak hiasan.
3. **AI planning assistant:** aksen biru lembut, komposisi lega, action list sederhana, dan animasi interaksi yang terasa modern.

## Token awal
- Background utama: near-black `#0E1014`.
- Surface: `#151820`.
- Surface elevated: `#1C2028`.
- Surface hover: `#232732`.
- Border: `#2A303B`.
- Text utama: `#F4F6FB`.
- Text sekunder: `#A5ADBA`.
- Text muted: `#747C8A`.
- Primary: soft blue `#7EA7FF`.
- Primary strong: `#638EF0`.
- Success: `#65C29A`.
- Warning: `#E9B872`.
- Danger: `#DC7A7F`.

## Tipografi
Gunakan satu family sans-serif modern dengan weight terbatas. Disarankan:
- Display/page title: 28–32 px, weight 700.
- Section title: 18–20 px, weight 650.
- Body: 14–16 px, weight 400–500.
- Caption: 12–13 px, weight 500.
- Tabular numerals untuk tanggal dan jam.

## Radius dan spacing
- Small: 8 px.
- Card: 14–18 px.
- Modal/sheet: 20 px.
- Pill/status: 999 px.
- Base spacing: 4 px; skala utama 8, 12, 16, 20, 24, 32 px.

## Elevation
Gunakan perbedaan surface dan border, bukan glassmorphism atau bayangan berat.
- Card: border tipis + bayangan sangat lembut.
- Modal: bayangan medium dan backdrop hitam 55–65%.
- Floating action: shadow singkat hanya pada aksi utama.

## Motion
- Durasi micro interaction: 120–180 ms.
- Durasi transisi halaman/modal: 180–240 ms.
- Ease: `cubic-bezier(.2,.8,.2,1)`.
- Reduced motion wajib dihormati.

## Light mode
Light mode tetap tersedia. Gunakan nilai tonal yang setara:
- Background `#F4F6FA`.
- Surface `#FFFFFF`.
- Border `#E4E7EC`.
- Text `#171A21`.
- Secondary `#697182`.
