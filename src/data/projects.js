/**
 * Featured projects: the pinned repositories on github.com/Starray500.
 * - image:   path to a screenshot in public/images/projects/ (1600×1000 WebP works well).
 *            Leave null to show a generated preview in the project's accent colours.
 * - preview: generated preview style when there is no image:
 *            'kanban' | 'shop' | 'chart' | 'habits' | 'map' | 'split'
 * - liveUrl / repoUrl: leave empty ('') and the button is shown as "coming soon" instead of a dead link.
 */
export const projects = [
  {
    id: 'ai-humanizer',
    title: 'AI Humanizer',
    tagline: 'Private AI writing tool',
    summary:
      'Rewrites stiff, AI-sounding text so it reads like a person wrote it. The AI runs on your own computer with Ollama, so it is free, unlimited and your text never leaves your machine.',
    image: '/images/projects/ai-humanizer.webp',
    preview: 'chart',
    accent: ['#10B981', '#0EA5E9'],
    category: 'AI',
    tech: ['React', 'TypeScript', 'Vite', 'Ollama', 'Vitest'],
    features: [
      'Three styles and three strengths, plus your own voice',
      'Checks for robotic phrases, reading grade and lost facts',
      'Word-by-word changes view in red and green',
      'Logic unit-tested with Vitest and a fake AI',
    ],
    liveUrl: 'https://starray500.github.io/ai-humanizer/',
    repoUrl: 'https://github.com/Starray500/ai-humanizer',
  },
  {
    id: 'active-english',
    title: 'Active English',
    tagline: 'Speaking practice web app',
    summary:
      'Daily practice for learners who understand English but find it hard to speak. Five 28-day programs train fluency, conversation, pronunciation, public speaking and writing.',
    image: '/images/projects/active-english.webp',
    preview: 'habits',
    accent: ['#6366F1', '#A855F7'],
    category: 'AI',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Web Speech API', 'Ollama'],
    features: [
      'Five 28-day programs with streaks and progress',
      'Voice practice partner powered by a local AI',
      'Spaced-repetition notebook built from your mistakes',
      'Voice typing, recording and free grammar checks',
    ],
    liveUrl: 'https://starray500.github.io/speaking-gym/',
    repoUrl: 'https://github.com/Starray500/speaking-gym',
  },
  {
    id: 'worldwise',
    title: 'WorldWise',
    tagline: 'Travel tracking app',
    summary:
      'Keeps a record of every city you visit on an interactive world map. Click the map or use your current location, and the app fills in the city and country for you.',
    image: null,
    preview: 'map',
    accent: ['#10B981', '#F59E0B'],
    category: 'Frontend',
    tech: ['React', 'React Router', 'Leaflet', 'Context API', 'JSON Server'],
    features: [
      'Interactive map with a pin for every city',
      'Finds your location and the city name for you',
      'City and country lists with dates and notes',
      'Login with protected app routes',
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/Starray500/Worldwise-App',
  },
  {
    id: 'bankist',
    title: 'Bankist',
    tagline: 'Banking landing page',
    summary:
      'A minimalist marketing site for a digital bank, built with plain JavaScript and no framework. Its scroll effects use the Intersection Observer API, so they stay smooth and light.',
    image: '/images/projects/bankist.webp',
    preview: 'shop',
    accent: ['#39B385', '#9BE15D'],
    category: 'Frontend',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Intersection Observer'],
    features: [
      'Sticky navigation and sections that reveal on scroll',
      'Lazy-loaded images for faster page loads',
      'Tabbed content and a testimonial slider',
      'Smooth scrolling and a sign-up modal',
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/Starray500/Bankist',
  },
  {
    id: 'eat-n-split',
    title: "Eat-'N-Split",
    tagline: 'Bill splitting app',
    summary:
      'Splits restaurant bills between friends and keeps track of who owes whom. A small React app built around clear state management and controlled forms.',
    image: null,
    preview: 'split',
    accent: ['#F59E0B', '#F43F5E'],
    category: 'Frontend',
    tech: ['React', 'JavaScript', 'CSS3'],
    features: [
      'Add friends with a name and photo',
      'Split a bill and choose who paid',
      'Running balance for each friend',
      'Colour-coded "you owe" and "owes you"',
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/Starray500/eat-and-split-app',
  },
];
