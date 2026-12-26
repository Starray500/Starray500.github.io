import { cn } from '../../lib/cn.js';

export default function Card({
  as: Tag = 'div',
  interactive = false,
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        'rounded-2xl border border-border bg-surface',
        interactive && 'card-interactive',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
