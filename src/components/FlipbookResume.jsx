import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  copyProtectedEmail,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

const PAGE_LABELS = ['Cover', 'Page 1', 'Page 2', 'Back'];
const RESUME_PDF_PATH = '/Likki_Thirumala_Srinivas_Babu_Resume.pdf';
const RESUME_PDF_FILENAME = 'Likki_Thirumala_Srinivas_Babu_Resume.pdf';

function FrontCoverFace({ onOpen }) {
  return (
    <div
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-r-2xl rounded-l-md border border-emerald-950/30 bg-[#064E3B] p-6 text-white shadow-[0_25px_50px_-12px_rgba(6,78,59,0.45)] sm:p-8"
    >
      {/* Subtle spine indentation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/30 via-black/10 to-transparent"
      />
      {/* Crisp gold/mint foil double border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 rounded-xl border border-emerald-200/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 rounded-lg border border-amber-200/25"
      />

      {/* Interactive Page-Corner Curl Hint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-12 w-12 bg-gradient-to-tl from-emerald-200/25 via-emerald-100/10 to-transparent opacity-60 transition-all duration-300 group-hover:h-16 group-hover:w-16 group-hover:opacity-100"
        style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
      />

      <div className="relative z-10 flex items-center justify-between pt-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-emerald-200/90">
          EDITION // 2026
        </span>
        <span className="h-2 w-2 rounded-full bg-amber-300/80" />
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-200/40 bg-emerald-900/70 font-display text-2xl font-extrabold tracking-tight text-amber-100 shadow-inner">
          {PROFILE.monogram}
        </div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-amber-200/90">
          CURRICULUM VITAE
        </p>
        <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-normal text-white sm:text-2xl">
          {PROFILE.fullName}
        </h3>
        <p className="mt-2 font-mono text-xs text-emerald-200/90">{PROFILE.role}</p>
      </div>

      <div className="relative z-10 flex items-center justify-center pb-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-950/45 px-4 py-2 font-mono text-xs font-medium text-emerald-100 transition-transform group-hover:translate-x-1">
          <span>Click to Open Book →</span>
        </span>
      </div>
    </div>
  );
}

function InsideCoverLeftFace({ copied, onCopyEmail }) {
  return (
    <div className="book-spine-shadow-left relative flex h-full w-full flex-col justify-between overflow-y-auto rounded-l-2xl rounded-r-md border border-emerald-900/15 bg-[#FAFAF9] p-6 text-[#0F172A] sm:p-7">
      <div>
        <div className="flex items-center justify-between border-b border-emerald-900/15 pb-4">
          <div className="flex h-10 items-center justify-center rounded-xl bg-[#064E3B] px-2.5 font-display text-sm font-extrabold text-white">
            {PROFILE.monogram}
          </div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#065F46]">
            Candidate Profile
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-extrabold leading-tight tracking-normal text-[#0F172A]">
          {PROFILE.fullName}
        </h3>
        <p className="mt-1 text-xs font-semibold text-[#059669]">{PROFILE.roleSubtitle}</p>

        <div className="mt-5 space-y-2.5 text-xs text-[#475569]">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#059669]" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/20 bg-emerald-50 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#065F46] transition hover:bg-emerald-100 active:scale-[0.97]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#059669]" aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-[#059669]" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0F172A] transition hover:border-emerald-600/30 hover:text-[#065F46]"
            >
              <Github className="h-3 w-3" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0F172A] transition hover:border-emerald-600/30 hover:text-[#065F46]"
            >
              <Linkedin className="h-3 w-3 text-[#059669]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      <div className="mt-5 rounded-2xl border border-emerald-900/10 bg-white p-4">
        <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#065F46]">
          Professional Summary
        </h4>
        <p className="mt-2 text-xs leading-relaxed text-[#475569]">{PROFILE.summary}</p>
      </div>
    </div>
  );
}

function PageOneFace({ copied, onCopyEmail, compactHeader = false }) {
  return (
    <div className="book-spine-shadow-right relative flex h-full w-full flex-col justify-between overflow-y-auto rounded-r-2xl rounded-l-md border border-emerald-900/15 bg-[#FAFAF9] p-5 text-[#0F172A] sm:p-6">
      <div>
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-900/15 pb-2.5">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#065F46]">
              Page 01 // Experience &amp; Education
            </span>
            {compactHeader && (
              <h3 className="mt-0.5 font-display text-base font-bold tracking-normal text-[#0F172A]">
                {PROFILE.fullName}
              </h3>
            )}
          </div>

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-1 rounded-full border border-emerald-700/20 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#065F46] hover:bg-emerald-100 active:scale-[0.97]"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
        </div>

        {/* Experience */}
        <div className="mt-3">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#065F46]">
            Experience
          </h4>
          {EXPERIENCE.map((exp) => (
            <div key={exp.company} className="mt-1.5 rounded-xl border border-emerald-900/10 bg-white p-3">
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <span className="font-display text-sm font-bold tracking-normal text-[#0F172A]">
                  {exp.role}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#059669]">
                  {exp.period}
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1.5">
                <p className="text-xs font-semibold text-[#065F46]">{exp.company}</p>
                <span className="rounded-full border border-emerald-700/20 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#065F46]">
                  {exp.durationBadge}
                </span>
              </div>
              <ul className="mt-1.5 space-y-1 text-[11px] leading-snug text-[#475569]">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#059669]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-3">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#065F46]">
            Education
          </h4>
          <div className="mt-1.5 space-y-1.5">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-emerald-900/10 bg-white px-3 py-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span className="font-display text-xs font-bold tracking-normal text-[#0F172A]">
                    {edu.degree}
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold text-[#065F46]">
                    {edu.period} • {edu.score}
                  </span>
                </div>
                <p className="mt-0.5 text-[10.5px] leading-snug text-[#475569]">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-emerald-900/10 pt-2 font-mono text-[11px] text-[#475569]">
        <span>{PROFILE.location}</span>
        <span>01</span>
      </div>
    </div>
  );
}

function PageTwoProjectsFace() {
  return (
    <div className="book-spine-shadow-left relative flex h-full w-full flex-col justify-between overflow-y-auto rounded-l-2xl rounded-r-md border border-emerald-900/15 bg-[#FAFAF9] p-5 text-[#0F172A] sm:p-6">
      <div>
        <div className="flex items-center justify-between border-b border-emerald-900/15 pb-2.5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#065F46]">
            Page 02 // Key Projects
          </span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#059669] hover:underline"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-3 space-y-2.5">
          {PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="rounded-xl border border-emerald-900/10 bg-white p-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-display text-xs font-bold tracking-normal text-[#0F172A] sm:text-[12.5px]">
                  {proj.title}
                </h4>
                <span className="font-mono text-[11px] font-semibold text-[#059669]">
                  {proj.number}
                </span>
              </div>
              <ul className="mt-1 space-y-0.5 text-[10.5px] leading-snug text-[#475569]">
                {proj.highlights.slice(0, 2).map((line) => (
                  <li key={line} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#10B981]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {proj.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-emerald-50 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#065F46]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-emerald-900/10 pt-2 font-mono text-[11px] text-[#475569]">
        <span>{PROFILE.monogram} Engineering</span>
        <span>02</span>
      </div>
    </div>
  );
}

function PageTwoSkillsFace() {
  return (
    <div className="book-spine-shadow-right relative flex h-full w-full flex-col justify-between overflow-y-auto rounded-r-2xl rounded-l-md border border-emerald-900/15 bg-[#FAFAF9] p-6 text-[#0F172A] sm:p-7">
      <div>
        <div className="flex items-center justify-between border-b border-emerald-900/15 pb-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#065F46]">
            Page 02 // Technical Skills
          </span>
          <span className="font-mono text-[11px] font-semibold text-[#059669]">
            Core Stack
          </span>
        </div>

        <div className="mt-5 space-y-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-emerald-900/10 bg-white p-4"
            >
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#065F46]">
                {group.category}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-emerald-700/15 bg-emerald-50/75 px-3 py-1 font-mono text-[11px] font-medium text-[#0F172A]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-emerald-900/10 pt-2.5 font-mono text-[11px] text-[#475569]">
        <span>Verified Stack</span>
        <span>03</span>
      </div>
    </div>
  );
}

function BackCoverFace() {
  return (
    <div
      data-testid="flipbook-back-cover"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-l-2xl rounded-r-md border border-emerald-950/30 bg-[#064E3B] p-8 text-white shadow-[0_25px_50px_-12px_rgba(6,78,59,0.45)]"
    >
      {/* Subtle spine indentation on right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-black/30 via-black/10 to-transparent"
      />
      {/* Crisp double foil border frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 rounded-xl border border-emerald-200/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 rounded-lg border border-amber-200/25"
      />

      {/* Minimal Embossed LTSB Monogram */}
      <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-200/40 bg-emerald-900/75 font-display text-2xl font-extrabold tracking-tight text-amber-100 shadow-[inset_0_2px_6px_rgba(0,0,0,0.3)]">
        {PROFILE.monogram}
      </div>
    </div>
  );
}

export default function FlipbookResume() {
  // 0 = Cover, 1 = Page 1, 2 = Page 2, 3 = Back Cover
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isLarge, setIsLarge] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const touchStartXRef = useRef(null);

  useEffect(() => {
    const onResize = () => {
      setIsLarge(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleCopyEmail = async () => {
    try {
      const ok = await copyProtectedEmail();
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      // Clipboard blocked
    }
  };

  const goPrev = () => setStep((s) => Math.max(0, s - 1));
  const goNext = () => setStep((s) => Math.min(3, s + 1));

  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length > 0) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || !e.changedTouches?.length) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (delta > 40) goPrev();
    else if (delta < -40) goNext();
  };

  // Exact integer pixel centering shift so pages render at razor-sharp 1:1 DPI
  const halfPageWidth = isLarge ? 210 : 170;
  const desktopBookShiftPx =
    step === 0 ? -halfPageWidth : step === 3 ? halfPageWidth : 0;

  return (
    <section
      id="resume"
      className="no-print scroll-mt-24 relative overflow-hidden bg-gradient-to-b from-[#DCFCE7]/30 via-white/30 to-[#F0FDF4]/55 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Minimal Header: Pill Badge + Print / Save PDF */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="mb-7 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-700/15 bg-white/85 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#065F46]">
            05 // INTERACTIVE RESUME
          </span>

          <a
            href={RESUME_PDF_PATH}
            download={RESUME_PDF_FILENAME}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-white/95 px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-xs transition hover:border-[#059669] hover:text-[#065F46] active:scale-[0.97]"
          >
            <Printer className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </a>
        </motion.div>

        {/* DESKTOP 3D BOOK SPREAD (>= md) — Integer 1:1 Pixel Dimensions for 4K Sharpness */}
        <div className="hidden md:flex md:justify-center">
          <motion.div
            animate={{ x: desktopBookShiftPx }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="relative flex h-[568px] w-[680px] items-center justify-center antialiased lg:w-[840px]"
            style={{ textRendering: 'optimizeLegibility' }}
          >
            <div className="perspective-2000 relative h-[556px] w-[680px] lg:w-[840px]">
              {/* LEAF 1: Front Cover <-> Inside Cover Profile */}
              <div
                style={{
                  transformStyle: 'preserve-3d',
                  zIndex: step === 0 ? 30 : step === 1 ? 20 : 10,
                }}
                className={`absolute top-0 right-0 h-[556px] w-[340px] lg:w-[420px] ${
                  step <= 1 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <motion.div
                  animate={{ rotateY: step >= 1 ? -180 : 0 }}
                  transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                  style={{ transformOrigin: 'left center' }}
                  className="preserve-3d relative h-full w-full"
                >
                  <div
                    className={`backface-hidden absolute inset-0 ${
                      step >= 2 ? 'pointer-events-none invisible' : 'visible'
                    }`}
                  >
                    <FrontCoverFace onOpen={() => setStep(1)} />
                  </div>
                  <div
                    className={`backface-hidden absolute inset-0 ${
                      step >= 2 ? 'pointer-events-none invisible' : 'visible'
                    }`}
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <InsideCoverLeftFace copied={copied} onCopyEmail={handleCopyEmail} />
                  </div>
                </motion.div>
              </div>

              {/* LEAF 2: Page 1 (Summary/Exp/Edu) <-> Page 2 Left (Projects) */}
              <div
                style={{
                  transformStyle: 'preserve-3d',
                  zIndex: step === 1 ? 30 : step === 2 ? 25 : 15,
                }}
                className={`absolute top-0 right-0 h-[556px] w-[340px] lg:w-[420px] ${
                  step === 1 || step === 2 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <motion.div
                  animate={{ rotateY: step >= 2 ? -180 : 0 }}
                  transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                  style={{ transformOrigin: 'left center' }}
                  className="preserve-3d relative h-full w-full"
                >
                  <div
                    className={`backface-hidden absolute inset-0 ${
                      step === 0 || step >= 3 ? 'pointer-events-none invisible' : 'visible'
                    }`}
                  >
                    <PageOneFace copied={copied} onCopyEmail={handleCopyEmail} />
                  </div>
                  <div
                    className={`backface-hidden absolute inset-0 ${
                      step >= 3 ? 'pointer-events-none invisible' : 'visible'
                    }`}
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <PageTwoProjectsFace />
                  </div>
                </motion.div>
              </div>

              {/* LEAF 3: Page 2 Right (Skills) <-> Back Cover */}
              <div
                style={{
                  transformStyle: 'preserve-3d',
                  zIndex: step >= 2 ? 30 : 10,
                }}
                className={`absolute top-0 right-0 h-[556px] w-[340px] lg:w-[420px] ${
                  step >= 2 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <motion.div
                  animate={{ rotateY: step >= 3 ? -180 : 0 }}
                  transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                  style={{ transformOrigin: 'left center' }}
                  className="preserve-3d relative h-full w-full"
                >
                  <div
                    className={`backface-hidden absolute inset-0 ${
                      step <= 1 ? 'pointer-events-none invisible' : 'visible'
                    }`}
                  >
                    <PageTwoSkillsFace />
                  </div>
                  <div
                    className={`backface-hidden absolute inset-0 ${
                      step <= 1 ? 'pointer-events-none invisible' : 'visible'
                    }`}
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <BackCoverFace />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* MOBILE SINGLE-PAGE FLIP CARD VIEW (< md) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="perspective-1600 mx-auto max-w-md antialiased md:hidden"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, rotateY: 14 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: -14 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[480px] w-full flex-col [&>*]:min-h-[480px] [&>*]:flex-1"
            >
              {step === 0 && <FrontCoverFace onOpen={() => setStep(1)} />}
              {step === 1 && (
                <PageOneFace copied={copied} onCopyEmail={handleCopyEmail} compactHeader />
              )}
              {step === 2 && (
                <div className="space-y-4">
                  <PageTwoProjectsFace />
                  <PageTwoSkillsFace />
                </div>
              )}
              {step === 3 && <BackCoverFace />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Book Navigation Controls & Close Book */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={goPrev}
            disabled={step === 0}
            aria-label="Previous resume page"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-white/90 px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-xs transition hover:border-[#059669] disabled:cursor-not-allowed disabled:opacity-40 active:scale-[0.97]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <div
            role="tablist"
            aria-label="Resume book pages"
            className="flex items-center gap-1.5 rounded-full border border-emerald-900/12 bg-white/90 p-1.5 shadow-xs"
          >
            {PAGE_LABELS.map((label, idx) => {
              const active = step === idx;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStep(idx)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-all active:scale-[0.97] ${
                    active
                      ? 'bg-[#065F46] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#065F46]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={step === 3}
            aria-label="Next resume page"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#065F46] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-40 active:scale-[0.97]"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(0)}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-emerald-50 px-4 py-2 text-xs font-semibold text-[#065F46] transition hover:bg-emerald-100 active:scale-[0.97]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close Book</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
