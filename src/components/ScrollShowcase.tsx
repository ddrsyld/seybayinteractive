import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GAME_META, ITCH_IO_URL, ROADMAP_PHASES } from '../data/seybayData';
import { StoryChapterMarker } from './StoryChapterMarker';
import {
  DistantSkylineLayer,
  SeybayEagleMark,
  SeybayTicketVisual,
} from './SeybayArtwork';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Thin top scroll-progress line echoing the rising heat scale.
 */
export function ScrollHeatBar() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX: smoothScale, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-reject pointer-events-none"
      aria-hidden="true"
    />
  );
}

/**
 * Full-viewport Hero with sticky camera zoom pushing forward through Aldo's
 * transparent barred checkpoint window (`meja_loket.webp`).
 * On scroll, the framed window smoothly expands edge-to-edge to fill the viewport.
 */
export function ParallaxHeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [frameBounds, setFrameBounds] = useState(() => ({
    top: typeof window !== 'undefined' && window.innerWidth < 640 ? 310 : 280,
    side: typeof window !== 'undefined' && window.innerWidth < 640 ? 12 : 24,
  }));

  useEffect(() => {
    const measure = () => {
      if (!titleRef.current) return;
      const parent = titleRef.current.parentElement;
      const titleRect = titleRef.current.getBoundingClientRect();
      const parentTop = parent ? parent.getBoundingClientRect().top : 0;
      const gap = window.innerWidth < 640 ? 18 : 24;
      const top = Math.max(160, Math.round(titleRect.bottom - parentTop + gap));
      const minGutter = window.innerWidth >= 640 ? 24 : 12;
      const side = Math.max(minGutter, Math.round((window.innerWidth - 1320) / 2));
      setFrameBounds((prev) =>
        prev.top === top && prev.side === side ? prev : { top, side }
      );
    };

    measure();
    window.addEventListener('resize', measure);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && titleRef.current) {
      observer = new ResizeObserver(measure);
      observer.observe(titleRef.current);
    }

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Expand framed booth smoothly to 100vw x 100vh
  const frameTop = useTransform(smoothProgress, [0, 0.42], [frameBounds.top, 0]);
  const frameSide = useTransform(smoothProgress, [0, 0.42], [frameBounds.side, 0]);
  const frameRadius = useTransform(smoothProgress, [0, 0.38], [4, 0]);
  const frameBorderColor = useTransform(
    smoothProgress,
    [0, 0.38],
    ['rgba(33, 40, 43, 0.25)', 'rgba(33, 40, 43, 0)']
  );
  const hudTop = useTransform(smoothProgress, [0, 0.42], [14, 78]);

  const boothScale = useTransform(smoothProgress, [0, 1], [1, 1.24]);
  const boothOpacity = useTransform(smoothProgress, [0.78, 1], [1, 0.28]);
  const skyScale = useTransform(smoothProgress, [0, 1], [1, 1.1]);
  const skylineY = useTransform(smoothProgress, [0, 1], ['0%', '16%']);

  const bookX = useTransform(smoothProgress, [0, 1], [0, -140]);
  const bookY = useTransform(smoothProgress, [0, 1], [0, 56]);
  const bookScale = useTransform(smoothProgress, [0, 1], [1, 1.18]);
  const clockX = useTransform(smoothProgress, [0, 1], [0, -100]);
  const clockY = useTransform(smoothProgress, [0, 1], [0, 38]);
  const ticketY = useTransform(smoothProgress, [0, 1], [0, -24]);
  const ticketScale = useTransform(smoothProgress, [0, 1], [1, 1.1]);
  const greenStampX = useTransform(smoothProgress, [0, 1], [0, 100]);
  const greenStampY = useTransform(smoothProgress, [0, 1], [0, -44]);
  const redStampX = useTransform(smoothProgress, [0, 1], [0, 160]);
  const redStampY = useTransform(smoothProgress, [0, 1], [0, 52]);
  const mugY = useTransform(smoothProgress, [0, 1], [0, 72]);

  const titleOpacity = useTransform(smoothProgress, [0, 0.24], [1, 0]);
  const titleY = useTransform(smoothProgress, [0, 0.26], [0, -28]);

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative h-[155vh] sm:h-[170vh] border-b border-paper-line paper-surface"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        <motion.div
          ref={titleRef}
          style={{ opacity: titleOpacity, y: titleY }}
          className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-6 pt-20 sm:pt-28"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 sm:gap-4">
                <SeybayEagleMark className="h-10 w-10 sm:h-16 sm:w-16 shrink-0" />
                <h1
                  className="font-display font-semibold tracking-[0.04em] text-ink leading-none"
                  style={{ fontSize: 'clamp(2.25rem, 6vw, 4.75rem)' }}
                >
                  SEYBAY
                </h1>
                <div className="flex flex-col gap-1 shrink-0" aria-hidden="true">
                  <span className="h-2 w-8 sm:w-10 bg-azura" />
                  <span className="h-2 w-5 sm:w-7 bg-ink" />
                </div>
              </div>

              <p className="mt-2.5 sm:mt-3 font-display text-sm sm:text-xl font-normal text-ink-secondary leading-snug max-w-xl">
                {GAME_META.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 shrink-0">
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[4px] bg-reject px-4 py-2.5 sm:px-6 sm:py-3 font-display text-xs sm:text-sm font-medium text-paper-card hover:bg-reject-hover transition-colors whitespace-nowrap"
              >
                Unduh di itch.io
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#terbang"
                className="border-b border-ink/35 pb-0.5 font-display text-xs sm:text-sm font-medium text-ink hover:border-azura hover:text-azura transition-colors whitespace-nowrap"
              >
                Gulir menembus loket
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{
            top: frameTop,
            left: frameSide,
            right: frameSide,
            bottom: 0,
            borderTopLeftRadius: frameRadius,
            borderTopRightRadius: frameRadius,
            borderColor: frameBorderColor,
          }}
          className="absolute z-20 overflow-hidden border-x border-t bg-slate-deep shadow-lg will-change-[top,left,right,border-radius]"
        >
          <motion.div
            style={{ scale: skyScale }}
            className="absolute inset-0 z-0 heat-haze"
            aria-hidden="true"
          />
          <motion.div
            style={{ y: skylineY }}
            className="absolute inset-x-0 bottom-[22%] top-[4%] z-10 pointer-events-none"
            aria-hidden="true"
          >
            <DistantSkylineLayer className="h-full w-full" />
          </motion.div>

          <motion.div
            style={{ top: hudTop }}
            className="pointer-events-none absolute left-3.5 right-3.5 sm:left-5 sm:right-5 z-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-paper/80 tabular-nums"
          >
            <span>Bab 01 · Pos perbatasan 04</span>
            <span>Suhu luar 43°C</span>
          </motion.div>

          <motion.img
            src="/assets/seybay/web/meja_loket.webp"
            alt="Tampilan dalam loket perbatasan SEYBAY berjeruji besi dengan bayangan matahari pada meja baja"
            referrerPolicy="no-referrer"
            style={{ scale: boothScale, opacity: boothOpacity }}
            className="absolute inset-0 z-20 h-full w-full object-cover object-bottom pointer-events-none select-none will-change-transform"
          />

          {/* Rulebook (left, unstamped) */}
          <motion.img
            src="/assets/seybay/web/cover_book.webp"
            alt="Buku panduan aturan resmi Azura Corp bersampul kulit"
            referrerPolicy="no-referrer"
            style={{ x: bookX, y: bookY, scale: bookScale }}
            className="block absolute left-[2.5%] sm:left-[4%] bottom-[2%] sm:bottom-[-4%] z-30 w-[19%] sm:w-[14%] max-w-[190px] -rotate-6 prop-shadow-heavy select-none pointer-events-none will-change-transform"
          />

          {/* Desk clock with 14:34 sheared to match the exact +9.2deg isometric bezel (flat LCD, no glow) */}
          <motion.div
            style={{ x: clockX, y: clockY }}
            className="hidden md:block absolute left-[18%] bottom-[7%] z-30 w-[12%] max-w-[162px] prop-shadow select-none pointer-events-none will-change-transform"
          >
            <div className="relative w-full">
              <img
                src="/assets/seybay/web/jam_digital.webp"
                alt="Jam digital meja pos perbatasan SEYBAY menunjukkan pukul 14:34"
                referrerPolicy="no-referrer"
                className="block w-full h-auto"
              />
              <span
                style={{
                  left: '42%',
                  top: '54%',
                  transform: 'translate(-50%, -50%) skewY(9.2deg) scaleX(0.9)',
                }}
                className="absolute font-mono text-sm lg:text-lg font-semibold tracking-[0.12em] text-[#E8B872] tabular-nums whitespace-nowrap"
              >
                14:34
              </span>
            </div>
          </motion.div>

          {/* Evacuation ticket center (responsively scaled so full ticket stays legible on phones) */}
          <motion.div
            style={{ y: ticketY, scale: ticketScale }}
            className="absolute left-1/2 -translate-x-1/2 bottom-[3%] sm:bottom-[4%] z-30 pointer-events-none will-change-transform"
          >
            <div className="w-[340px] origin-bottom scale-[0.46] sm:scale-[0.76] md:scale-[0.9] lg:scale-100 -rotate-2">
              <SeybayTicketVisual stampState="empty" className="text-[85%]" />
            </div>
          </motion.div>

          <motion.img
            src="/assets/seybay/web/coffee_mug.webp"
            alt="Cangkir kopi penjaga loket"
            referrerPolicy="no-referrer"
            style={{ y: mugY }}
            className="hidden lg:block absolute right-[29%] bottom-[2%] z-30 w-[5.5%] max-w-[72px] prop-shadow select-none pointer-events-none will-change-transform"
          />

          <motion.img
            src="/assets/seybay/web/stempel_green.webp"
            alt="Stempel hijau Approve"
            referrerPolicy="no-referrer"
            style={{ x: greenStampX, y: greenStampY }}
            className="absolute right-[13%] sm:right-[15%] bottom-[11%] sm:bottom-[9%] z-30 w-[15%] sm:w-[11%] max-w-[144px] -rotate-6 prop-shadow-heavy select-none pointer-events-none will-change-transform"
          />
          <motion.img
            src="/assets/seybay/web/stempel_red.webp"
            alt="Stempel merah Reject"
            referrerPolicy="no-referrer"
            style={{ x: redStampX, y: redStampY }}
            className="absolute right-[2%] sm:right-[4%] bottom-[3%] z-30 w-[16%] sm:w-[12%] max-w-[152px] rotate-6 prop-shadow-heavy select-none pointer-events-none will-change-transform"
          />
        </motion.div>
      </div>
    </section>
  );
}

interface TunnelNodeConfig {
  id: string;
  indexLabel: string;
  kicker: string;
  title: string;
  caption: string;
  depthZ: number;
  posX: number;
  posY: number;
  renderVisual: () => ReactNode;
}

const Z_SPACING = 1400;

const TUNNEL_NODES: TunnelNodeConfig[] = [
  {
    id: 'queue',
    indexLabel: '01',
    kicker: 'Luar pos perbatasan 04',
    title: 'Suhu 43°C dan antrean terakhir',
    caption:
      'Badai matahari melumpuhkan ekosistem bumi. Jutaan warga memadati pintu evakuasi Azura Corp demi satu kesempatan menuju Seybay.',
    depthZ: 0,
    posX: -140,
    posY: -10,
    renderVisual: () => (
      <div className="bg-[#D4C7AE] p-3">
        <img
          src="/assets/seybay/web/luar_loket.webp"
          alt="Ilustrasi ruang tunggu dan antrean luar loket pos perbatasan SEYBAY"
          referrerPolicy="no-referrer"
          className="w-full h-auto rounded-[2px]"
        />
      </div>
    ),
  },
  {
    id: 'guidebook',
    indexLabel: '02',
    kicker: 'Panduan resmi Azura Corp',
    title: 'Buku aturan yang terus berubah',
    caption:
      'Aturan evakuasi bertambah berlapis setiap hari. Buku panduan bersampul kulit ini menjadi pegangan sebelum memeriksa satu pun warga.',
    depthZ: -Z_SPACING,
    posX: 160,
    posY: 16,
    renderVisual: () => (
      <div className="flex items-center justify-center bg-[#3C515F] p-6">
        <img
          src="/assets/seybay/web/hal1_book.webp"
          alt="Halaman pertama buku panduan aturan SEYBAY bersampul kulit dengan emblem elang"
          referrerPolicy="no-referrer"
          className="w-[88%] max-w-[380px] h-auto prop-shadow-heavy"
        />
      </div>
    ),
  },
  {
    id: 'ticket-stamp',
    indexLabel: '03',
    kicker: 'Satu keputusan, dua stempel',
    title: 'Tiket evakuasi yang menentukan hidup',
    caption:
      'Yang dicap adalah tiket warga, bukan buku panduan. Stempel hijau meloloskan mereka ke Seybay, stempel merah menutup gerbang.',
    depthZ: -Z_SPACING * 2,
    posX: -150,
    posY: 8,
    renderVisual: () => (
      <div className="relative flex flex-col items-center justify-center bg-[#DCD0B6] p-6 sm:p-9 min-h-[240px] overflow-hidden">
        <SeybayTicketVisual stampState="approved" className="relative z-10 -rotate-2" />
        <img
          src="/assets/seybay/web/stempel_green.webp"
          alt="Stempel hijau Approve"
          referrerPolicy="no-referrer"
          className="hidden sm:block absolute left-3 bottom-3 z-20 w-20 prop-shadow-heavy -rotate-12"
        />
        <img
          src="/assets/seybay/web/stempel_red.webp"
          alt="Stempel merah Reject"
          referrerPolicy="no-referrer"
          className="hidden sm:block absolute right-3 top-3 z-20 w-20 prop-shadow-heavy rotate-12"
        />
      </div>
    ),
  },
  {
    id: 'luggage',
    indexLabel: '04',
    kicker: 'Pemeriksaan fisik',
    title: 'Membongkar isi koper pengungsi',
    caption:
      'Di balik formulir tertulis, setiap tas bisa menyimpan barang selundupan, catatan terlarang, atau obat yang dibutuhkan keluarga Aldo.',
    depthZ: -Z_SPACING * 3,
    posX: 155,
    posY: -18,
    renderVisual: () => (
      <div className="flex items-center justify-center bg-paper-warm p-7 min-h-[220px]">
        <img
          src="/assets/seybay/web/bag.webp"
          alt="Tas kulit milik pengungsi yang diperiksa di pos perbatasan"
          referrerPolicy="no-referrer"
          className="w-48 sm:w-56 h-auto prop-shadow-heavy -rotate-3"
        />
      </div>
    ),
  },
  {
    id: 'broadcast',
    indexLabel: '05',
    kicker: 'Siaran dan kabar rumah',
    title: 'Tekanan dunia di layar dan ponsel',
    caption:
      'Televisi tabung menyiarkan peringatan badai dan aturan baru, sementara ponsel Aldo menyimpan pesan Kharisa dan Virly.',
    depthZ: -Z_SPACING * 4,
    posX: -145,
    posY: -12,
    renderVisual: () => (
      <div className="flex flex-wrap items-center justify-center gap-5 bg-[#3C515F] p-6 min-h-[220px]">
        <img
          src="/assets/seybay/web/tivi.webp"
          alt="Televisi tabung tua penayang berita darurat Azura Corp"
          referrerPolicy="no-referrer"
          className="w-40 sm:w-48 h-auto prop-shadow"
        />
        <img
          src="/assets/seybay/web/phone.webp"
          alt="Ponsel tua penghubung Aldo dengan Kharisa dan Virly"
          referrerPolicy="no-referrer"
          className="w-28 sm:w-32 h-auto prop-shadow rotate-6"
        />
      </div>
    ),
  },
  {
    id: 'quota',
    indexLabel: '06',
    kicker: 'Taruhan keluarga Aldo',
    title: 'Harga empat tiket yang terus naik',
    caption:
      'Papan laporan dan kalender meja terus mengingatkan tenggat: kumpulkan empat tiket resmi sebelum suhu 43°C menutup pintu terakhir.',
    depthZ: -Z_SPACING * 5,
    posX: 0,
    posY: 0,
    renderVisual: () => (
      <div className="relative flex items-center justify-center bg-[#C9BBA0] p-6 min-h-[235px]">
        <img
          src="/assets/seybay/web/papan_buletin.webp"
          alt="Papan buletin berisi grafik kenaikan harga tiket evakuasi"
          referrerPolicy="no-referrer"
          className="w-[82%] max-w-[380px] h-auto rounded-[2px] shadow-md"
        />
        <img
          src="/assets/seybay/web/kalender.webp"
          alt="Kalender meja penanda tenggat evakuasi"
          referrerPolicy="no-referrer"
          className="hidden sm:block absolute right-4 bottom-4 w-24 rotate-6 prop-shadow-heavy"
        />
      </div>
    ),
  },
];

const MAX_CAMERA_Z = Z_SPACING * (TUNNEL_NODES.length - 1);

function TunnelCard({
  node,
  cameraZ,
}: {
  node: TunnelNodeConfig;
  cameraZ: MotionValue<number>;
}) {
  const relZ = useTransform(cameraZ, (cz) => node.depthZ + cz);

  const opacity = useTransform(relZ, (z) => {
    if (z > 480) return 0;
    if (z > 140) return 1 - (z - 140) / 340;
    if (z >= -750) return 1;
    if (z >= -3200) return Math.max(0.16, 1 - (-750 - z) / 2450);
    return 0;
  });

  const x = useTransform(relZ, (z) => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return 0;
    const distanceFactor = Math.max(-1, Math.min(1.8, -z / 1200));
    return (
      node.posX * (0.28 + Math.abs(distanceFactor) * 0.72) +
      (z > 0 ? Math.sign(node.posX || 1) * z * 0.45 : 0)
    );
  });

  const y = useTransform(relZ, () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return 0;
    return node.posY;
  });

  const transform = useTransform([x, y, relZ], ([lx, ly, lz]) => {
    return `translate3d(${lx}px, ${ly}px, ${lz}px)`;
  });

  const pointerEvents = useTransform(relZ, (z) =>
    z >= -600 && z <= 220 ? 'auto' : 'none'
  );

  return (
    <motion.div
      style={{
        transform,
        opacity,
        pointerEvents,
        transformStyle: 'preserve-3d',
      }}
      className="absolute inset-0 flex items-center justify-center px-4 sm:px-8 will-change-transform"
    >
      <div className="w-full max-w-[740px] rounded-[4px] border border-ink/15 bg-paper-card shadow-[0_20px_48px_rgba(24,34,40,0.3)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-7 flex flex-col justify-center">
          {node.renderVisual()}
        </div>
        <div className="md:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-paper-card text-ink">
          <div>
            <p className="font-mono text-[11px] font-medium text-reject tabular-nums">
              {node.indexLabel}. {node.kicker}
            </p>
            <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-ink leading-snug">
              {node.title}
            </h3>
            <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
              {node.caption}
            </p>
          </div>
          <p className="border-t border-paper-line pt-3 font-mono text-[11px] text-ink-muted tabular-nums">
            {node.indexLabel} / 06
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function CorridorArch({ baseZ, cameraZ }: { baseZ: number; cameraZ: MotionValue<number> }) {
  const relZ = useTransform(cameraZ, (cz) => {
    const span = 4800;
    const raw = (baseZ + cz) % span;
    return raw > 400 ? raw - span : raw;
  });
  const opacity = useTransform(relZ, [-4400, -1800, 100, 400], [0.04, 0.16, 0.22, 0]);
  const transform = useTransform(relZ, (z) => `translate3d(0, 0, ${z}px)`);

  return (
    <motion.div
      style={{ transform, opacity }}
      className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
      aria-hidden="true"
    >
      <div className="h-[72vh] w-[84vw] max-w-[1160px] border border-paper/15" />
    </motion.div>
  );
}

/**
 * Genuine CSS 3D perspective Z-axis corridor (`perspective: 1050px`).
 * Visitors walk forward past 6 staggered archive frames.
 */
export function FlyThroughStage() {
  const stageRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const cameraZ = useTransform(smoothProgress, [0, 1], [0, MAX_CAMERA_Z]);
  const progressBarScale = useTransform(smoothProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(6, Math.max(1, Math.round(v * 5) + 1));
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  if (shouldReduceMotion) {
    return (
      <section
        id="terbang"
        className="slate-surface border-y border-slate-edge px-5 py-16 text-paper sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-[1160px]">
          <StoryChapterMarker number="02" title="Berkas masuk" tone="slate" />
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-slate-edge pb-4">
            <div>
              <p className="font-mono text-xs text-paper/70">Catatan pos perbatasan</p>
              <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Enam berkas menumpuk sebelum gerbang ditutup
              </h2>
            </div>
            <span className="hidden font-mono text-xs text-paper/65 sm:block">01 — 06</span>
          </div>
          <div className="grid gap-5">
            {TUNNEL_NODES.map((node) => (
              <article
                key={node.id}
                className="overflow-hidden rounded-[4px] border border-ink/15 bg-paper-card text-ink shadow-md md:grid md:grid-cols-12"
              >
                <div className="flex flex-col justify-center md:col-span-7">
                  {node.renderVisual()}
                </div>
                <div className="flex flex-col justify-between gap-4 p-5 sm:p-6 md:col-span-5">
                  <div>
                    <p className="font-mono text-[11px] font-medium text-reject">
                      {node.indexLabel}. {node.kicker}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug sm:text-xl">
                      {node.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {node.caption}
                    </p>
                  </div>
                  <p className="border-t border-paper-line pt-3 font-mono text-[11px] text-ink-muted">
                    Arsip {node.indexLabel} / 06
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="terbang"
      ref={stageRef}
      className="relative h-[460vh] slate-surface text-paper"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-paper/10"
          aria-hidden="true"
        />

        <div className="relative z-30 mx-auto w-full max-w-[1160px] px-6 pt-20 flex items-center justify-between gap-4 font-mono text-xs text-paper/75">
          <div>
            <p className="text-[10px] text-paper/55">Bab 02 · Berkas masuk</p>
            <span>Enam arsip dalam satu shift</span>
          </div>
          <span className="tabular-nums">0{activeIndex} / 06</span>
        </div>

        <div
          className="relative flex-1 w-full overflow-hidden"
          style={{ perspective: '1050px', perspectiveOrigin: '50% 50%' }}
        >
          <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            {[-400, -1600, -2800, -4000].map((bz) => (
              <CorridorArch key={bz} baseZ={bz} cameraZ={cameraZ} />
            ))}
            {TUNNEL_NODES.map((node) => (
              <TunnelCard key={node.id} node={node} cameraZ={cameraZ} />
            ))}
          </div>
        </div>

        <div className="relative z-30 mx-auto w-full max-w-[1160px] px-6 pb-7 flex items-center justify-between gap-6">
          <span className="font-mono text-[11px] text-paper/65 whitespace-nowrap">
            Gulir untuk menyusuri arsip
          </span>
          <div className="h-[2px] flex-1 max-w-xs bg-paper/15 overflow-hidden">
            <motion.div
              style={{ scaleX: progressBarScale, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-reject"
            />
          </div>
          <span className="hidden sm:inline font-mono text-[11px] text-paper/65 tabular-nums whitespace-nowrap">
            0{activeIndex} / 06
          </span>
        </div>
      </div>
    </section>
  );
}

/**
 * Opposing vertical parallax strip showing Aldo's home atmosphere
 * (`jendela.webp` & `lemari.webp`).
 */
export function HomeAtmosphereStrip() {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [40, -40]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-2.5, 1.2]);
  const rightY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-32, 44]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [2, -1.2]);
  const roomY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-14, 14]);

  return (
    <section
      id="rumah"
      ref={ref}
      className="relative border-y border-paper-line paper-band py-24 px-6 overflow-hidden"
    >
      <div className="mx-auto max-w-[1160px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-5">
          <StoryChapterMarker number="05" title="Yang menunggu sepulang shift" />
          <h2 className="font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl">
            Rumah yang dipaku rapat demi menahan panas
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed">
            Setiap shift berakhir, Aldo kembali ke rumah sempit tempat Kharisa dan Virly menunggu.
            Jendela kayu dipaku papan pelindung dari badai matahari, sementara lemari tua menyimpan
            sisa tabungan yang tak pernah mengejar lonjakan harga empat tiket resmi.
          </p>
          <div className="grid grid-cols-2 gap-6 border-t border-paper-line pt-5 font-mono text-xs tabular-nums">
            <div>
              <span className="block text-2xl font-semibold text-reject">43°C</span>
              <span className="text-ink-muted">Suhu di luar rumah</span>
            </div>
            <div>
              <span className="block text-2xl font-semibold text-azura">4 tiket</span>
              <span className="text-ink-muted">Target evakuasi keluarga</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <motion.figure
            style={{ y: leftY, rotate: leftRotate }}
            className="group/room relative overflow-hidden rounded-[4px] border border-paper-line bg-paper-card p-2 shadow-md will-change-transform sm:p-3"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] bg-[#554A3E]">
              <motion.img
                src="/assets/seybay/web/aldo-ruang-keluarga.webp"
                alt="Ilustrasi ruang keluarga Aldo: sofa lusuh, televisi tabung, meja kecil, dan kamar di belakang"
                loading="lazy"
                decoding="async"
                style={{ y: roomY, scale: 1.08 }}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/room:scale-[1.09]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent px-4 pb-3 pt-12 text-paper-card sm:px-5 sm:pb-4">
                <div>
                  <p className="font-mono text-[10px] text-paper/75">
                    Catatan rumah {"\u00b7"} 14/08/2045
                  </p>
                  <p className="mt-1 font-display text-base font-semibold sm:text-lg">Ruang keluarga Aldo</p>
                </div>
                <span className="hidden border border-paper/45 px-2 py-1 font-mono text-[10px] text-paper sm:block">
                  43{"\u00b0"}C di luar
                </span>
              </div>
              <span className="pointer-events-none absolute left-3 top-3 border border-paper/30 bg-ink/50 px-2 py-1 font-mono text-[9px] text-paper/90 backdrop-blur-sm sm:left-4 sm:top-4">
                Laporan visual 01 / 03
              </span>
            </div>
          </motion.figure>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-4">
            <motion.figure
              style={{ y: leftY, rotate: leftRotate }}
              className="group/room-card overflow-hidden rounded-[4px] border border-paper-line bg-paper-card p-2 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md sm:p-2.5"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[2px] bg-paper-kraft">
                <img
                  src="/assets/seybay/web/aldo-kamar.webp"
                  alt="Kamar kecil keluarga Aldo dengan tempat tidur dan jendela yang ditutup papan"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover/room-card:scale-105"
                />
              </div>
              <figcaption className="px-1 pb-1 pt-2">
                <p className="font-display text-xs font-semibold text-ink sm:text-sm">Kamar keluarga</p>
                <p className="mt-0.5 font-mono text-[9px] text-ink-muted sm:text-[10px]">Istirahat di sela shift</p>
              </figcaption>
            </motion.figure>
            <motion.figure
              style={{ y: rightY, rotate: rightRotate }}
              className="group/room-card mt-3 overflow-hidden rounded-[4px] border border-paper-line bg-paper-card p-2 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md sm:mt-5 sm:p-2.5"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[2px] bg-paper-kraft">
                <img
                  src="/assets/seybay/web/aldo-dapur.webp"
                  alt="Dapur rumah Aldo yang sederhana dengan meja makan dan lemari kayu"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover/room-card:scale-105"
                />
              </div>
              <figcaption className="px-1 pb-1 pt-2">
                <p className="font-display text-xs font-semibold text-ink sm:text-sm">Dapur kecil</p>
                <p className="mt-0.5 font-mono text-[9px] text-ink-muted sm:text-[10px]">Bekal untuk empat tiket</p>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Scroll-drawn ink timeline connecting Q1 → Q4 production phases.
 */
export function AnimatedRoadmapSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
  });

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="relative overflow-hidden paper-surface py-24 px-6"
    >
      <div className="mx-auto max-w-[1160px]">
        <StoryChapterMarker number="06" title="Harga setiap keputusan" />
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs font-medium text-azura">Rencana produksi</p>
          <h2 className="mt-2 font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl">
            Roadmap pengembangan satu tahun
          </h2>
        </div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-6 left-0 right-0 h-[2px] bg-paper-line"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleX: lineScale, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-reject"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-0 lg:pt-12">
            {ROADMAP_PHASES.map((item, idx) => {
              const isCurrent = idx === 0;
              return (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: EASE_OUT,
                  }}
                  className={`relative rounded-[4px] border p-6 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-1 ${
                    isCurrent
                      ? 'border-reject/60 bg-paper-card'
                      : 'border-paper-line bg-paper-card'
                  }`}
                >
                  <span
                    className={`hidden lg:block absolute -top-[31px] left-6 h-3 w-3 rotate-45 border-2 ${
                      isCurrent
                        ? 'border-reject bg-reject'
                        : 'border-ink/50 bg-paper'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-ink-muted tabular-nums">{item.quarter}</span>
                    <span className={isCurrent ? 'text-reject font-medium' : 'text-azura'}>
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">{item.phase}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">{item.summary}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
