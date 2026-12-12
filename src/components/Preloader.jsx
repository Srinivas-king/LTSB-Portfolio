import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const duration = 1400;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextVal = Math.round(eased * 100);
      setProgress(nextVal);

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsVisible(false);
          if (onComplete) onComplete();
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/85 backdrop-blur-2xl"
          aria-label="Loading portfolio"
          role="status"
        >
          {/* Ambient soft mint halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-6">
            {/* Brand Monogram */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center gap-2"
            >
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#065F46]">
                Portfolio // 2026
              </span>
              <div className="font-display text-5xl font-extrabold tracking-tight text-[#0F172A] sm:text-6xl">
                LT<span className="text-[#059669]">SB</span>
              </div>
            </motion.div>

            {/* Animated Emerald SVG Sine-Wave Progress Path */}
            <div className="relative w-56 sm:w-64">
              <svg
                viewBox="0 0 240 28"
                className="h-7 w-full overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                {/* Faint guide wave */}
                <path
                  d="M 4 14 Q 24 2, 44 14 T 84 14 T 124 14 T 164 14 T 204 14 T 236 14"
                  stroke="rgba(5, 150, 105, 0.16)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Animated emerald sine-wave progress */}
                <motion.path
                  d="M 4 14 Q 24 2, 44 14 T 84 14 T 124 14 T 164 14 T 204 14 T 236 14"
                  stroke="url(#emeraldWaveGrad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  transition={{ duration: 0.08, ease: 'linear' }}
                />
                <defs>
                  <linearGradient id="emeraldWaveGrad" x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="50%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#065F46" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Tabular Monospace Percentage Counter */}
            <div className="flex items-center gap-2.5 rounded-full border border-emerald-600/15 bg-white/80 px-4 py-1.5 shadow-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
              <span className="font-mono text-xs font-semibold tabular-nums text-[#065F46]">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
