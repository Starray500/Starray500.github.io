import { CircleAlert } from 'lucide-react';
import { cn } from '../../lib/cn.js';

/** Labelled input/textarea with error + hint wired up via aria-describedby. */
export default function FormField({
  label,
  name,
  as: Tag = 'input',
  error,
  hint,
  required,
  className,
  ...props
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-text">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-accent-text">
            *
          </span>
        )}
      </label>
      <Tag
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={cn(
          'block w-full rounded-xl border bg-bg/60 px-4 py-3 text-base text-text transition-[border-color,box-shadow] duration-200 placeholder:text-muted/70 focus:ring-4 focus:outline-none',
          error
            ? 'border-danger focus:border-danger focus:ring-danger/15'
            : 'border-border hover:border-muted/50 focus:border-accent focus:ring-accent/15',
          Tag === 'textarea' && 'min-h-40 resize-y',
        )}
        {...props}
      />
      {(error || hint) && (
        <div className="mt-2 flex items-start justify-between gap-4 text-sm">
          {error ? (
            <p id={errorId} className="flex items-center gap-1.5 text-danger">
              <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
              {error}
            </p>
          ) : (
            <span />
          )}
          {hint && (
            <p id={hintId} className="shrink-0 text-muted tabular-nums">
              {hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
