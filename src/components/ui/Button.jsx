import { cn } from '../../lib/cn.js';

const base =
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-60 aria-disabled:cursor-not-allowed aria-disabled:opacity-50';

const variants = {
  primary:
    'bg-linear-to-r from-accent to-accent-2 text-white shadow-lg shadow-accent/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/35 aria-disabled:hover:translate-y-0',
  secondary:
    'border border-border bg-surface text-text hover:border-accent/60 hover:bg-surface-2 aria-disabled:hover:border-border aria-disabled:hover:bg-surface',
  ghost: 'text-muted hover:bg-surface-2 hover:text-text',
};

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

/**
 * Renders an <a> when `href` is given, otherwise a <button>.
 * `icon` is a component; `iconClassName` lets callers add a hover nudge, etc.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  iconClassName,
  className,
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const icon = Icon && (
    <Icon
      aria-hidden="true"
      className={cn('size-4 shrink-0 transition-transform duration-200', iconClassName)}
    />
  );
  const content = (
    <>
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
