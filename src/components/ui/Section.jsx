import { cn } from '../../lib/cn.js';
import { CONTAINER } from '../../lib/layout.js';

/** Page section with an id (for navigation), aria-labelledby and the shared container. */
export default function Section({ id, className, containerClassName, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn('relative py-20 md:py-28', className)}
    >
      <div className={cn(CONTAINER, containerClassName)}>{children}</div>
    </section>
  );
}
