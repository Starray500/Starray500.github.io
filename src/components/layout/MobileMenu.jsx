import { Download, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { navigation } from '../../data/navigation.js';
import { profile } from '../../data/profile.js';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll.js';
import { cn } from '../../lib/cn.js';
import Button from '../ui/Button.jsx';
import IconLink from '../ui/IconLink.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import Logo from './Logo.jsx';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileMenu({ open, onClose, active, returnFocusRef }) {
  const panelRef = useRef(null);
  const restoreFocus = useRef(true);
  useLockBodyScroll(open);

  // Focus management: move focus in, trap Tab, close on Escape, restore focus on close.
  useEffect(() => {
    if (!open) return undefined;
    const panel = panelRef.current;
    const returnTo = returnFocusRef.current;
    restoreFocus.current = true;
    panel.querySelector(FOCUSABLE)?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = [...panel.querySelectorAll(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (restoreFocus.current) returnTo?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  // Close automatically when the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return undefined;
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (event) => event.matches && onClose();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [open, onClose]);

  // Following a link: let the browser move focus/scroll to the section instead of the menu button.
  const navigate = () => {
    restoreFocus.current = false;
    onClose();
  };

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
      className={cn(
        'fixed inset-0 z-[60] overflow-hidden lg:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-bg/70 backdrop-blur-sm transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={cn(
          'absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto border-l border-border bg-surface shadow-2xl transition-transform duration-300 ease-out-expo',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo onClick={navigate} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-text transition-colors hover:border-accent/60"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="px-5 pt-6">
          <ul className="space-y-1">
            {navigation.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={navigate}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'flex min-h-12 items-center gap-4 rounded-xl px-4 font-display text-xl font-medium transition-colors',
                    active === item.id
                      ? 'bg-accent/10 text-text'
                      : 'text-muted hover:bg-surface-2 hover:text-text',
                  )}
                >
                  <span className="font-mono text-xs text-accent-text">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto space-y-6 p-5">
          {profile.cvUrl && (
            <Button
              href={profile.cvUrl}
              download
              icon={Download}
              size="lg"
              className="w-full"
              onClick={navigate}
            >
              Download CV
            </Button>
          )}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {profile.socials.map((s) => (
                <IconLink key={s.label} href={s.url} label={s.label} icon={s.icon} />
              ))}
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
