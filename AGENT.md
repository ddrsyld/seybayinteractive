# AGENT.md — SEYBAY Showcase

Panduan konteks untuk sesi AI berikutnya agar seluruh keputusan produk, aset, dan batasan desain tetap konsisten.

## Tentang Proyek
- **Produk**: Website promosi visual (Bahasa Indonesia) untuk game indie distopia pemeriksaan dokumen **SEYBAY (`Seybay: the last outpost`)**, dibangun dengan **Unity Engine** dan saat ini **khusus Windows**.
- **Tujuan utama**: Mengenalkan dunia, mekanik, arketipe warga, dan roadmap SEYBAY lalu mengarahkan pengunjung ke halaman prototipe resmi di **itch.io** (`https://aabdii.itch.io/seybab`).
- **Kontak**: `seybaydev@gmail.com` · Tim: `Aabdii, Ramyuan, khaeez, Two_biib, dedybaik`.
- **Bahasa komunikasi ke pengguna**: Selalu gunakan Bahasa Indonesia yang singkat dan jelas.

## Batasan Wajib (Jangan Dilanggar)
1. **Tidak ada game yang bisa dimainkan di dalam website.** Website ini murni pengenalan visual interaktif berbasis guliran (*scroll*). Jangan menambahkan ulang demo checkpoint/game atau audio synthesizer.
2. **Tidak ada tabel matriks perbandingan kompetitor.** Pengguna meminta matriks tersebut dihapus.
3. **Aturan pasangan gambar dan keterangan:**
   - **Buku panduan** (`cover_book.webp`, `hal1_book.webp`) **TIDAK PERNAH distempel**.
   - **Hanya tiket evakuasi Azura Corp** (`SeybayTicketVisual`) yang menerima stempel `Approved` / `Rejected`.
   - Tiga mekanik utama (`#fitur`) harus memakai komponen visual yang sesuai (`TriLayerAuditVisual`, `BriberyBarterVisual`, `BioCheckVisual`), bukan properti acak seperti tas/TV.
4. **Sudut jam digital `14:34` di hero**: Wajib mengikuti kemiringan bingkai kaca isometrik `jam_digital.webp` (`left: '42%'`, `top: '54%'`, `transform: 'translate(-50%, -50%) skewY(9.2deg) scaleX(0.9)'`), tanpa efek neon/glow.
5. **Logo di navbar**: `SeybayEagleMark` tampil tepat di samping teks `SEYBAY` di `<header>`.
6. **Ekspansi layar penuh hero**: Saat digulir, bingkai loket `meja_loket.webp` melebar mulus hingga memenuhi `100vw × 100vh` (tanpa margin samping dan sudut melengkung), sementara label `Pos perbatasan 04` / `Suhu luar 43°C` turun agar tidak tertutup navbar.
7. **Jangan gunakan latar belakang hitam pekat** (`#171D20` / `#20282C` sudah dihapus). Gunakan sistem warna terpadu kertas arsip + kraft + Azura slate `#324652` (lihat `DESIGN.md`).
8. **Tautan eksternal**: Gunakan `<a target="_blank" rel="noopener noreferrer">` (hindari `window.open` / `window.alert`).

## Struktur File Penting
- `/index.html` — Entry HTML (`lang="id"`), Google Fonts (`Courier Prime`, `Public Sans`, `IBM Plex Mono`).
- `/src/index.css` — Token warna Tailwind v4, surface helpers (`.paper-surface`, `.paper-band`, `.kraft-surface`, `.slate-surface`, `.heat-haze`), shadow netral, dan keyframe `stamp-impact`.
- `/src/data/seybayData.ts` — Metadata game, tautan itch.io, 3 USP, 7 arketipe warga, dan 4 fase roadmap (Q1–Q4).
- `/src/components/SeybayArtwork.tsx` — `SeybayEagleMark`, `DistantSkylineLayer`, `SeybayTicketVisual`, `TriLayerAuditVisual`, `BriberyBarterVisual`, dan `BioCheckVisual` (mendukung `scrollProgress` opsional; jaga pemanggilan hook tetap tidak bersyarat).
- `/src/components/ScrollShowcase.tsx` — `ScrollHeatBar`, `ParallaxHeroSection` (zoom loket + ekspansi full-bleed + jam `14:34`), `FlyThroughStage` (lorong perspektif 3D CSS `perspective: 1050px` dengan 6 arsip), `HomeAtmosphereStrip` (adegan ruang keluarga, kamar, dapur), dan `AnimatedRoadmapSection` (garis linimasa mengikuti guliran).
- `/src/components/StoryChapterMarker.tsx` — penanda bernomor yang menjaga urutan cerita dari loket hingga keputusan terakhir.
- `/src/components/StoryBookCompanion.tsx` — buku SEYBAY overlay ber-z-index tinggi yang terbuka saat guliran, berganti ringkasan bab, dan mencari area layar yang paling lega.
- `/src/App.tsx` — Shell utama, integrasi `Lenis` smooth scroll (menghormati `prefers-reduced-motion`), navbar 3-zona, layout asimetris `#fitur`, tab arketipe `#arketipe`, CTA `#unduh` dengan pratinjau klik stempel, dan footer ringkas.
- `/public/assets/seybay/web/` — Aset game asli dari Google Drive yang sudah dipangkas & dioptimasi ke WebP: `bag.webp`, `coffee_mug.webp`, `cover_book.webp`, `hal1_book.webp`, `jam_digital.webp`, `jendela.webp`, `kalender.webp`, `lemari.webp`, `luar_loket.webp`, `meja_loket.webp`, `papan_buletin.webp`, `papan.webp`, `phone.webp`, `single_paper.webp`, `stempel_green.webp`, `stempel_red.webp`, `tivi.webp`.
- `/public/` (SEO untuk `https://seybay.web.id/`) — `robots.txt`, `sitemap.xml`, `og-seybay.jpg` (1200×630), `favicon.svg`, `site.webmanifest`, dan file verifikasi Google Search Console `googleb935e5466d862ff9.html` (jangan dihapus).

## Tech Stack & Verifikasi
- React 19, TypeScript, Vite, Tailwind CSS v4, `framer-motion`, `lenis`, `lucide-react`.
- Sebelum menyelesaikan perubahan kode, jalankan build check (`npm run build`) dan type-check (`tsc --noEmit`).
- Pastikan tidak ada kelas CSS lama yang tertinggal (`paper-grain`, `dossier-surface`, `dark-blueprint`, `booth-surface`, `booth-dark`, `booth-panel`, `booth-edge`).
