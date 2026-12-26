import { profile } from '../../data/profile.js';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import StatCard from '../ui/StatCard.jsx';

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        id="about-heading"
        index="01"
        eyebrow="About me"
        title="Turning complex problems into simple, reliable software."
      />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="space-y-5 text-lg leading-relaxed text-pretty text-muted">
            {profile.bio.map((paragraph, i) => (
              <Reveal as="p" key={i} delay={i * 80}>
                {paragraph}
              </Reveal>
            ))}
          </div>

          <Reveal delay={240} className="mt-10 rounded-2xl border border-border bg-surface/60 p-6">
            <h3 className="font-display text-lg font-semibold text-text">Where I&apos;m headed</h3>
            <p className="mt-2 text-muted">{profile.goals}</p>
            <ul aria-label="Professional interests" className="mt-5 flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <li key={interest}>
                  <Badge tone="accent" className="px-3 py-1 text-sm">
                    {interest}
                  </Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <Reveal as="dl" className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-3 lg:grid-cols-3">
            {profile.stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </Reveal>

          <Reveal delay={120}>
            <Card className="p-6">
              <h3 className="font-display text-lg font-semibold text-text">How I work</h3>
              <ul className="mt-5 space-y-5">
                {profile.principles.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-text ring-1 ring-accent/20">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <p className="font-medium text-text">{title}</p>
                      <p className="mt-0.5 text-sm text-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
