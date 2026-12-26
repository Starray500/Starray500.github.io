import { cn } from '../../lib/cn.js';

const tones = {
  neutral: 'border-border bg-surface-2 text-muted',
  accent: 'border-accent/30 bg-accent/10 text-accent-text',
  success: 'border-success/30 bg-success/10 text-success',
  glass: 'border-white/25 bg-black/35 text-white backdrop-blur-md',
};

export default function Badge({ as: Tag = 'span', tone = 'neutral', className, children }) {
  return (
    <Tag
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
