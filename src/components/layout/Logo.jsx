import { profile } from '../../data/profile.js';
import { cn } from '../../lib/cn.js';

export default function Logo({ showName = true, className, onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className={cn('group flex items-center gap-2.5 rounded-xl', className)}
    >
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-accent to-accent-2 font-display text-sm font-bold text-white shadow-lg shadow-accent/30 transition-transform duration-300 group-hover:-rotate-6"
      >
        {profile.initials}
      </span>
      {/* Accessible name comes from the visible text, plus a screen-reader-only hint. */}
      <span
        className={cn(
          'font-display text-base font-semibold tracking-tight whitespace-nowrap text-text',
          !showName && 'sr-only',
        )}
      >
        {profile.name}
      </span>
      <span className="sr-only">, back to top</span>
    </a>
  );
}
