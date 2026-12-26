import { useInView } from '../../hooks/useInView.js';
import { cn } from '../../lib/cn.js';

/** Fades and slides its children up once they enter the viewport. */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className,
  style,
  children,
  ...props
}) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={cn('reveal', inView && 'is-visible', className)}
      style={delay ? { '--reveal-delay': `${delay}ms`, ...style } : style}
      {...props}
    >
      {children}
    </Tag>
  );
}
