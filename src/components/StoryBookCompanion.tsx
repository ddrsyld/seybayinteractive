import { type PointerEvent, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const CHAPTERS = [
  {
    id: 'beranda',
    number: '01',
    title: 'Pos perbatasan',
    note: 'Satu loket menentukan siapa yang boleh melewati gerbang.',
    side: 'right',
    y: 0.7,
  },
  {
    id: 'terbang',
    number: '02',
    title: 'Berkas masuk',
    note: 'Enam berkas datang. Gerbang menunggu keputusan.',
    side: 'left',
    y: 0.68,
  },
  {
    id: 'fitur',
    number: '03',
    title: 'Pemeriksaan',
    note: 'Cocokkan dokumen. Timbang tawaran. Waspadai audit.',
    side: 'right',
    y: 0.2,
  },
  {
    id: 'arketipe',
    number: '04',
    title: 'Warga di antrean',
    note: 'Setiap warga punya alasan dan taruhan masing-masing.',
    side: 'left',
    y: 0.23,
  },
  {
    id: 'rumah',
    number: '05',
    title: 'Rumah Aldo',
    note: 'Kharisa dan Virly menunggu kabar dari luar pos.',
    side: 'right',
    y: 0.72,
  },
  {
    id: 'roadmap',
    number: '06',
    title: 'Harga keputusan',
    note: 'Satu cap mengubah nasib. Setiap pilihan punya akibat.',
    side: 'right',
    y: 0.24,
  },
  {
    id: 'unduh',
    number: '07',
    title: 'Giliranmu',
    note: 'Kini giliranmu menjalani shift di Pos 04.',
    side: 'left',
    y: 0.48,
  },
];

type BookPosition = { x: number; y: number };
type PointerDragState = {
  pointerX: number;
  pointerY: number;
  positionX: number;
  positionY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
};

function getChapterPosition(chapterId: string): BookPosition {
  const chapter = CHAPTERS.find((item) => item.id === chapterId) ?? CHAPTERS[0];
  const width = Math.min(224, Math.max(160, window.innerWidth * 0.15));
  const height = width * 0.75;
  return {
    x: chapter.side === 'left' ? 18 : Math.max(18, window.innerWidth - width - 18),
    y: Math.max(92, Math.min(window.innerHeight - height - 18, window.innerHeight * chapter.y - height / 2)),
  };
}

export function StoryBookCompanion() {
  const [activeId, setActiveId] = useState(CHAPTERS[0].id);
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragRotation, setDragRotation] = useState({ x: 0, z: 0 });
  const [position, setPosition] = useState<BookPosition>(() =>
    typeof window === 'undefined' ? { x: 18, y: 92 } : getChapterPosition(CHAPTERS[0].id)
  );
  const draggingRef = useRef(false);
  const pointerDragRef = useRef<PointerDragState | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const activeChapter = CHAPTERS.find((chapter) => chapter.id === activeId) ?? CHAPTERS[0];
  const targetX = useMotionValue(position.x);
  const targetY = useMotionValue(position.y);
  const springOptions = shouldReduceMotion
    ? { stiffness: 900, damping: 90, mass: 0.2 }
    : isDragging
      ? { stiffness: 420, damping: 38, mass: 0.55 }
      : { stiffness: 72, damping: 23, mass: 1.15 };
  const x = useSpring(targetX, springOptions);
  const y = useSpring(targetY, springOptions);
  const velocityX = useVelocity(x);
  const velocityY = useVelocity(y);
  const rotate = useTransform(velocityX, (velocity) => Math.max(-17, Math.min(17, -velocity / 75)));
  const rotateX = useTransform(velocityY, (velocity) => Math.max(-8, Math.min(8, velocity / 170)));

  const startPointerDrag = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerDragRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      positionX: position.x,
      positionY: position.y,
      lastX: event.clientX,
      lastY: event.clientY,
      lastTime: performance.now(),
    };
    draggingRef.current = true;
    setIsDragging(true);
  };

  const movePointerDrag = (event: PointerEvent<HTMLElement>) => {
    const drag = pointerDragRef.current;
    if (!drag) return;

    const width = Math.min(224, Math.max(160, window.innerWidth * 0.15));
    const height = width * (isOpen ? 0.67 : 1.29);
    setPosition({
      x: Math.max(18, Math.min(window.innerWidth - width - 18, drag.positionX + event.clientX - drag.pointerX)),
      y: Math.max(92, Math.min(window.innerHeight - height - 18, drag.positionY + event.clientY - drag.pointerY)),
    });

    const now = performance.now();
    const elapsed = Math.max(1, now - drag.lastTime);
    setDragRotation({
      z: Math.max(-17, Math.min(17, -((event.clientX - drag.lastX) / elapsed) * 11)),
      x: Math.max(-8, Math.min(8, ((event.clientY - drag.lastY) / elapsed) * 6)),
    });
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.lastTime = now;
  };

  const endPointerDrag = (event: PointerEvent<HTMLElement>) => {
    if (!pointerDragRef.current) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    pointerDragRef.current = null;
    draggingRef.current = false;
    setDragRotation({ x: 0, z: 0 });
    setIsDragging(false);
  };

  useEffect(() => {
    targetX.set(position.x);
    targetY.set(position.y);
  }, [position, targetX, targetY]);

  useEffect(() => {
    let frame = 0;
    let settleTimer = 0;
    let currentChapterId = CHAPTERS[0].id;
    let wasOpen = false;

    const updateBook = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const readingLine = window.innerHeight * 0.48;
        let nextChapter = CHAPTERS[0];

        for (const chapter of CHAPTERS) {
          const section = document.getElementById(chapter.id);
          if (section && section.getBoundingClientRect().top <= readingLine) {
            nextChapter = chapter;
          }
        }

        const nextOpen = window.scrollY > 96;
        if (currentChapterId !== nextChapter.id) {
          currentChapterId = nextChapter.id;
          setActiveId(nextChapter.id);
          window.clearTimeout(settleTimer);
          if (!draggingRef.current) {
            settleTimer = window.setTimeout(() => {
              if (!draggingRef.current) setPosition(getChapterPosition(currentChapterId));
            }, 140);
          }
        }
        if (wasOpen !== nextOpen) {
          wasOpen = nextOpen;
          setIsOpen(nextOpen);
        }
      });
    };

    updateBook();
    window.addEventListener('scroll', updateBook, { passive: true });
    const resizeBook = () => {
      updateBook();
      setPosition(getChapterPosition(currentChapterId));
    };
    window.addEventListener('resize', resizeBook);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', updateBook);
      window.removeEventListener('resize', resizeBook);
    };
  }, []);

  return (
    <motion.aside
      aria-label="Buku catatan perjalanan"
      onPointerDown={startPointerDrag}
      onPointerMove={movePointerDrag}
      onPointerUp={endPointerDrag}
      onPointerCancel={endPointerDrag}
      style={{
        left: shouldReduceMotion ? position.x : x,
        top: shouldReduceMotion ? position.y : y,
        rotate: shouldReduceMotion ? 0 : isDragging ? dragRotation.z : rotate,
        rotateX: shouldReduceMotion ? 0 : isDragging ? dragRotation.x : rotateX,
        transformPerspective: 900,
        cursor: isDragging ? 'grabbing' : 'grab',
      }}
      className="pointer-events-auto fixed left-0 top-0 z-[70] w-[clamp(160px,15vw,224px)] touch-none"
    >
      <motion.div
        className="relative [container-type:inline-size] drop-shadow-[0_18px_16px_rgba(38,29,22,0.24)]"
        animate={shouldReduceMotion ? { y: 0 } : isDragging ? { y: -3 } : { y: [0, -7, 0] }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : isDragging
              ? { type: 'spring', stiffness: 220, damping: 22 }
              : { duration: 4.8, ease: 'easeInOut', repeat: Infinity }
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          {!isOpen ? (
            <motion.img
              key="closed-book"
              src="/assets/seybay/web/cover_book.webp"
              alt="Sampul buku panduan SEYBAY yang tertutup"
              initial={{ opacity: 0, rotateY: -22, scale: 0.9 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: 18, scale: 0.92 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto block h-auto w-[58%] select-none"
              draggable={false}
            />
          ) : (
            <motion.div
              key="open-book"
              initial={{ opacity: 0, rotateY: -18, scale: 0.91 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: 15, scale: 0.93 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <img
                src="/assets/seybay/web/hal1_book.webp"
                alt="Buku panduan SEYBAY terbuka pada catatan bab yang sedang dibaca"
                className="block h-auto w-full select-none"
                draggable={false}
              />
              <div aria-live="polite" className="absolute inset-x-[8%] top-[18%] text-[#F1DFC0]">
                <p className="font-mono text-[clamp(7px,3.2cqw,8px)] tracking-[0.13em] text-[#E8B872]">
                  BAB {activeChapter.number} / 07
                </p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
                    className="mt-[2.5cqw] max-w-[45%]"
                  >
                    <h2 className="font-display text-[clamp(9px,5cqw,12px)] font-semibold leading-[1.1] [overflow-wrap:anywhere]">
                      {activeChapter.title}
                    </h2>
                    <p
                      className="mt-[2cqw] overflow-hidden font-sans text-[clamp(7px,3.8cqw,9px)] leading-[1.3] text-[#E7D7BB]"
                      style={{
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 3,
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {activeChapter.note}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.aside>
  );
}
