import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';

export default function Hero() {
  const rotateY = useMotionValue(0);
  const [displayDeg, setDisplayDeg] = useState(0);
  const [isReturning, setIsReturning] = useState(false);

  const lastPointerXRef = useRef(null);
  const touchStartXRef = useRef(null);
  const idleTimerRef = useRef(null);
  const springControlsRef = useRef(null);

  // Specular highlight & reverse badge glow derived from rotateY
  const normalizedSheenX = useTransform(rotateY, (val) => {
    const mod = ((val % 360) + 360) % 360;
    return `${(mod / 360) * 100}%`;
  });

  // Sync tabular degree counter
  useEffect(() => {
    const unsubscribe = rotateY.on('change', (latest) => {
      const normalized = ((Math.round(latest) % 360) + 360) % 360;
      setDisplayDeg(normalized);
    });
    return () => unsubscribe();
  }, [rotateY]);

  const scheduleAutoReturn = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }

    idleTimerRef.current = setTimeout(() => {
      const current = rotateY.get();
      const nearestZero = Math.round(current / 360) * 360;

      if (Math.abs(current - nearestZero) < 0.5) {
        rotateY.set(nearestZero);
        return;
      }

      setIsReturning(true);
      springControlsRef.current = animate(rotateY, nearestZero, {
        type: 'spring',
        stiffness: 180,
        damping: 22,
        onComplete: () => {
          setIsReturning(false);
          rotateY.set(0);
        },
      });
    }, 2000);
  }, [rotateY]);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (springControlsRef.current) springControlsRef.current.stop();
    };
  }, []);

  const applyHorizontalDelta = useCallback(
    (deltaX) => {
      if (Math.abs(deltaX) < 0.2) return;

      if (springControlsRef.current) {
        springControlsRef.current.stop();
        setIsReturning(false);
      }

      // 0.55 deg per px gives smooth full 360° scrub across hero width
      const nextAngle = rotateY.get() + deltaX * 0.55;
      rotateY.set(nextAngle);
      scheduleAutoReturn();
    },
    [rotateY, scheduleAutoReturn]
  );

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (lastPointerXRef.current === null) {
      lastPointerXRef.current = e.clientX;
      return;
    }
    const deltaX = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;
    applyHorizontalDelta(deltaX);
  };

  const handlePointerLeave = () => {
    lastPointerXRef.current = null;
    scheduleAutoReturn();
  };

  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length > 0) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchMove = (e) => {
    if (!e.touches || e.touches.length === 0) return;
    const currentX = e.touches[0].clientX;
    if (touchStartXRef.current === null) {
      touchStartXRef.current = currentX;
      return;
    }
    const deltaX = currentX - touchStartXRef.current;
    touchStartXRef.current = currentX;
    applyHorizontalDelta(deltaX * 1.15);
  };

  const handleTouchEnd = () => {
    touchStartXRef.current = null;
    scheduleAutoReturn();
  };

  return (
    <section
      id="home"
      className="hero-studio-bg scroll-mt-24 relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Subtle architectural grid & ambient mint studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(5, 150, 105, 0.14) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Editorial Headline + 360° Readout + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26, delay: 0.1 }}
            className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-4 lg:items-start lg:text-left"
          >
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-white/80 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#065F46] shadow-xs backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              HI, I&apos;M
            </span>

            <h1 className="font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-[#0F172A] sm:text-4xl xl:text-[2.75rem]">
              {PROFILE.fullName}
            </h1>

            {/* Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center gap-2 rounded-full bg-[#065F46] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(6,95,70,0.45)] transition-all hover:bg-[#059669] active:scale-[0.97]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#resume')}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#0F172A] transition-all hover:border-emerald-600/35 hover:bg-white active:scale-[0.97]"
              >
                <BookOpen className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                <span>Open Resume Book</span>
              </button>
            </div>
          </motion.div>

          {/* Center Column: Interactive 360° 3D Avatar Turntable Rig */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.05 }}
            className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-4"
          >
            <div className="relative flex w-full max-w-[340px] flex-col items-center justify-center sm:max-w-[390px]">
              {/* Orbital Turntable Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 h-14 w-[82%] rounded-[100%] border border-emerald-600/20 bg-gradient-to-t from-emerald-200/35 to-transparent blur-[1px]"
                style={{ transform: 'rotateX(72deg)' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-white/70 blur-2xl"
              />

              {/* 3D Perspective Stage (Avatar-Only 360° Pointer/Touch Zone) */}
              <div
                data-testid="hero-avatar-stage"
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                style={{ touchAction: 'pan-y' }}
                className="perspective-1600 relative h-[310px] w-[280px] select-none sm:h-[380px] sm:w-[340px]"
              >
                <motion.div
                  data-testid="hero-3d-rig"
                  style={{ rotateY }}
                  className="preserve-3d relative h-full w-full cursor-grab active:cursor-grabbing"
                >
                  {/* FRONT FACE: Feathered Studio Portrait */}
                  <div className="backface-hidden absolute inset-0 flex items-center justify-center">
                    <div className="relative flex h-full w-full items-center justify-center">
                      <img
                        src="/images/hero-avatar.png"
                        alt="Likki Thirumala Srinivas Babu 3D Studio Portrait"
                        draggable={false}
                        className="avatar-feather-mask h-[108%] w-[144%] max-w-none object-cover object-center"
                      />
                      {/* Subtle Studio Specular Sheen */}
                      <motion.div
                        aria-hidden="true"
                        style={{ backgroundPositionX: normalizedSheenX }}
                        className="avatar-feather-mask pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-60 mix-blend-overlay"
                      />
                    </div>
                  </div>

                  {/* REVERSE FACE (visible 90°–270°): Holographic LTSB Developer Plate */}
                  <div
                    className="backface-hidden absolute inset-3 flex flex-col items-center justify-between overflow-hidden rounded-[2rem] border border-emerald-600/25 bg-gradient-to-br from-white/95 via-emerald-50/90 to-emerald-100/85 p-6 text-center shadow-[0_24px_48px_-14px_rgba(6,95,70,0.22)] backdrop-blur-xl"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    {/* Subtle holographic foil stripes */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          'linear-gradient(125deg, transparent 30%, rgba(16,185,129,0.25) 45%, rgba(255,255,255,0.75) 50%, rgba(5,150,105,0.2) 55%, transparent 70%)',
                      }}
                    />

                    <div className="relative flex w-full items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#065F46]">
                        ID // 2026
                      </span>
                      <Sparkles className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                    </div>

                    <div className="relative my-auto flex flex-col items-center gap-3">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-700/20 bg-[#065F46] font-display text-2xl font-extrabold tracking-tight text-white shadow-lg">
                        {PROFILE.monogram}
                      </div>
                      <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#065F46]">
                        LTSB // FULL STACK DEVELOPER
                      </div>
                      <p className="max-w-[210px] text-xs leading-relaxed text-[#475569]">
                        React.js • Node.js • Python Flask • MySQL • PostgreSQL
                      </p>
                    </div>

                    <div className="relative flex w-full items-center justify-center gap-1.5 rounded-full border border-emerald-700/15 bg-white/80 px-3 py-1.5 font-mono text-[10px] font-medium text-[#065F46]">
                      <MapPin className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
                      <span>Vijayawada, India</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Minimal Subtle Indicator Directly Under Avatar */}
              <div
                data-testid="hero-rotate-indicator"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-white/80 px-3 py-1 shadow-xs backdrop-blur-md"
              >
                <ArrowLeft className="h-3 w-3 text-[#059669]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium text-[#475569]">
                  Hover avatar • 360°
                </span>
                <ArrowRight className="h-3 w-3 text-[#059669]" aria-hidden="true" />
                <span
                  data-testid="hero-degree-readout"
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums transition-colors ${
                    isReturning
                      ? 'bg-emerald-600 text-white'
                      : 'border border-emerald-600/20 bg-emerald-50 text-[#065F46]'
                  }`}
                >
                  {displayDeg}°
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Role Badge & Concise 2-Line Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26, delay: 0.16 }}
            className="order-3 flex flex-col items-center text-center lg:col-span-4 lg:items-end lg:text-right"
          >
            <div className="glass-panel max-w-sm rounded-3xl p-6">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-[#065F46]">
                <Code2 className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                <span>{PROFILE.role}</span>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
              </div>

              <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                {PROFILE.heroPitch}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-emerald-900/10 pt-3.5 lg:justify-end">
                <span className="font-mono text-[11px] font-medium text-[#065F46]">
                  B.Tech IT &apos;26
                </span>
                <span className="text-emerald-300">•</span>
                <span className="font-mono text-[11px] font-medium text-[#475569]">
                  6-Mo Internship
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="relative z-10 mt-6 flex justify-center"
      >
        <button
          type="button"
          onClick={() => scrollToSection('#about')}
          className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-[#475569] transition-colors hover:text-[#065F46]"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
            Scroll to explore
          </span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-emerald-700/20 bg-white/80 text-[#059669] shadow-xs"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
