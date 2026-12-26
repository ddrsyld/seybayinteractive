# DESIGN.md — Sistem Visual SEYBAY

Sistem desain website **SEYBAY** bersumber dari *Investor Pitch Deck* dan warna emblem elang resmi, dirapikan dengan prinsip anti-slop agar terasa seperti arsip birokrasi fisik yang hangat dan terpadu — bukan landing page gelap generik.

## 1. Palet Warna & Permukaan

Hindari hitam pekat (`#171D20`, `#111`, `#000`) maupun blob gradasi radial. Gunakan transisi tonal yang selaras antara kertas arsip, map kraft, dan biru-abu baja Azura Corp:

| Token | Hex | Peran |
| :--- | :--- | :--- |
| `--color-paper` | `#F4EFE2` | Latar dasar kertas arsip (`.paper-surface`) |
| `--color-paper-warm` | `#E8DFCB` | Lapisan kertas lebih hangat untuk variasi band (`.paper-band`) |
| `--color-paper-kraft` | `#DCD0B6` | Latar map kraft untuk bagian arketipe (`.kraft-surface`) |
| `--color-paper-card` | `#FBF7ED` | Permukaan kartu dokumen & arsip |
| `--color-paper-line` | `rgba(33, 40, 43, 0.14)` | Garis pemisah tipis (*hairline*) pada permukaan terang |
| `--color-ink` | `#21282B` | Tinta utama |
| `--color-ink-secondary` | `#434D52` | Teks isi sekunder |
| `--color-ink-muted` | `#5F696E` | Label pendukung & meta |
| `--color-azura` | `#203A59` | Biru korporasi Azura Corp (tab aktif, aksen info) |
| `--color-slate-deep` | `#324652` | Biru-abu gelap dari lingkaran emblem elang (`.slate-surface`) |
| `--color-slate-panel` | `#3C515F` | Bidang dalam pendukung di atas `.slate-surface` |
| `--color-slate-edge` | `rgba(244, 239, 226, 0.18)` | Garis pemisah tipis di atas permukaan slate |
| `--color-amber-lcd` | `#E8B872` | Angka LCD jam `14:34` & aksen label di atas slate |
| `--color-approve` | `#1F7A35` | Stempel hijau `Approved` |
| `--color-reject` | `#B5312B` | Stempel merah `Rejected`, CTA utama, garis progres gulir |

### Irama Transisi Antar Bagian
1. **Hero (`#beranda`)**: `.paper-surface` (`#F4EFE2`) → bingkai loket melebar penuh `100vw × 100vh` menuju warna slate-baja.
2. **Enam Arsip 3D (`#terbang`)**: `.slate-surface` (`#324652`) — kedalaman lorong 3D yang menyambung mulus dari kaca loket hero tanpa lompatan ke hitam pekat.
3. **Mekanik Utama (`#fitur`)**: `.paper-surface` (`#F4EFE2`) — ruang bernapas terang dengan tata letak asimetris (1 kartu split lebar + 2 kartu berdampingan).
4. **Tujuh Arketipe Warga (`#arketipe`)**: `.kraft-surface` (`#DCD0B6`) — nuansa map arsip dengan kartu `#FBF7ED`, tinta gelap `#21282B`, dan tab aktif `#203A59`.
5. **Rumah Aldo (`#rumah`)**: `.paper-band` (`#E8DFCB`) — paralaks berlawanan `jendela.webp` & `lemari.webp`.
6. **Roadmap (`#roadmap`)**: `.paper-surface` (`#F4EFE2`) — linimasa Q1–Q4 terhubung garis merah yang tergambar saat digulir.
7. **Unduh itch.io (`#unduh`)**: `.paper-band` (`#E8DFCB`) membungkus satu kartu fokal `.slate-surface` (`#324652`) berisi tiket & stempel interaktif.
8. **Footer**: `.paper-surface` (`#F4EFE2`).

## 2. Tipografi
- **Display / Judul & Dokumen**: `Courier Prime` (`font-display`) — bobot `400`–`600` (hindari `700`/`800` berlebihan).
- **Body**: `Public Sans` (`font-sans`) — keterbacaan bersih untuk paragraf Indonesia.
- **Data / Micro-label / Jam**: `IBM Plex Mono` (`font-mono`) dengan `tabular-nums` untuk angka suhu, nomor urut, tanggal, dan jam `14:34`.
- **Gaya label**: Gunakan *sentence case* (`Pos perbatasan 04`, `Cap Approve`, `Mekanik utama`). Hindari huruf kapital berjajar dengan tracking lebar, hindari kutipan miring (*italic*), dan hindari tanda seru yang berlebihan.

## 3. Bentuk, Spasi, dan Bayangan
- **Skala radius seragam**: `rounded-[4px]` untuk kartu, tombol, tab, dan panel; `rounded-[2px]` untuk elemen dalam (kolom cap, thumbnail).
- **Skala spasi**: Konsisten kelipatan `4px`; lebar kontainer utama `max-w-[1160px]`.
- **Bayangan**: Hanya bayangan netral gelap lembut untuk properti fisik (`prop-shadow`, `prop-shadow-heavy`) dan elevasi kartu arsip. **Dilarang memakai glow berwarna atau neon shadow.**

## 4. Koreografi Gerak (*Scroll & Interaction*)
- **Smooth scroll**: `Lenis` (`duration: 1.15`), otomatis nonaktif saat `prefers-reduced-motion: reduce`.
- **Alur cerita satu shift**: Bab 01 Pos Perbatasan -> 02 Berkas masuk -> 03 Pemeriksaan -> 04 Warga di antrean -> 05 Rumah Aldo -> 06 Harga keputusan -> 07 Giliranmu. `StoryChapterMarker` menandai bab dan `StoryBookCompanion` merangkum adegan aktif di buku yang terbuka saat guliran.
- **Perpindahan adegan**: Setiap bab mempertahankan latar dan properti SEYBAY. Progres dokumen di lorong 3D menjadi penunjuk urutan, lalu cerita berpindah dari keputusan petugas ke akibatnya pada keluarga Aldo.
- **Kurva standar**: Satu kurva ease-out `[0.22, 1, 0.36, 1]` tanpa efek pantul berlebihan atau animasi berulang tanpa interaksi.
- **Gerak terhubung guliran**:
  - `ScrollHeatBar`: Garis merah tipis `2px` solid di atas layar.
  - `ParallaxHeroSection`: Bingkai loket melebar penuh layar, teks judul memudar, kaca/properti bergeser parallax.
  - `FlyThroughStage`: Perspektif CSS 3D asli (`perspective: 1050px`, `transform-style: preserve-3d`, `translate3d(x, y, z)`) yang berjalan maju melewati 6 arsip berselang-seling.
  - `BioCheckVisual`: Garis pemindai hijau bergerak mulus mengikuti posisi guliran kartu.
  - `HomeAtmosphereStrip`: Gerak vertikal dan rotasi tipis berlawanan antara `jendela.webp` dan `lemari.webp`.
  - `AnimatedRoadmapSection`: Garis merah `scaleX` tergambar mengikuti guliran dari Q1 ke Q4.
- **Interaksi stempel**: Satu-satunya animasi CSS adalah `stamp-impact` (`200ms` ease-out) saat pengunjung menekan tombol `Cap Approve` / `Cap Reject` pada tiket.

## 5. Anti-Pattern yang Harus Dihindari
- Pita marquee/ribbon teks berjalan sebagai pengisi antar bagian.
- Latar belakang hitam pekat, blob radial, cross-hatch berat, atau grid teknis palsu.
- Jargon seperti `Z-Axis Depth` atau `Z = -56m` di antarmuka pengguna.
- Tiga kartu vertikal identik berjejer tanpa variasi hierarki.
- Menempelkan stempel ke gambar buku panduan (`cover_book.webp` / `hal1_book.webp`).
- Memanggil hook Framer Motion secara bersyarat (misal `scrollProgress ? useTransform(...) : 0`).
