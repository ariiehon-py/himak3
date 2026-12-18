import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DotLottie } from '@lottiefiles/dotlottie-web';
import garudaPreloaderData from '../assets/garuda-preloader.json';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    let finished = false;
    const dismiss = () => {
      if (finished) return;
      finished = true;
      setVisible(false);
    };

    let dotLottie: DotLottie | null = null;
    try {
      if (canvasRef.current) {
        dotLottie = new DotLottie({
          canvas: canvasRef.current,
          data: garudaPreloaderData,
          autoplay: true,
          loop: false,
          renderConfig: {
            autoResize: true,
          },
        });
        dotLottie.addEventListener('complete', dismiss);
        dotLottie.addEventListener('loadError', dismiss);
      }
    } catch {
      dismiss();
    }

    // Safety fallback so backgrounded tabs never stay locked
    const fallbackTimer = window.setTimeout(dismiss, 4800);

    return () => {
      window.clearTimeout(fallbackTimer);
      dotLottie?.removeEventListener('complete', dismiss);
      dotLottie?.removeEventListener('loadError', dismiss);
      dotLottie?.destroy();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="himak3-preloader"
          aria-label="Memuat HIMA K3 UNAIR"
          role="status"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.65,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0E0E10] select-none"
        >
          {/* Subtle HIMA ambient radial depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(3,105,161,0.18) 0%, rgba(56,189,248,0.06) 45%, rgba(14,14,16,0) 75%)',
            }}
          />

          {/* Compact HMTC-proportioned Garuda Lottie canvas */}
          <canvas
            ref={canvasRef}
            className="relative h-44 w-44 sm:h-52 sm:w-52 md:h-56 md:w-56"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
