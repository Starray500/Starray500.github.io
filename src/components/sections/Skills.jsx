import { currentlyLearning, skillCategories } from '../../data/skills.js';
import Card from '../ui/Card.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

function SkillTile({ name, icon: Icon, brand }) {
  return (
    <li
      className="skill-tile flex items-center gap-3 rounded-xl border border-border bg-bg/50 px-3 py-2.5 transition-colors duration-200 hover:border-accent/40 hover:bg-surface-2"
      style={brand ? { '--brand': brand } : undefined}
    >
      <Icon aria-hidden="true" className="skill-icon size-5 shrink-0" />
      <span className="truncate text-sm font-medium text-text">{name}</span>
    </li>
  );
}

export default function Skills() {
  return (
    <Section id="skills" className="border-y border-border/60 bg-surface/30">
      <SectionHeading
        id="skills-heading"
        index="02"
        eyebrow="Skills"
        title="The tools I use to bring ideas to life."
        description="A modern JavaScript stack, chosen for reliability and developer speed — and a workflow built around collaboration and quality."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map(({ title, description, icon: Icon, skills }, i) => (
          <Reveal key={title} delay={(i % 2) * 100}>
            <Card interactive className="h-full p-6 md:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-accent/15 to-accent-2/15 text-accent-text ring-1 ring-accent/25">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-text">{title}</h3>
                  <p className="mt-1 text-sm text-muted">{description}</p>
                </div>
              </div>
              <ul
                aria-label={`${title} skills`}
                className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
              >
                {skills.map((skill) => (
                  <SkillTile key={skill.name} {...skill} />
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <h3 className="font-mono text-xs font-medium tracking-[0.12em] whitespace-nowrap text-muted uppercase">
          Currently learning →
        </h3>
        <ul className="flex flex-wrap gap-3">
          {currentlyLearning.map((skill) => (
            <SkillTile key={skill.name} {...skill} />
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
