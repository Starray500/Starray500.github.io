import { RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { githubUrl } from '../../data/profile.js';
import { projects } from '../../data/projects.js';
import ProjectCard from '../projects/ProjectCard.jsx';
import ProjectFilter from '../projects/ProjectFilter.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

const categories = ['All', ...new Set(projects.map((p) => p.category))];
const technologies = [...new Set(projects.flatMap((p) => p.tech))].sort((a, b) =>
  a.localeCompare(b),
);

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [tech, setTech] = useState('All');

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (category === 'All' || p.category === category) &&
          (tech === 'All' || p.tech.includes(tech)),
      ),
    [category, tech],
  );

  const reset = () => {
    setCategory('All');
    setTech('All');
  };

  const summary = [
    `Showing ${filtered.length} of ${projects.length} projects`,
    category !== 'All' && `in ${category}`,
    tech !== 'All' && `using ${tech}`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Section id="projects">
      <SectionHeading
        id="projects-heading"
        index="03"
        eyebrow="Featured projects"
        title="Selected work, built end to end."
        description="A few projects that show how I approach product thinking, architecture and polish — from the database to the last pixel."
      />

      <Reveal className="mb-8 space-y-4">
        <ProjectFilter
          categories={categories}
          category={category}
          onCategoryChange={setCategory}
          technologies={technologies}
          tech={tech}
          onTechChange={setTech}
        />
        <p aria-live="polite" className="text-sm text-muted">
          {summary}.
        </p>
      </Reveal>

      {filtered.length > 0 ? (
        // Re-keying the grid replays the entrance animation whenever the filter changes.
        <div key={`${category}-${tech}`} className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-text">
            No projects match this filter yet.
          </p>
          <p className="mt-2 text-muted">Try a different category or technology.</p>
          <Button
            variant="secondary"
            icon={RotateCcw}
            iconPosition="left"
            className="mt-6"
            onClick={reset}
          >
            Reset filters
          </Button>
        </div>
      )}

      {githubUrl && (
        <Reveal className="mt-12 text-center">
          <Button
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            icon={FaGithub}
            iconPosition="left"
          >
            See more on GitHub<span className="sr-only"> (opens in new tab)</span>
          </Button>
        </Reveal>
      )}
    </Section>
  );
}
