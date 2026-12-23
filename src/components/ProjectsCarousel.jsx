import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Github, Play } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import VenomButton from './VenomButton';

const AUTO_SLIDE_MS = 5200;

export default function ProjectsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const videoRefs = useRef([]);
  const touchStartXRef = useRef(null);

  const total = PROJECTS.length;
  const isPaused = !autoPlay || isHovered || isFocused || isTouching || shouldReduceMotion;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const goPrev = () => {
    setAutoPlay(false);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setAutoPlay(false);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const selectProject = (idx) => {
    setAutoPlay(false);
    setActiveIndex(idx);
  };

  // Play ONLY the active slide's video without abruptly resetting off-screen buffered frames
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e) => {
    setIsTouching(true);
    if (e.touches && e.touches.length > 0) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    setIsTouching(false);
    if (touchStartXRef.current === null || !e.changedTouches?.length) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (delta > 45) goPrev();
    else if (delta < -45) goNext();
  };

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <section
      id="projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="scroll-mt-24 relative overflow-hidden bg-gradient-to-b from-transparent via-[#F0FDF4]/55 to-[#DCFCE7]/30 py-16 outline-none sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-700/15 bg-white/85 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#065F46]">
              FEATURED WORK
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Production Builds &amp; Live Demos
            </h2>
          </motion.div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <span className="mr-1 font-mono text-xs font-semibold tabular-nums text-[#065F46]">
              0{activeIndex + 1} of 0{total}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-900/15 bg-white/90 text-[#0F172A] shadow-sm transition-all hover:border-[#059669] hover:text-[#059669] active:scale-[0.97]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#065F46] text-white shadow-sm transition-all hover:bg-[#059669] active:scale-[0.97]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Continuous GPU-Accelerated Horizontal Slide Track */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={handleBlur}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => setIsTouching(false)}
          className="relative -my-6 w-full overflow-x-hidden py-6"
        >
          <div
            className="flex will-change-transform"
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
              transition: shouldReduceMotion
                ? 'none'
                : 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {PROJECTS.map((project, idx) => {
              const isFront = idx === activeIndex;

              return (
                <div key={project.id} className="w-full shrink-0 px-0.5">
                  <article
                    aria-hidden={!isFront}
                    style={{
                      transition: shouldReduceMotion
                        ? 'none'
                        : 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className={`rounded-[2rem] border p-5 will-change-transform sm:p-7 ${
                      isFront
                        ? 'border-emerald-900/15 bg-white/95 opacity-100 shadow-2xl backdrop-blur-xl'
                        : 'pointer-events-none border-emerald-900/10 bg-white/90 opacity-45 shadow-lg'
                    }`}
                  >
                    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                      {/* Left Media Container locked to aspect-video (16:9) */}
                      <div className="lg:col-span-7">
                        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-emerald-900/15 bg-emerald-950/5 shadow-inner">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.title}
                              loading="eager"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <video
                              ref={(el) => {
                                videoRefs.current[idx] = el;
                              }}
                              src={project.video}
                              muted
                              loop
                              playsInline
                              preload="auto"
                              className="h-full w-full object-cover"
                            />
                          )}
                          <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#064E3B]/80 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                            <Play className="h-3 w-3 fill-emerald-300 text-emerald-300" aria-hidden="true" />
                            <span>Demo {project.number}</span>
                          </div>
                        </div>
                      </div>

                      {/* Right Project Details */}
                      <div className="flex flex-col justify-between lg:col-span-5">
                        <div>
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#059669]">
                            Project {project.number}
                          </span>
                          <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#0F172A] sm:text-2xl">
                            {project.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                            {project.description}
                          </p>

                          {/* Stack Tags */}
                          <div className="mt-4 flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-emerald-700/15 bg-emerald-50/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#065F46]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Hardened External Links */}
                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-emerald-900/10 pt-5">
                          <VenomButton
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isFront ? 0 : -1}
                            interactive={isFront}
                            variant="primary"
                            size="sm"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View on GitHub</span>
                          </VenomButton>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {PROJECTS.map((project, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => selectProject(idx)}
                aria-label={`Select project ${idx + 1}: ${project.shortTitle}`}
                className={`h-2.5 rounded-full transition-all active:scale-[0.97] ${
                  active
                    ? 'w-8 bg-[#065F46]'
                    : 'w-2.5 bg-emerald-900/20 hover:bg-emerald-700/40'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
