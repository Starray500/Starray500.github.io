import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn.js';

export default function ProjectFilter({
  categories,
  category,
  onCategoryChange,
  technologies,
  tech,
  onTechChange,
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const selected = category === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={selected}
              onClick={() => onCategoryChange(c)}
              className={cn(
                'h-10 rounded-full border px-4 text-sm font-medium transition-all duration-200',
                selected
                  ? 'border-transparent bg-linear-to-r from-accent to-accent-2 text-white shadow-md shadow-accent/25'
                  : 'border-border bg-surface text-muted hover:border-accent/50 hover:text-text',
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor="tech-filter" className="text-sm text-muted">
          Technology
        </label>
        <div className="relative">
          <select
            id="tech-filter"
            value={tech}
            onChange={(e) => onTechChange(e.target.value)}
            className="h-10 appearance-none rounded-xl border border-border bg-surface py-0 pr-10 pl-4 text-sm text-text transition-colors hover:border-accent/50 focus:border-accent focus:ring-4 focus:ring-accent/15 focus:outline-none"
          >
            <option value="All">All technologies</option>
            {technologies.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
          />
        </div>
      </div>
    </div>
  );
}
