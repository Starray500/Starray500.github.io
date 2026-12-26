/**
 * Featured projects.
 * - image:   path to a screenshot in public/images/projects/ (1600×1000 WebP works well).
 *            Leave null to show a generated preview in the project's accent colours.
 * - preview: generated preview style when there is no image: 'kanban' | 'shop' | 'chart' | 'habits'
 * - liveUrl / repoUrl: leave empty ('') and the button is shown as "coming soon" instead of a dead link.
 */
export const projects = [
  {
    id: 'taskflow',
    title: 'TaskFlow',
    tagline: 'Task Management Application',
    summary:
      'A collaborative task manager that helps teams plan sprints, track progress and hit deadlines — with real-time updates and role-based access.',
    image: null,
    preview: 'kanban',
    accent: ['#6366F1', '#22D3EE'],
    category: 'Full-Stack',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    features: [
      'Drag-and-drop Kanban boards',
      'Secure JWT authentication',
      'Real-time team collaboration',
      'Due-date reminders and labels',
    ],
    liveUrl: '', // TODO: replace
    repoUrl: '', // TODO: replace
  },
  {
    id: 'shopwave',
    title: 'ShopWave',
    tagline: 'E-commerce Web Application',
    summary:
      'A full-featured online store with a fast, mobile-first shopping experience and an admin dashboard for managing products, stock and orders.',
    image: null,
    preview: 'shop',
    accent: ['#F43F5E', '#F59E0B'],
    category: 'Full-Stack',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    features: [
      'Product search, filters and sorting',
      'Persistent cart and secure checkout',
      'Order history and tracking',
      'Admin dashboard for inventory',
    ],
    liveUrl: '', // TODO: replace
    repoUrl: '', // TODO: replace
  },
  {
    id: 'finboard',
    title: 'FinBoard',
    tagline: 'Personal Finance Dashboard',
    summary:
      'An interactive dashboard that turns raw transactions into clear insights, helping people understand their spending and stay on budget.',
    image: null,
    preview: 'chart',
    accent: ['#10B981', '#3B82F6'],
    category: 'Frontend',
    tech: ['React', 'Tailwind CSS', 'REST APIs', 'Recharts'],
    features: [
      'Interactive spending charts',
      'Budget goals with progress alerts',
      'Transaction search and categories',
      'CSV import and export',
    ],
    liveUrl: '', // TODO: replace
    repoUrl: '', // TODO: replace
  },
  {
    id: 'habitly',
    title: 'Habitly',
    tagline: 'Habit Tracking Application',
    summary:
      'A calm, motivating habit tracker with streaks, reminders and a history heatmap — installable and fully usable offline as a PWA.',
    image: null,
    preview: 'habits',
    accent: ['#A855F7', '#EC4899'],
    category: 'Frontend',
    tech: ['React', 'Tailwind CSS', 'PWA', 'localStorage'],
    features: [
      'Daily streaks and heatmap history',
      'Custom reminders',
      'Works offline as a PWA',
      'Weekly progress insights',
    ],
    liveUrl: '', // TODO: replace
    repoUrl: '', // TODO: replace
  },
];
