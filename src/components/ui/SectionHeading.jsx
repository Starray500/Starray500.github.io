import { cn } from '../../lib/cn.js';
import Reveal from './Reveal.jsx';

/** Mono eyebrow ("01 — About"), H2 and optional lead paragraph. */
export default function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}) {
  return (
    <Reveal
      className={cn(
        'mb-12 max-w-2xl md:mb-16',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <p
        className={cn(
          'mb-4 flex items-center gap-3 font-mono text-[0.8125rem] font-medium tracking-[0.12em] text-accent-text uppercase',
          align === 'center' && 'justify-center',
        )}
      >
        <span aria-hidden="true">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-accent to-accent-2" />
        {eyebrow}
      </p>
      <h2 id={id} className="font-display text-h2 font-bold text-balance text-text">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-pretty text-muted">{description}</p>}
    </Reveal>
  );
}
