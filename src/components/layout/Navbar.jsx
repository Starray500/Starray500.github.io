import { Download, Menu } from 'lucide-react';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { navigation } from '../../data/navigation.js';
import { profile } from '../../data/profile.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import { useScrolledPast } from '../../hooks/useScrolledPast.js';
import { cn } from '../../lib/cn.js';
import { CONTAINER } from '../../lib/layout.js';
import Button from '../ui/Button.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import Logo from './Logo.jsx';
import MobileMenu from './MobileMenu.jsx';

const sectionIds = navigation.map((item) => item.id);

export default function Navbar() {
  const scrolled = useScrolledPast(16);
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const linkRefs = useRef({});
  const [indicator, setIndicator] = useState(null);

  // Slide the pill indicator under the active link.
  useLayoutEffect(() => {
    const update = () => {
      const el = linkRefs.current[active];
      setIndicator(el && el.offsetWidth ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    update();
    document.fonts?.ready.then(update);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [active]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled
            ? 'border-border/80 bg-bg/75 backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className={cn(CONTAINER, 'flex h-16 items-center justify-between gap-4 md:h-18')}>
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="relative flex items-center gap-1 rounded-full border border-border bg-surface/60 p-1 backdrop-blur">
              {indicator && (
                <li
                  aria-hidden="true"
                  className="absolute inset-y-1 left-0 rounded-full bg-accent/12 ring-1 ring-accent/30 transition-all duration-300 ease-out-expo"
                  style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
                />
              )}
              {navigation.map((item) => (
                <li
                  key={item.id}
                  // Measure the <li>: it is positioned, so the <a>'s offsetLeft would always be 0.
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  className="relative"
                >
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={cn(
                      'block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
                      active === item.id ? 'text-text' : 'text-muted hover:text-text',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            {/* Visibility lives on a wrapper so it can't conflict with the Button's own display class.
                No cvUrl, no button. */}
            {profile.cvUrl && (
              <div className="hidden sm:block">
                <Button
                  href={profile.cvUrl}
                  download
                  size="sm"
                  icon={Download}
                  iconClassName="group-hover:translate-y-0.5"
                >
                  Download CV
                </Button>
              </div>
            )}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-surface text-text transition-colors hover:border-accent/60 lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap this fixed overlay. */}
      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        active={active}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
