import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print relative z-10 border-t border-emerald-900/12 bg-white/85 py-10 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        {/* Monogram & Copyright */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-700/20 bg-emerald-50 font-display text-xs font-extrabold text-[#065F46]">
            {PROFILE.monogram}
          </div>
          <div className="text-xs text-[#475569]">
            <p className="font-semibold text-[#0F172A]">
              © 2026 {PROFILE.fullName}
            </p>
            <p className="font-mono text-[11px] text-[#065F46]">{PROFILE.role}</p>
          </div>
        </div>

        {/* Quick Section Links */}
        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-xs font-medium text-[#475569] transition-colors hover:text-[#065F46]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social Icons + Back to Top */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-900/15 bg-white text-[#0F172A] transition hover:border-[#059669] hover:text-[#065F46] active:scale-[0.97]"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-900/15 bg-white text-[#0F172A] transition hover:border-[#059669] hover:text-[#065F46] active:scale-[0.97]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/20 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-[#065F46] transition hover:bg-emerald-100 active:scale-[0.97]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
