/**
 * Work history, newest first.
 * type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance' | 'Personal Project' | 'Learning'
 * Dates are 'YYYY-MM'. Use end: null for a current role ("Present").
 * Leave start empty ('') to hide the dates for an entry.
 * duration is optional: it replaces the length worked out from the dates (useful for short projects).
 * achievements and tech are optional: empty lists are not shown.
 */
export const experience = [
  {
    id: 'shipd',
    role: 'AI Training Contributor',
    company: 'Shipd by Datacurve',
    companyUrl: 'https://shipd.ai',
    type: 'Contract',
    start: '2025-04',
    end: null,
    location: 'Remote',
    summary:
      'Contributor on Shipd, the platform where Datacurve works with engineers to build training data for frontier AI models in software engineering and data science.',
    responsibilities: [
      'Solve real software engineering challenges ("quests") that become training data for AI models.',
      'Submit solutions that meet strict review standards for correctness and code quality.',
    ],
    achievements: [],
    tech: [],
  },
  {
    id: 'mercor',
    role: 'AI Training Contributor',
    company: 'Mercor',
    companyUrl: 'https://www.mercor.com',
    type: 'Contract',
    start: '2026-12',
    end: '2026-12',
    duration: '1 week',
    location: 'Remote',
    summary:
      'Worked on a week-long AI training project through Mercor, which connects skilled professionals with leading AI labs to train and evaluate AI models.',
    responsibilities: [
      'Create and review high-quality data that helps AI models give more accurate, useful answers.',
      'Follow detailed project guidelines and quality standards on every task.',
    ],
    achievements: [],
    tech: [],
  },
];
