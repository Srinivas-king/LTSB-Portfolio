/**
 * Smoothly scrolls to a target section while accounting for the fixed floating navbar.
 * Measures <header nav> directly so mobile dropdown state never skews the offset.
 */
export function scrollToSection(href) {
  if (!href) return;

  if (href === '#home' || href === '#top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const target = document.querySelector(href);
  if (!target) return;

  const headerNav = document.querySelector('header nav');
  const navBottom = headerNav ? headerNav.getBoundingClientRect().bottom : 80;
  const offset = Math.max(84, Math.ceil(navBottom + 12));
  const targetY = target.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top: Math.max(0, targetY),
    behavior: 'smooth',
  });
}
