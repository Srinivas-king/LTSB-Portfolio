import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'];

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const holdMs = shouldReduceMotion ? 450 : 1550;
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, holdMs);

    return () => clearTimeout(timer);
  }, [onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  opacity: 0,
                  y: '-3%',
                  transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/95 backdrop-blur-2xl"
          aria-label="Loading portfolio"
          role="status"
        >
          {/* Ambient soft mint studio halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-gradient-to-tr from-emerald-100/70 via-[#DCFCE7]/50 to-white blur-3xl"
          />

          <div className="relative flex flex-col items-center px-6">
            {/* Editorial Letter-by-Letter PORTFOLIO Reveal */}
            <div className="relative overflow-hidden py-1">
              <div
                aria-label="PORTFOLIO"
                className="flex items-center justify-center gap-2 sm:gap-3.5"
              >
                {LETTERS.map((char, idx) => (
                  <span key={`${char}-${idx}`} className="inline-block overflow-hidden">
                    <motion.span
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { y: '115%', opacity: 0, filter: 'blur(8px)' }
                      }
                      animate={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.2 }
                          : {
                              duration: 0.42,
                              delay: idx * 0.085,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                      className="inline-block font-display text-3xl font-extrabold tracking-widest text-[#0F172A] sm:text-5xl"
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
              </div>

              {/* Subtle Emerald Sheen Passing Across as Final Letter Locks In */}
              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-110%', opacity: 0 }}
                  animate={{ x: '120%', opacity: [0, 0.9, 0] }}
                  transition={{
                    delay: 0.98,
                    duration: 0.52,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#10B981]/35 to-transparent"
                />
              )}
            </div>

            {/* Razor-Thin Expanding Emerald Progress Line */}
            <div className="mt-5 h-[2px] w-56 overflow-hidden rounded-full bg-emerald-900/10 sm:w-72">
              <motion.div
                initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.15 }
                    : { duration: 1.38, ease: [0.22, 1, 0.36, 1] }
                }
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#065F46] via-[#059669] to-[#10B981]"
              />
            </div>

            {/* Subtle LTSB Monogram & Caption (Zero slashes) */}
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.15 }
                  : { delay: 0.35, duration: 0.4, ease: [0.22, 1, 0.36, 1] }
              }
              className="mt-4 flex items-center gap-2.5"
            >
              <span className="rounded-md border border-emerald-700/20 bg-emerald-50 px-2 py-0.5 font-display text-[11px] font-extrabold tracking-tight text-[#065F46]">
                LTSB
              </span>
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#475569]">
                Full Stack Developer
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
