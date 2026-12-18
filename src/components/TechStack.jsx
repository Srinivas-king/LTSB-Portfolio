import { motion } from 'framer-motion';

function TechIcon({ id }) {
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" aria-hidden="true">
          <rect width="40" height="40" rx="5" fill="#F7DF1E" />
          <path
            d="M10.8 17.5c0 1.1-.6 1.7-1.7 1.7-.7 0-1.2-.3-1.5-.8l1-.6c.2.3.4.5.7.5.3 0 .5-.2.5-.7v-4.2h1v4.1zm3.4 1.7c-1 0-1.8-.4-2.2-1.1l1-.6c.3.4.6.7 1.2.7.5 0 .9-.2.9-.6 0-.4-.3-.6-1-.9l-.4-.2c-1-.4-1.6-1-1.6-2 0-1 .8-1.7 1.9-1.7.8 0 1.4.3 1.8 1l-.9.6c-.2-.4-.5-.5-.9-.5s-.7.2-.7.5c0 .4.2.5.9.8l.4.2c1.1.5 1.8 1 1.8 2.1 0 1.1-.9 1.7-2.2 1.7z"
            fill="#0F172A"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" aria-hidden="true">
          <rect width="40" height="40" rx="5" fill="#3178C6" />
          <path
            d="M6.5 13h4.8v1.2H9.6v5H8.2v-5H6.5V13zm7.8 6.3c-1.1 0-1.9-.4-2.3-1l1-.7c.3.4.7.7 1.3.7.5 0 .9-.2.9-.6 0-.4-.3-.5-1-.8l-.4-.2c-1-.4-1.6-.9-1.6-1.9s.8-1.7 1.9-1.7c.8 0 1.4.3 1.8.9l-.9.6c-.2-.3-.5-.5-.9-.5s-.6.2-.6.5.2.5.8.7l.4.2c1.2.4 1.8.9 1.8 2 0 1.1-.9 1.8-2.2 1.8z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" aria-hidden="true">
          <path
            d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v1.6h3.2v.5H7.2S5 6.3 5 9.7c0 3.3 1.9 3.2 1.9 3.2h1.1v-1.6s-.1-1.9 1.9-1.9h3.1s1.8 0 1.8-1.7V4.8S15.1 3 11.9 3zm-1.6 1.1a.6.6 0 110 1.2.6.6 0 010-1.2z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-1.6H12v-.5h4.8s2.2.3 2.2-3.1c0-3.3-1.9-3.2-1.9-3.2H16v1.6s.1 1.9-1.9 1.9H11s-1.8 0-1.8 1.7v2.9S8.9 21 12.1 21zm1.6-1.1a.6.6 0 110-1.2.6.6 0 010 1.2z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="2.1" fill="#06B6D4" />
          <ellipse cx="20" cy="20" rx="9" ry="3.6" stroke="#06B6D4" strokeWidth="1.4" />
          <ellipse
            cx="20"
            cy="20"
            rx="9"
            ry="3.6"
            stroke="#06B6D4"
            strokeWidth="1.4"
            transform="rotate(60 20 20)"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="9"
            ry="3.6"
            stroke="#06B6D4"
            strokeWidth="1.4"
            transform="rotate(120 20 20)"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" aria-hidden="true">
          <path
            d="M20 10c-4.5 0-7 2.2-8.3 3.7 1.7-2.2 3.7-3 6.3-2.5.8.3 1.8 1.2 2.8 2.2 1.7 1.7 3.5 3.7 7.7 3.7 4.5 0 7-2.2 8.3-3.7-1.7 2.2-3.7 3-6.3 2.5-.8-.3-1.8-1.2-2.8-2.2-1.7-1.7-3.5-3.7-7.7-3.7z"
            fill="#0EA5E9"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" aria-hidden="true">
          <path
            d="M20 10l8 4.6v9.8l-8 4.6-8-4.6V14.6l8-4.6z"
            fill="#16A34A"
            fillOpacity="0.16"
            stroke="#16A34A"
            strokeWidth="1.6"
          />
          <text
            x="20"
            y="20"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fill="#15803D"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" aria-hidden="true">
          <rect width="40" height="40" rx="5" fill="#0F172A" />
          <text
            x="20"
            y="22"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#FFFFFF"
            fontFamily="monospace"
          >
            ex
          </text>
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M18 10h4M19 10v5.2L14.8 32.5A2 2 0 0016.6 34.3h8.8a2 2 0 001.8-2.8L26 18.2V10"
            stroke="#0F172A"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M17.5 28.5h9" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" fill="none" aria-hidden="true">
          <ellipse cx="20" cy="10" rx="7" ry="2.6" stroke="#00758F" strokeWidth="1.7" />
          <path d="M10 10v11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-11" stroke="#00758F" strokeWidth="1.7" />
          <path d="M10 16c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" stroke="#F29111" strokeWidth="1.5" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" fill="none" aria-hidden="true">
          <ellipse cx="20" cy="10" rx="7" ry="2.6" stroke="#336791" strokeWidth="1.7" />
          <path d="M10 10v11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-11" stroke="#336791" strokeWidth="1.7" />
          <path d="M10 16c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" stroke="#336791" strokeWidth="1.4" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M20 10l8 4.6v9.8l-8 4.6-8-4.6V14.6l8-4.6z"
            fill="#F05032"
            fillOpacity="0.14"
            stroke="#F05032"
            strokeWidth="1.6"
          />
          <circle cx="10" cy="10" r="1.4" fill="#F05032" />
          <circle cx="14.5" cy="14.5" r="1.4" fill="#F05032" />
          <circle cx="10" cy="15.2" r="1.4" fill="#F05032" />
          <path d="M10 11.4v2.4M11 10.8l2.6 2.6" stroke="#F05032" strokeWidth="1.4" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 40 40" className="h-5 w-5" fill="#0F172A" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20 4C12.96 4 8 8.96 8 16c0 3.54 1.07 6.79 2.88 9.5l1.12-1.12C12.07 21.79 13 20.43 13 19c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 3.31 2.69 6 6 6h1v3l3-3h4l3 3v-3h1c2.76 0 5-2.24 5-5s-2.24-5-5-5z"
          />
        </svg>
      );
    default:
      return null;
  }
}

const STACK_ITEMS = [
  { id: 'javascript', name: 'JavaScript' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'python', name: 'Python' },
  { id: 'react', name: 'React.js' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'express', name: 'Express.js' },
  { id: 'flask', name: 'Flask' },
  { id: 'mysql', name: 'MySQL' },
  { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'git', name: 'Git' },
  { id: 'github', name: 'GitHub' },
];

export default function TechStack() {
  const duplicated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <section
      id="stack"
      className="scroll-mt-24 relative overflow-hidden bg-gradient-to-b from-transparent via-[#F0FDF4]/55 to-transparent py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="mb-8 flex items-center justify-start"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-50/80 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#065F46]">
            TECHNICAL STACK
          </span>
        </motion.div>
      </div>

      {/* Seamless Right-to-Left Infinite Marquee with Edge Fade Masks */}
      <div className="marquee-wrapper marquee-mask relative w-full overflow-hidden py-4">
        <div className="animate-marquee flex items-center gap-4">
          {duplicated.map((tech, index) => (
            <div
              key={`${tech.id}-${index}`}
              className="group flex shrink-0 items-center gap-3 rounded-2xl border border-emerald-900/12 bg-white/85 px-5 py-3.5 shadow-[0_12px_28px_-14px_rgba(6,95,70,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:shadow-[0_16px_34px_-12px_rgba(16,185,129,0.28)]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-900/10 bg-[#F0FDF4]/80 transition-colors group-hover:bg-emerald-50">
                <TechIcon id={tech.id} />
              </div>
              <span className="font-mono text-sm font-semibold text-[#0F172A] transition-colors group-hover:text-[#065F46]">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
