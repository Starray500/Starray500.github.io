import { MapPin, Trophy } from 'lucide-react';
import { experience } from '../../data/experience.js';
import { formatDuration, formatYearMonth } from '../../lib/date.js';
import { cn } from '../../lib/cn.js';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

function DateRange({ start, end }) {
  if (start === end) return <time dateTime={start}>{formatYearMonth(start)}</time>;
  return (
    <>
      <time dateTime={start}>{formatYearMonth(start)}</time>
      {' – '}
      {end ? <time dateTime={end}>{formatYearMonth(end)}</time> : 'Present'}
    </>
  );
}

// The date column only appears once at least one entry has dates.
const hasDates = experience.some((item) => item.start);

function TimelineItem({ item, isCurrent }) {
  return (
    <Reveal
      as="li"
      className={cn(
        'relative grid gap-3 pl-8 sm:pl-10',
        hasDates && 'lg:grid-cols-[13rem_1fr] lg:gap-12 lg:pl-0',
      )}
    >
      {/* Dot on the timeline */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-0 grid size-[15px] place-items-center rounded-full border-2',
          hasDates ? 'top-1.5 lg:top-7 lg:left-[calc(13rem+1.5rem-7.5px)]' : 'top-7',
          isCurrent
            ? 'border-accent bg-accent shadow-[0_0_0_5px] shadow-accent/20'
            : 'border-border bg-bg',
        )}
      />

      {/* Meta column (left out when the entry has no dates) */}
      {item.start && (
        <div className="lg:pt-6 lg:text-right">
          <p className="font-mono text-sm font-medium text-text">
            <DateRange start={item.start} end={item.end} />
          </p>
          <p className="mt-1 text-sm text-muted">
            {item.duration ?? formatDuration(item.start, item.end)}
          </p>
        </div>
      )}

      <Card interactive className={cn('p-5 sm:p-6 md:p-7', hasDates && 'lg:col-start-2')}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-text">{item.role}</h3>
            <p className="mt-1 text-muted">
              {item.companyUrl ? (
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent-text hover:underline"
                >
                  {item.company}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : (
                <span className="font-medium text-text">{item.company}</span>
              )}
              <span aria-hidden="true"> · </span>
              <span className="inline-flex items-center gap-1">
                <MapPin aria-hidden="true" className="size-3.5" />
                {item.location}
              </span>
            </p>
          </div>
          <Badge tone={isCurrent ? 'success' : 'accent'}>{item.type}</Badge>
        </div>

        <p className="mt-4 text-pretty text-muted">{item.summary}</p>

        <ul className="mt-4 space-y-2">
          {item.responsibilities.map((r) => (
            <li key={r} className="flex gap-3 text-sm text-muted">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-text"
              />
              {r}
            </li>
          ))}
        </ul>

        {item.achievements.length > 0 && (
          <div className="mt-5 rounded-xl border border-accent/20 bg-accent/5 p-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-text">
              <Trophy aria-hidden="true" className="size-4 text-accent-text" />
              Key achievements
            </h4>
            <ul className="mt-2 space-y-1.5">
              {item.achievements.map((a) => (
                <li key={a} className="text-sm text-muted">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        )}

        {item.tech.length > 0 && (
          <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
            {item.tech.map((t) => (
              <li key={t}>
                <Badge>{t}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <Section id="experience" className="border-y border-border/60 bg-surface/30">
      <SectionHeading
        id="experience-heading"
        index="04"
        eyebrow="Experience"
        title="Where I've been working."
        description="Contract work on AI training platforms, helping to build the data that trains and tests AI models."
      />

      <ol
        className={cn(
          'relative space-y-10 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-linear-to-b before:from-accent before:via-border before:to-transparent',
          hasDates && 'lg:before:left-[calc(13rem+1.5rem)]',
        )}
      >
        {experience.map((item, i) => (
          <TimelineItem
            key={item.id}
            item={item}
            isCurrent={i === 0 && Boolean(item.start) && !item.end}
          />
        ))}
      </ol>
    </Section>
  );
}
