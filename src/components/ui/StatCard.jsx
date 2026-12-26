import { useCountUp } from '../../hooks/useCountUp.js';
import { useInView } from '../../hooks/useInView.js';

/** One stat inside a <dl>. The animated number is hidden from screen readers; the final value is not. */
export default function StatCard({ value, suffix = '', label }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  const count = useCountUp(value, { start: inView });

  return (
    <div
      ref={ref}
      className="flex flex-col-reverse rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent/40"
    >
      <dt className="mt-1 text-sm text-muted">{label}</dt>
      <dd className="font-display text-3xl font-bold tracking-tight text-text tabular-nums sm:text-4xl">
        <span aria-hidden="true">
          {count}
          <span className="text-gradient">{suffix}</span>
        </span>
        <span className="sr-only">
          {value}
          {suffix}
        </span>
      </dd>
    </div>
  );
}
