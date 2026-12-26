import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { profile } from '../../data/profile.js';
import { cn } from '../../lib/cn.js';
import { CONTAINER } from '../../lib/layout.js';
import AvailabilityBadge from '../ui/AvailabilityBadge.jsx';
import Button from '../ui/Button.jsx';
import CodeCard from '../ui/CodeCard.jsx';
import IconLink from '../ui/IconLink.jsx';
import Reveal from '../ui/Reveal.jsx';

function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_30%,transparent_75%)]" />
      <div className="absolute -top-48 left-1/2 size-[38rem] -translate-x-1/2 animate-aurora-1 rounded-full bg-accent/20 blur-3xl will-change-transform dark:bg-accent/25" />
      <div className="absolute top-1/3 -right-40 size-[30rem] animate-aurora-2 rounded-full bg-accent-2/15 blur-3xl will-change-transform dark:bg-accent-2/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-bg" />
    </div>
  );
}

function ProfilePhoto({ src, name }) {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-linear-to-br from-accent to-accent-2 opacity-40 blur-3xl"
      />
      <div className="rounded-[2rem] bg-linear-to-br from-accent to-accent-2 p-[2px] shadow-2xl">
        <img
          src={src}
          alt={`Portrait of ${name}`}
          width={640}
          height={640}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="aspect-square w-full rounded-[calc(2rem-2px)] bg-surface object-cover"
        />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32"
    >
      <HeroBackground />

      <div className={cn(CONTAINER, 'grid items-center gap-16 lg:grid-cols-12 lg:gap-10')}>
        <div className="lg:col-span-7">
          <Reveal>
            <AvailabilityBadge
              status={profile.availability.status}
              label={profile.availability.label}
            />
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-8 font-mono text-sm text-muted md:text-base">
              Hi, I&apos;m <span className="text-gradient font-semibold">{profile.name}</span>
              <span aria-hidden="true"> 👋</span>
            </p>
          </Reveal>

          {/* Not wrapped in <Reveal>: the H1 is the LCP element, so it must never start at opacity 0. */}
          <div className="animate-rise">
            <h1
              id="home-heading"
              className="mt-4 font-display text-h1 font-bold text-balance text-text"
            >
              {profile.headline.lead}{' '}
              <span className="text-gradient">{profile.headline.highlight}</span>
            </h1>
          </div>

          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-lg text-pretty text-muted md:text-xl">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={320} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              href="#projects"
              size="lg"
              icon={ArrowRight}
              iconClassName="group-hover:translate-x-1"
            >
              View My Projects
            </Button>
            <Button
              href="#contact"
              size="lg"
              variant="secondary"
              icon={MessageCircle}
              iconPosition="left"
            >
              Let&apos;s Talk
            </Button>
          </Reveal>

          <Reveal delay={400} className="mt-10 flex items-center gap-4">
            <span className="font-mono text-xs tracking-[0.12em] text-muted uppercase">
              Find me on
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            <ul className="flex gap-2">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <IconLink href={s.url} label={s.label} icon={s.icon} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200} className={cn('lg:col-span-5', !profile.image && 'hidden sm:block')}>
          {profile.image ? (
            <ProfilePhoto src={profile.image} name={profile.name} />
          ) : (
            <CodeCard profile={profile} />
          )}
        </Reveal>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-muted transition-colors hover:text-text md:flex"
      >
        <span className="font-mono tracking-[0.12em] uppercase">Scroll</span>
        <ChevronDown aria-hidden="true" className="size-4 animate-bounce" />
      </a>
    </section>
  );
}
