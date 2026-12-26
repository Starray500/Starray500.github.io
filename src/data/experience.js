/**
 * Work history, newest first.
 * type: 'Full-time' | 'Part-time' | 'Internship' | 'Freelance' | 'Personal Project' | 'Learning'
 * Dates are 'YYYY-MM'. Use end: null for a current role ("Present").
 *
 * No professional experience yet? Use 'Personal Project' or 'Learning' entries instead —
 * e.g. self-directed training, open-source contributions or volunteer builds.
 */
// TODO: replace every entry below with your own experience
export const experience = [
  {
    id: 'current-role',
    role: 'Software Engineer',
    company: 'Company Name',
    companyUrl: '',
    type: 'Full-time',
    start: '2024-03',
    end: null,
    location: 'Remote',
    summary:
      'Building and scaling customer-facing features for a SaaS platform used by thousands of businesses.',
    responsibilities: [
      'Ship full-stack features with React, Node.js and PostgreSQL, from design through to production.',
      'Design REST APIs and database schemas with performance and maintainability in mind.',
      'Review pull requests and mentor junior developers on testing and code quality.',
    ],
    achievements: [
      'Cut average page load time by 40% through code-splitting and query optimisation.',
      'Led the migration of a legacy module to a modern React architecture with zero downtime.',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'freelance',
    role: 'Freelance Full-Stack Developer',
    company: 'Self-employed',
    companyUrl: '',
    type: 'Freelance',
    start: '2022-07',
    end: '2024-02',
    location: 'Remote',
    summary:
      'Designed and built websites and web apps for small businesses, startups and non-profits.',
    responsibilities: [
      'Turned client goals into scoped, estimated plans and delivered in weekly iterations.',
      'Built responsive React frontends and Node.js/Express backends with MongoDB.',
      'Handled deployment, domains, analytics and ongoing maintenance.',
    ],
    achievements: [
      'Delivered 10+ projects on time and on budget, with a 5-star average client rating.',
    ],
    tech: ['React', 'Express', 'MongoDB', 'Figma'],
  },
  {
    id: 'internship',
    role: 'Software Engineering Intern',
    company: 'Company Name',
    companyUrl: '',
    type: 'Internship',
    start: '2022-01',
    end: '2022-06',
    location: 'Your City, Country',
    summary: 'Joined a product team building internal tools for operations staff.',
    responsibilities: [
      'Built reusable UI components and wrote unit tests for a shared component library.',
      'Fixed bugs and improved accessibility across the internal dashboard.',
    ],
    achievements: ['Built a reporting feature that saved the operations team ~6 hours per week.'],
    tech: ['JavaScript', 'React', 'MySQL', 'Git'],
  },
];
