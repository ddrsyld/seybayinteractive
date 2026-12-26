import { motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion';

export function SeybayEagleMark({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Emblem SEYBAY"
      role="img"
    >
      <defs>
        <clipPath id="seybay-circle-clip">
          <circle cx="65" cy="58" r="42" />
        </clipPath>
      </defs>
      <g clipPath="url(#seybay-circle-clip)">
        <circle cx="65" cy="58" r="42" fill="#324652" />
        <line x1="64" y1="30" x2="112" y2="78" stroke="#F4EFE2" strokeWidth="5.5" />
        <line x1="60" y1="43" x2="108" y2="91" stroke="#F4EFE2" strokeWidth="5.5" />
        <line x1="56" y1="56" x2="104" y2="104" stroke="#F4EFE2" strokeWidth="5.5" />
        <line x1="52" y1="69" x2="100" y2="117" stroke="#F4EFE2" strokeWidth="5.5" />
      </g>
      <path
        d="M17 98C18 82 20 68 23 58C20 53 19 46 24 41C20 35 27 25 40 24C49 23 58 26 65 32C71 36 78 40 82 47C84 51 83 56 79 58C77 56 74 54 70 53C67 59 68 65 73 72C67 74 62 76 58 82C54 87 51 93 49 99H17Z"
        fill="#1D262A"
      />
      <path
        d="M27 56C25 49 26 42 32 37C30 34 35 29 44 28C51 28 58 31 63 36C56 37 51 42 50 49C49 54 51 59 56 64L51 61L50 69L44 62L42 71L36 62L33 70L29 61L24 66L27 56Z"
        fill="#F4EFE2"
      />
      <circle cx="53" cy="40" r="3.4" fill="#1D262A" />
      <circle cx="54" cy="39" r="1.2" fill="#F4EFE2" />
      <path d="M62 42C69 42 75 45 78 51" stroke="#F4EFE2" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M29 73L36 80L41 72L47 81L53 73L58 80" stroke="#F4EFE2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Distant dystopian city & evacuation rocket silhouette rendered behind
 * the transparent barred window of `meja_loket.webp`.
 */
export function DistantSkylineLayer({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 500"
      className={className}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <circle cx="820" cy="155" r="72" fill="#F4EFE2" opacity="0.28" />
      <polygon points="80,500 80,275 135,230 190,275 190,500" fill="#2A3134" opacity="0.62" />
      <polygon points="215,500 215,210 278,185 335,220 335,500" fill="#232A2D" opacity="0.72" />
      <polygon points="360,500 360,305 460,305 460,500" fill="#2C3437" opacity="0.58" />
      <polygon points="495,500 495,220 555,175 615,220 615,500" fill="#1E2528" opacity="0.75" />
      <polygon points="650,500 650,290 735,260 770,290 770,500" fill="#2A3236" opacity="0.6" />
      <g opacity="0.82">
        <path d="M895 500V255C895 205 925 158 925 158C925 158 955 205 955 255V500Z" fill="#1A2023" />
        <path d="M895 405L860 475H895ZM955 405L990 475H955Z" fill="#15191B" />
        <rect x="975" y="190" width="8" height="310" fill="#22292C" />
        <rect x="945" y="250" width="38" height="5" fill="#22292C" />
        <rect x="945" y="330" width="38" height="5" fill="#22292C" />
      </g>
      <polygon points="1005,500 1005,270 1085,235 1160,275 1160,500" fill="#21282B" opacity="0.7" />
      <rect x="0" y="468" width="1200" height="32" fill="#1A2023" opacity="0.85" />
    </svg>
  );
}

/**
 * Azura Corp evacuation ticket (matching Pitch Deck Slides 15 & 17).
 * Clean sentence-case labels, tabular numerals, stamped Approved / Rejected.
 */
export function SeybayTicketVisual({
  stampState = 'empty',
  className = '',
}: {
  stampState?: 'empty' | 'approved' | 'rejected';
  className?: string;
}) {
  return (
    <div
      className={`relative flex w-full max-w-[440px] rounded-[4px] border border-ink/35 bg-[#ECE5D2] text-ink shadow-md overflow-hidden ${className}`}
    >
      {/* Left perforated stub */}
      <div className="flex w-[28%] flex-col items-center justify-between border-r border-dashed border-ink/40 bg-[#DFD5BE] px-3 py-4">
        <span className="font-mono text-[10px] font-medium text-azura text-center leading-tight">
          Azura Corp
        </span>

        <svg viewBox="0 0 64 64" className="h-11 w-11 text-ink" fill="currentColor" aria-hidden="true">
          <path d="M48 16c-9-1-19 3-26 10l-9 2 7 7-3 3 9 9 3-3 7 7 2-9c7-7 11-17 10-26zm-15 16a4 4 0 110-8 4 4 0 010 8z" />
          <path d="M16 48c-2 2-6 5-9 6 1-3 4-7 6-9l3 3z" />
        </svg>

        <div className="text-center font-mono leading-tight">
          <span className="block text-[10px] font-medium text-ink">Seybay</span>
          <span className="block text-[9px] text-ink-muted tabular-nums">AR-28491</span>
        </div>
      </div>

      {/* Main ticket body */}
      <div className="relative flex-1 p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-left">
          <div>
            <span className="block font-mono text-[10px] text-ink-muted">Nama</span>
            <span className="font-display text-sm font-semibold text-ink">Eko Tiara</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-ink-muted">Kelas</span>
            <span className="font-mono text-xs font-medium text-azura">FirstClass</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-ink-muted">Paspor</span>
            <span className="font-mono text-xs font-medium tabular-nums">AA486211</span>
          </div>
          <div>
            <span className="block font-mono text-[10px] text-ink-muted">Kursi</span>
            <span className="font-mono text-xs font-medium tabular-nums">F03</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3 pt-1">
          <div className="relative flex h-12 w-32 items-center justify-center rounded-[2px] border border-dashed border-ink/40 bg-[#F5F0E3]">
            {stampState === 'empty' && (
              <span className="font-mono text-xs text-ink/40">Kolom cap</span>
            )}
            {stampState === 'approved' && (
              <span
                key="approved"
                className="animate-stamp-impact rounded-[2px] border-2 border-approve px-2.5 py-0.5 font-display text-xs font-semibold text-approve"
              >
                Approved
              </span>
            )}
            {stampState === 'rejected' && (
              <span
                key="rejected"
                className="animate-stamp-impact rounded-[2px] border-2 border-reject px-2.5 py-0.5 font-display text-xs font-semibold text-reject"
              >
                Rejected
              </span>
            )}
          </div>

          <div className="text-right font-mono leading-tight">
            <span className="block text-[10px] text-ink-muted">Tanggal</span>
            <span className="text-xs font-medium text-ink tabular-nums">14/08/2045</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * USP 01 Visual: Stacked document verification layers (rulebook + passport + ticket).
 */
export function TriLayerAuditVisual() {
  return (
    <div className="group/audit relative h-full w-full flex items-center justify-center p-6 select-none">
      <img
        src="/assets/seybay/web/cover_book.webp"
        alt="Buku aturan resmi Azura Corp"
        referrerPolicy="no-referrer"
        className="w-28 sm:w-32 h-auto -rotate-12 -translate-x-12 translate-y-1 prop-shadow transition-transform duration-300 group-hover/audit:-translate-x-16"
      />
      <div className="absolute z-10 w-36 rounded-[4px] border border-ink/15 bg-paper-card p-3 shadow-sm rotate-[-3deg] -translate-x-1 translate-y-4 transition-transform duration-300 group-hover/audit:translate-y-6">
        <p className="font-mono text-[10px] text-azura">Paspor warga</p>
        <p className="font-mono text-xs font-medium text-ink mt-1 tabular-nums">AA486211</p>
        <div className="mt-2.5 h-1 w-full bg-ink/15" />
        <div className="mt-1.5 h-1 w-3/4 bg-ink/15" />
      </div>
      <div className="absolute z-20 w-40 rounded-[4px] border border-ink/20 bg-[#ECE5D2] p-3 shadow-md rotate-[5deg] translate-x-12 -translate-y-4 transition-transform duration-300 group-hover/audit:translate-x-16 group-hover/audit:-translate-y-6">
        <div className="flex items-center justify-between font-mono text-[10px] text-azura">
          <span>Tiket evakuasi</span>
          <span className="text-approve font-medium">Cocok</span>
        </div>
        <div className="mt-2.5 space-y-1.5 font-mono text-[10px] text-ink tabular-nums">
          <div className="flex justify-between border-b border-ink/10 pb-1">
            <span>Nama</span>
            <span className="text-approve">Sesuai</span>
          </div>
          <div className="flex justify-between border-b border-ink/10 pb-1">
            <span>Kelas</span>
            <span className="text-approve">Sesuai</span>
          </div>
          <div className="flex justify-between">
            <span>Audit</span>
            <span className="text-reject">Periksa</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * USP 02 Visual: Non-cash barter favors exchanged across the checkpoint desk.
 */
export function BriberyBarterVisual() {
  return (
    <div className="group/bribe relative h-full w-full flex flex-col items-center justify-center p-5 gap-3 select-none">
      <div className="w-full max-w-[260px] rounded-[4px] border border-ink/20 bg-[#DFD2B5] px-4 py-3 shadow-sm -rotate-1 transition-transform duration-300 group-hover/bribe:-translate-y-1">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-ink-secondary">Tawaran non-tunai</span>
          <span className="h-3 w-3 rounded-full bg-reject" aria-hidden="true" />
        </div>
        <p className="mt-1.5 font-display text-xs text-ink leading-snug">
          “Loloskan koper ini untuk keluargamu.”
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full max-w-[260px]">
        <div className="rounded-[4px] border border-ink/15 bg-paper-card p-2.5 text-center">
          <svg viewBox="0 0 24 24" className="mx-auto h-5 w-5 text-azura" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="3" y="6" width="18" height="12" rx="1" />
            <path d="M3 10h18M8 14h4" />
          </svg>
          <span className="mt-1.5 block font-mono text-[10px] text-ink leading-tight">
            Kupon
          </span>
        </div>
        <div className="rounded-[4px] border border-ink/15 bg-paper-card p-2.5 text-center">
          <svg viewBox="0 0 24 24" className="mx-auto h-5 w-5 text-approve" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M9 3h6v4l3 4v8a2 2 0 01-2 2H8a2 2 0 01-2-2v-8l3-4V3z" />
            <path d="M12 12v4M10 14h4" />
          </svg>
          <span className="mt-1.5 block font-mono text-[10px] text-ink leading-tight">
            Serum
          </span>
        </div>
        <div className="rounded-[4px] border border-ink/15 bg-paper-card p-2.5 text-center">
          <svg viewBox="0 0 24 24" className="mx-auto h-5 w-5 text-reject" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M4 9l2-4h12l2 4v10H4V9z" />
            <path d="M9 13h6M12 10v6" />
          </svg>
          <span className="mt-1.5 block font-mono text-[10px] text-ink leading-tight">
            Diskon
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * USP 03 Visual: Clean scroll-linked thermal & radiation check viewport (zero neon glow).
 */
export function BioCheckVisual({ scrollProgress }: { scrollProgress?: MotionValue<number> }) {
  const fallbackProgress = useMotionValue(0.45);
  const scanY = useTransform(scrollProgress ?? fallbackProgress, [0, 1], [-26, 26]);

  return (
    <div className="relative h-full w-full flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-[270px] rounded-[4px] border border-slate-edge bg-slate-deep p-4 text-paper">
        <div className="flex items-center justify-between border-b border-slate-edge pb-2 font-mono text-[10px]">
          <span className="text-paper/80">Pemindai biologis</span>
          <span className="text-[#F09A95]">Terdeteksi</span>
        </div>

        <div className="mt-3 grid grid-cols-12 gap-3 items-center">
          <div className="col-span-5 relative flex items-center justify-center overflow-hidden rounded-[2px] border border-slate-edge bg-[#253640] py-2">
            <svg viewBox="0 0 70 86" className="h-20 w-16" aria-hidden="true">
              <ellipse cx="35" cy="22" rx="13" ry="15" fill="#3B505D" stroke="#6E828E" strokeWidth="1.5" />
              <path d="M12 84C14 54 22 44 35 44C48 44 56 54 58 84Z" fill="#3B505D" stroke="#6E828E" strokeWidth="1.5" />
              <circle cx="29" cy="36" r="4" fill="#B5312B" opacity="0.9" />
              <circle cx="43" cy="52" r="3" fill="#B5312B" opacity="0.76" />
            </svg>
            <motion.div
              style={{ y: scanY }}
              className="pointer-events-none absolute inset-x-1 h-[1.5px] bg-[#8AD19B]"
            />
          </div>

          <div className="col-span-7 space-y-2.5 font-mono text-[10px] tabular-nums">
            <div>
              <span className="block text-paper/65">Suhu tubuh</span>
              <span className="text-xs font-medium text-[#F09A95]">40,4°C</span>
              <span className="block text-paper/55">Batas 39,5°C</span>
            </div>
            <div className="border-t border-slate-edge pt-2">
              <span className="block text-paper/65">Radiasi</span>
              <span className="text-xs font-medium text-[#F09A95]">2,85 mSv</span>
              <span className="block text-paper/55">Status positif</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
