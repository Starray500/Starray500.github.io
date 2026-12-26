import { Check, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';
import ExternalButton from '../ui/ExternalButton.jsx';
import ProjectImage from './ProjectImage.jsx';

// Cursor-following spotlight: store the pointer position as CSS variables on the card.
const trackPointer = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
};

export default function ProjectCard({ project, style }) {
  const headingId = `project-${project.id}-title`;

  return (
    <Card
      as="article"
      interactive
      aria-labelledby={headingId}
      onPointerMove={trackPointer}
      style={style}
      className="spotlight group flex animate-card-in flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <ProjectImage project={project} />
        <Badge tone="glass" className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4">
          {project.category}
        </Badge>
      </div>

      <div className="relative z-[2] flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-xs tracking-[0.1em] text-accent-text uppercase">
          {project.tagline}
        </p>
        <h3
          id={headingId}
          className="mt-2 font-display text-2xl font-semibold tracking-tight text-text"
        >
          {project.title}
        </h3>
        <p className="mt-3 text-pretty text-muted">{project.summary}</p>

        <h4 className="mt-6 text-sm font-semibold text-text">Key features</h4>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2 text-sm text-muted">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
              {feature}
            </li>
          ))}
        </ul>

        <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <ExternalButton
            href={project.liveUrl}
            label="Live Demo"
            srContext={project.title}
            size="sm"
            icon={ExternalLink}
          />
          <ExternalButton
            href={project.repoUrl}
            label="GitHub"
            srContext={project.title}
            size="sm"
            variant="secondary"
            icon={FaGithub}
            iconPosition="left"
          />
        </div>
      </div>
    </Card>
  );
}
