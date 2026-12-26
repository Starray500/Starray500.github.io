import { ArrowUp } from 'lucide-react';
import { footerNavigation } from '../../data/navigation.js';
import { profile } from '../../data/profile.js';
import { cn } from '../../lib/cn.js';
import { CONTAINER } from '../../lib/layout.js';
import IconLink from '../ui/IconLink.jsx';
import Logo from './Logo.jsx';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface/40">
      <div className={cn(CONTAINER, 'py-14')}>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-muted">{profile.tagline}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.12em] text-muted uppercase">
              Navigate
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {footerNavigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.12em] text-muted uppercase">
              Connect
            </h2>
            <div className="flex gap-2">
              {profile.socials.map((s) => (
                <IconLink key={s.label} href={s.url} label={s.label} icon={s.icon} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            © {YEAR} {profile.name}. Designed &amp; built with React and Tailwind CSS.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-lg font-medium transition-colors hover:text-text"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
