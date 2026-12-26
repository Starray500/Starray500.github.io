import { ArrowUp } from 'lucide-react';
import { useScrolledPast } from '../../hooks/useScrolledPast.js';
import { cn } from '../../lib/cn.js';

export default function BackToTop() {
  const visible = useScrolledPast(600);

  return (
    <a
      href="#home"
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        'fixed right-5 bottom-5 z-40 inline-flex size-12 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-2 text-white shadow-lg shadow-accent/30 transition-all duration-300 hover:-translate-y-1 sm:right-6 sm:bottom-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <ArrowUp aria-hidden="true" className="size-5" />
    </a>
  );
}
