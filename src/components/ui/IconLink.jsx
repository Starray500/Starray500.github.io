import { cn } from '../../lib/cn.js';

/** Icon-only link with an accessible name. External links open in a new tab. */
export default function IconLink({ href, label, icon: Icon, className }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      aria-label={external ? `${label} (opens in new tab)` : label}
      title={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={cn(
        'inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-text',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-[18px]" />
    </a>
  );
}
