import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Github, Play } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const videoRefs = useRef([]);
  const touchStartXRef = useRef(null);

  const total = PROJECTS.length;

  useEffect(() => {
    if (!autoPlay) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay, total]);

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

  // Play ONLY the active front card's video
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex) {
        video.currentTime = 0;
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
    if (e.touches && e.touches.length > 0) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || !e.changedTouches?.length) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (delta > 45) goPrev();
    else if (delta < -45) goNext();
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
              04 // FEATURED PROJECTS
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Production Builds &amp; Live Demos
            </h2>
          </motion.div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <span className="mr-1 font-mono text-xs font-semibold tabular-nums text-[#065F46]">
              0{activeIndex + 1} / 0{total}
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

        {/* 3D Stacked Card Deck */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="perspective-2000 relative mx-auto min-h-[540px] w-full sm:min-h-[450px] lg:min-h-[420px]"
        >
          {PROJECTS.map((project, idx) => {
            const offset = (idx - activeIndex + total) % total;
            const isFront = offset === 0;
            const isSecond = offset === 1;

            // Stacked geometry: front card crisp at 0, second & third layered cleanly behind
            const translateY = isFront ? 0 : isSecond ? 20 : 38;
            const scale = isFront ? 1 : isSecond ? 0.96 : 0.92;
            const zIndex = isFront ? 30 : isSecond ? 20 : 10;
            const cardOpacity = isFront ? 1 : isSecond ? 0.85 : 0.65;

            return (
              <motion.article
                key={project.id}
                initial={false}
                animate={{
                  y: translateY,
                  scale,
                  opacity: cardOpacity,
                  zIndex,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                style={{ transformOrigin: 'top center' }}
                aria-hidden={!isFront}
                className={`absolute inset-x-0 top-0 overflow-hidden rounded-[2rem] border p-5 sm:p-7 ${
                  isFront
                    ? 'border-emerald-900/15 bg-white/95 shadow-2xl backdrop-blur-xl'
                    : 'pointer-events-none border-emerald-900/12 bg-white/95 shadow-lg'
                }`}
              >
                {/* Inner content hidden on background cards so text never bleeds through */}
                <div
                  className={`grid grid-cols-1 items-center gap-6 transition-opacity duration-200 lg:grid-cols-12 lg:gap-8 ${
                    isFront ? 'opacity-100' : 'pointer-events-none opacity-0 select-none'
                  }`}
                >
                  {/* Left Media Container locked to aspect-video (16:9) */}
                  <div className="lg:col-span-7">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-emerald-900/15 bg-[#0F172A] shadow-inner">
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={project.video}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                        <Play className="h-3 w-3 fill-emerald-400 text-emerald-400" aria-hidden="true" />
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
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isFront ? 0 : -1}
                        className="inline-flex items-center gap-2 rounded-full bg-[#065F46] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#059669] active:scale-[0.97]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Dots Indicator */}
        <div className="mt-10 flex items-center justify-center gap-2.5">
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
