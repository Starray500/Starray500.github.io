import { cn } from '../../lib/cn.js';

const styles = {
  available: { wrap: 'border-success/25 bg-success/10', dot: 'bg-success' },
  limited: { wrap: 'border-amber-500/25 bg-amber-500/10', dot: 'bg-amber-500' },
  unavailable: { wrap: 'border-border bg-surface-2', dot: 'bg-muted' },
};

export default function AvailabilityBadge({ status = 'available', label, className }) {
  const style = styles[status] ?? styles.available;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-sm font-medium text-text',
        style.wrap,
        className,
      )}
    >
      <span aria-hidden="true" className="relative flex size-2.5">
        {status === 'available' && (
          <span
            className={cn(
              'absolute inline-flex size-full animate-ping rounded-full opacity-60',
              style.dot,
            )}
          />
        )}
        <span className={cn('relative inline-flex size-2.5 rounded-full', style.dot)} />
      </span>
      {label}
    </span>
  );
}
