import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';

export default function Navbar() {
  const [activeId, setActiveId] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveId('#contact');
        return;
      }

      let currentId = '#home';
      for (const item of NAV_LINKS) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) {
          currentId = item.href;
        }
      }
      setActiveId(currentId);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-emerald-900/15 bg-white/88 shadow-[0_14px_34px_-14px_rgba(6,95,70,0.14)] backdrop-blur-xl'
            : 'border-emerald-900/10 bg-white/75 shadow-[0_10px_28px_-14px_rgba(6,95,70,0.08)] backdrop-blur-lg'
        }`}
      >
        {/* Left: Monogram */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          aria-label="LTSB Home"
          className="group flex items-center focus:outline-none"
        >
          <div className="flex h-9 items-center justify-center rounded-xl border border-emerald-700/20 bg-gradient-to-br from-emerald-50 to-white px-2.5 font-display text-sm font-extrabold tracking-tight text-[#065F46] shadow-xs transition-transform group-hover:scale-105">
            {PROFILE.monogram}
          </div>
        </a>

        {/* Center: Desktop Nav Links */}
        <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative whitespace-nowrap rounded-xl px-2 py-1.5 text-xs font-medium transition-colors lg:px-3 lg:text-[13px] ${
                    isActive
                      ? 'text-[#065F46]'
                      : 'text-[#475569] hover:bg-emerald-50/70 hover:text-[#0F172A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-emerald-600/15 bg-emerald-50/90"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Resume Book CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <a
            href="#resume"
            onClick={(e) => handleLinkClick(e, '#resume')}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#065F46] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#059669] active:scale-[0.97] sm:gap-2 sm:px-4 sm:text-[13px]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume Book</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-900/15 bg-white/80 text-[#0F172A] transition active:scale-[0.97] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-emerald-900/15 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-emerald-50 text-[#065F46] border border-emerald-600/20'
                          : 'text-[#475569] hover:bg-emerald-50/60 hover:text-[#0F172A]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
