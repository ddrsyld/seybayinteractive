import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion';
import Lenis from 'lenis';
import { ArrowUpRight, Mail } from 'lucide-react';
import {
  ARCHETYPES,
  GAME_META,
  ITCH_IO_URL,
  UNIQUE_SELLING_POINTS,
  type ArchetypeId,
} from './data/seybayData';
import {
  BioCheckVisual,
  BriberyBarterVisual,
  SeybayEagleMark,
  SeybayTicketVisual,
  TriLayerAuditVisual,
} from './components/SeybayArtwork';
import {
  AnimatedRoadmapSection,
  FlyThroughStage,
  HomeAtmosphereStrip,
  ParallaxHeroSection,
  ScrollHeatBar,
} from './components/ScrollShowcase';
import { StoryChapterMarker } from './components/StoryChapterMarker';
import { StoryBookCompanion } from './components/StoryBookCompanion';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function App() {
  const [selectedArchetypeId, setSelectedArchetypeId] = useState<ArchetypeId>('elite');
  const [previewStamp, setPreviewStamp] = useState<'empty' | 'approved' | 'rejected'>('empty');
  const bioCardRef = useRef<HTMLElement>(null);

  const { scrollYProgress: bioScrollProgress } = useScroll({
    target: bioCardRef,
    offset: ['start 85%', 'end 20%'],
  });

  const activeArchetype =
    ARCHETYPES.find((item) => item.id === selectedArchetypeId) ?? ARCHETYPES[0];

  const [auditUsp, briberyUsp, bioUsp] = UNIQUE_SELLING_POINTS;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen paper-surface text-ink">
        <ScrollHeatBar />
        <StoryBookCompanion />

        {/* Top navigation bar (strict 3-zone contract) */}
        <header className="fixed top-0 left-0 right-0 z-40 border-b border-paper-line bg-paper/92 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-6">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-[0.1em] text-ink whitespace-nowrap shrink-0"
            >
              <SeybayEagleMark className="h-7 w-7 shrink-0" />
              <span>SEYBAY</span>
            </a>

            <nav
              aria-label="Navigasi utama"
              className="hidden md:flex items-center gap-6 text-sm text-ink-secondary"
            >
              <a href="#terbang" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
                Arsip
              </a>
              <a href="#fitur" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
                Fitur
              </a>
              <a href="#arketipe" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
                Arketipe
              </a>
              <a href="#roadmap" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
                Roadmap
              </a>
              <a href="#unduh" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
                itch.io
              </a>
            </nav>

            <div className="flex items-center shrink-0">
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[4px] bg-ink px-4 py-2 font-display text-xs font-medium text-paper-card hover:bg-azura transition-colors whitespace-nowrap shrink-0"
              >
                <span>Coba di itch.io</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </header>

        <main>
          {/* 1. Sticky zoom hero through barred booth */}
          <ParallaxHeroSection />

          {/* 2. True 3D Z-axis archive corridor */}
          <FlyThroughStage />

          {/* 3. Fitur utama (asymmetric editorial layout) */}
          <section id="fitur" className="relative border-t border-paper-line paper-surface py-24 px-6">
            <div className="mx-auto max-w-[1160px]">
              <StoryChapterMarker number="03" title="Pemeriksaan satu demi satu" />
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
              >
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-medium text-reject">Mekanik utama</p>
                  <h2 className="mt-2 font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
                    Lebih dalam dari sekadar menyamakan tanggal
                  </h2>
                </div>
                <p className="text-sm text-ink-secondary max-w-sm leading-relaxed">
                  Tiga lapisan mekanik yang membuat setiap stempel pada tiket membawa akibat
                  birokrasi dan moral sekaligus.
                </p>
              </motion.div>

              <div className="space-y-6">
                {/* Lead wide asymmetric feature row */}
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className="rounded-[4px] border border-paper-line bg-paper-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-6 bg-paper-warm/70 min-h-[260px] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-paper-line">
                    <TriLayerAuditVisual />
                  </div>
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <span className="font-mono text-xs font-medium text-azura tabular-nums">
                        {auditUsp.number}.
                      </span>
                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ink leading-snug">
                        {auditUsp.title}
                      </h3>
                      <p className="mt-3 text-base text-ink-secondary leading-relaxed max-w-lg">
                        {auditUsp.summary}
                      </p>
                    </div>
                    <p className="border-t border-paper-line pt-4 text-sm text-ink-muted leading-relaxed">
                      {auditUsp.detail}
                    </p>
                  </div>
                </motion.article>

                {/* Two complementary cards below */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.06, ease: EASE_OUT }}
                    className="rounded-[4px] border border-paper-line bg-paper-card p-6 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full rounded-[2px] bg-paper-warm/70 mb-6 overflow-hidden border border-paper-line">
                        <BriberyBarterVisual />
                      </div>
                      <span className="font-mono text-xs font-medium text-azura tabular-nums">
                        {briberyUsp.number}.
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-ink leading-snug">
                        {briberyUsp.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                        {briberyUsp.summary}
                      </p>
                    </div>
                    <p className="border-t border-paper-line pt-4 text-xs text-ink-muted leading-relaxed">
                      {briberyUsp.detail}
                    </p>
                  </motion.article>

                  <motion.article
                    ref={bioCardRef}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT }}
                    className="rounded-[4px] border border-paper-line bg-paper-card p-6 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full rounded-[2px] bg-paper-warm/70 mb-6 overflow-hidden border border-paper-line">
                        <BioCheckVisual scrollProgress={bioScrollProgress} />
                      </div>
                      <span className="font-mono text-xs font-medium text-azura tabular-nums">
                        {bioUsp.number}.
                      </span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-ink leading-snug">
                        {bioUsp.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                        {bioUsp.summary}
                      </p>
                    </div>
                    <p className="border-t border-paper-line pt-4 text-xs text-ink-muted leading-relaxed">
                      {bioUsp.detail}
                    </p>
                  </motion.article>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Tujuh arketipe warga (warm kraft folder surface) */}
          <section id="arketipe" className="kraft-surface text-ink py-24 px-6 border-y border-paper-line">
            <div className="mx-auto max-w-[1160px]">
              <StoryChapterMarker number="04" title="Warga di depan loket" />
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-azura">
                    Arsitektur karakter
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
                    Tujuh arketipe warga di depan loket
                  </h2>
                </div>
                <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
                  Pilih tiap arketipe untuk melihat status sosial, pola tawaran non-tunai, dan
                  risiko audit Azura Corp.
                </p>
              </motion.div>

              <div className="flex flex-wrap gap-2 mb-7" role="tablist" aria-label="Pilih arketipe warga">
                {ARCHETYPES.map((arch) => {
                  const active = arch.id === selectedArchetypeId;
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedArchetypeId(arch.id)}
                      className={`relative rounded-[4px] border px-3.5 py-2 font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'border-azura text-paper-card'
                          : 'border-ink/15 bg-paper-card/85 text-ink-secondary hover:bg-paper-card hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="active-archetype-bg"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-azura rounded-[3px]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{arch.name}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArchetype.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="rounded-[4px] border border-ink/15 bg-paper-card p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-sm"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div className="font-mono text-xs font-medium text-azura">
                      {activeArchetype.socialTier} · {activeArchetype.role}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      {activeArchetype.name}
                    </h3>
                    <p className="text-base text-ink-secondary leading-relaxed">
                      {activeArchetype.description}
                    </p>
                    <blockquote className="border-t border-dashed border-ink/20 pt-4 font-display text-sm text-ink">
                      {activeArchetype.sampleLine}
                    </blockquote>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 border-t lg:border-t-0 lg:border-l border-paper-line pt-5 lg:pt-0 lg:pl-8 font-mono text-xs">
                    <div>
                      <span className="block text-ink-muted">Pola suap dan negosiasi</span>
                      <span className="mt-1 block text-sm font-sans font-medium text-ink">
                        {activeArchetype.bribeStyle}
                      </span>
                    </div>
                    <div>
                      <span className="block text-ink-muted">Risiko audit Azura Corp</span>
                      <span
                        className={`mt-1 block text-sm font-sans font-medium ${
                          activeArchetype.auditRisk.includes('Kritis') ||
                          activeArchetype.auditRisk.includes('Sangat')
                            ? 'text-reject'
                            : 'text-azura'
                        }`}
                      >
                        {activeArchetype.auditRisk}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* 5. Aldo's home parallax strip */}
          <HomeAtmosphereStrip />

          {/* 6. Scroll-drawn 1-year roadmap */}
          <AnimatedRoadmapSection />

          {/* 7. Dedicated itch.io call-to-action with clickable stamp preview */}
          <section id="unduh" className="paper-band border-t border-paper-line py-24 px-6">
            <div className="mx-auto max-w-[1160px]">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="relative overflow-hidden rounded-[4px] border border-slate-edge slate-surface text-paper-card p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-md"
              >
                <div className="lg:col-span-6 space-y-5 relative z-10">
                  <StoryChapterMarker number="07" title="Keputusan yang menentukan segalanya" tone="slate" />
                  <p className="font-mono text-xs text-[#E8B872]">
                    {GAME_META.engine} · {GAME_META.platform}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                    {GAME_META.itchTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-paper/80 leading-relaxed max-w-xl">
                    Game ini dibangun menggunakan Unity Engine dan saat ini hanya tersedia untuk
                    Windows. Unduh prototipenya di halaman resmi itch.io untuk mencoba langsung
                    suasana pos perbatasan terakhir.
                  </p>
                  <p className="font-mono text-xs text-paper/65">
                    Tim pembuat: {GAME_META.authors}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={ITCH_IO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[4px] bg-reject px-7 py-3.5 font-display text-sm font-medium text-paper-card hover:bg-reject-hover transition-colors whitespace-nowrap"
                    >
                      Buka halaman itch.io
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${GAME_META.email}`}
                      className="inline-flex items-center gap-2 border-b border-paper/40 pb-1 font-mono text-xs text-paper/90 hover:text-paper hover:border-paper transition-colors whitespace-nowrap"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {GAME_META.email}
                    </a>
                  </div>
                </div>

                {/* Evacuation ticket with clickable green/red rubber stamp preview */}
                <div className="lg:col-span-6 flex flex-col items-center justify-center gap-5">
                  <SeybayTicketVisual stampState={previewStamp} className="-rotate-1" />

                  <div className="flex items-center gap-6">
                    <button
                      type="button"
                      onClick={() => setPreviewStamp('approved')}
                      className="group flex flex-col items-center gap-1.5 transition-transform active:scale-95 hover:-translate-y-0.5"
                      aria-label="Coba cap Approved pada tiket"
                    >
                      <img
                        src="/assets/seybay/web/stempel_green.webp"
                        alt="Stempel hijau Approve"
                        referrerPolicy="no-referrer"
                        className="w-16 sm:w-20 prop-shadow-heavy"
                      />
                      <span className="font-mono text-[11px] text-[#8AD19B] font-medium">
                        Cap Approve
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreviewStamp('rejected')}
                      className="group flex flex-col items-center gap-1.5 transition-transform active:scale-95 hover:-translate-y-0.5"
                      aria-label="Coba cap Rejected pada tiket"
                    >
                      <img
                        src="/assets/seybay/web/stempel_red.webp"
                        alt="Stempel merah Reject"
                        referrerPolicy="no-referrer"
                        className="w-16 sm:w-20 prop-shadow-heavy"
                      />
                      <span className="font-mono text-[11px] text-[#F09A95] font-medium">
                        Cap Reject
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Quiet footer */}
        <footer className="border-t border-paper-line paper-surface py-10 px-6">
          <div className="mx-auto flex max-w-[1160px] flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <SeybayEagleMark className="h-8 w-8" />
              <span className="font-display text-base font-semibold tracking-[0.1em] text-ink">
                SEYBAY
              </span>
            </div>

            <nav aria-label="Navigasi bawah" className="flex flex-wrap items-center gap-5 text-xs text-ink-muted">
              <a href="#terbang" className="hover:text-ink transition-colors">Arsip</a>
              <a href="#fitur" className="hover:text-ink transition-colors">Fitur</a>
              <a href="#arketipe" className="hover:text-ink transition-colors">Arketipe</a>
              <a href="#roadmap" className="hover:text-ink transition-colors">Roadmap</a>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors font-medium text-ink"
              >
                itch.io
              </a>
              <a href={`mailto:${GAME_META.email}`} className="hover:text-ink transition-colors font-mono">
                {GAME_META.email}
              </a>
            </nav>

            <p className="text-xs text-ink-muted">© 2026 Seybay Dev</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
