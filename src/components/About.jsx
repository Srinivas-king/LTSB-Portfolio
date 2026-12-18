import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolioData';

const HIGHLIGHT_PILLS = ["B.Tech IT '26", '8-Month Internship', 'Full-Stack Dev'];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 relative overflow-hidden bg-gradient-to-b from-[#F0FDF4]/55 via-white/25 to-[#F0FDF4]/35 py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="mb-10 flex flex-col gap-3"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-50/80 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#065F46]">
            PROFILE
          </span>
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            About &amp; Background
          </h2>
        </motion.div>

        {/* 2-Column Frosted Glass Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Avatar Card + Highlight Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-6">
              <div className="relative flex aspect-[4/4.2] w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald-600/15 bg-gradient-to-b from-white via-[#F0FDF4] to-[#DCFCE7]">
                <img
                  src="/images/hero-avatar.png"
                  alt="Likki Thirumala Srinivas Babu"
                  loading="lazy"
                  className="avatar-card-mask h-[104%] w-[142%] max-w-none object-cover object-center"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-emerald-900/10 bg-white/90 px-3.5 py-2 backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#0F172A]">
                    <MapPin className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                    <span>Vijayawada, AP</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#065F46]">
                    <Sparkles className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
                    {PROFILE.monogram}
                  </span>
                </div>
              </div>

              {/* Highlight Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {HIGHLIGHT_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-emerald-600/20 bg-emerald-50/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#065F46]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Summary + Experience Card + Education Timeline */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Tight 3-Line Summary */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', stiffness: 280, damping: 26, delay: 0.05 }}
              className="glass-panel rounded-3xl p-6 sm:p-7"
            >
              <p className="text-[15px] leading-relaxed text-[#475569] sm:text-base">
                {PROFILE.summary}
              </p>
            </motion.div>

            {/* Experience Card */}
            {EXPERIENCE.map((exp) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring', stiffness: 280, damping: 26, delay: 0.1 }}
                className="glass-panel rounded-3xl p-6 sm:p-7"
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-600/20 bg-emerald-50 text-[#059669]">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-normal text-[#0F172A]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[#065F46]">{exp.company}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <span className="rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-[#065F46]">
                      {exp.period}
                    </span>
                    <span className="font-mono text-[10.5px] font-medium text-[#059669]">
                      {exp.durationBadge} · {exp.periodNumeric}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm leading-relaxed text-[#475569]">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', stiffness: 280, damping: 26, delay: 0.14 }}
              className="glass-panel rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-5 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-600/20 bg-emerald-50 text-[#059669]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold tracking-normal text-[#0F172A]">
                  Education Timeline
                </h3>
              </div>

              <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-emerald-600/25">
                {EDUCATION.map((edu, idx) => (
                  <div key={edu.degree} className="relative">
                    <span
                      className={`absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white shadow-xs ${
                        idx === 0 ? 'bg-[#059669]' : 'bg-[#10B981]'
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-[#0F172A] sm:text-[15px]">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-[11px] font-semibold text-[#065F46]">
                        {edu.period} • {edu.score}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
