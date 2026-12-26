import { BookOpen, GraduationCap, Layers, Rocket } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';

/**
 * Everything personal lives here. Search for `TODO: replace` and swap in your own details.
 * Components read from this file — never hard-code personal content in a component.
 */
export const profile = {
  name: 'Olalere Noah Olayide',
  brand: 'Starray', // logo wordmark (shown in capitals)
  initials: 'S', // letter in the logo badge
  role: 'Software Engineer',
  tagline: 'Building scalable, accessible products people love to use.',

  headline: {
    lead: 'Software Engineer Building',
    highlight: 'Scalable Digital Experiences.',
  },
  intro:
    "I'm a full-stack developer who builds fast, scalable web applications, from polished interfaces to reliable APIs, with a focus on clean, maintainable code.",

  // status: 'available' | 'limited' | 'unavailable'
  availability: { status: 'unavailable', label: 'Not available for new work right now' },

  email: 'olalerenoah390@gmail.com',
  location: 'Nigeria',
  timezone: 'GMT+1',
  responseTime: '', // e.g. 'Usually replies within 2 days'. Empty hides the Response time row.
  cvUrl: '', // e.g. '/cv/Olalere-Noah-Olayide-CV.pdf' once the PDF is in public/cv/. Empty hides the Download CV button.
  image: null, // TODO: e.g. '/images/profile.webp' — null shows the code-card visual instead
  coreStack: ['React', 'Node.js', 'PostgreSQL'],
  focus: 'full-stack web apps', // shown in the hero code card
  siteUrl: 'https://starray500.github.io',

  socials: [
    {
      label: 'GitHub',
      handle: '@Starray500',
      url: 'https://github.com/Starray500',
      icon: FaGithub,
    },
    {
      label: 'LinkedIn',
      handle: 'in/olalere-noah',
      url: 'https://www.linkedin.com/in/olalere-noah-1a58b03aa/',
      icon: FaLinkedin,
    },
    // Add more as { label, handle, url, icon } — e.g. X: import { FaXTwitter } from 'react-icons/fa6'
  ],

  bio: [
    "I'm a full-stack web developer based in Nigeria, with a degree in Electrical and Electronics Engineering from the Federal University of Technology, Akure (FUTA). I started writing software during my 400 level and have been building for the web ever since.",
    'I enjoy working across the whole stack: crafting responsive interfaces with React and Tailwind CSS, and building the APIs and databases behind them with Node.js, Express, MongoDB, PostgreSQL and MySQL. Seeing both sides helps me build features that work well end to end.',
    "I care about clean, readable code that is easy to maintain and extend. I also contribute to AI training platforms, Shipd by Datacurve and Mercor, and I'm always learning more about AI and security.",
  ],
  goals:
    "I'm growing toward AI benchmarking and cybersecurity: measuring how well AI systems really perform, and building software that stays secure.",
  interests: ['AI', 'Open source', 'Fintech', 'Cybersecurity'],

  principles: [
    {
      icon: BookOpen,
      title: 'Clean, readable code',
      text: 'Code is read far more often than it is written.',
    },
    {
      icon: Layers,
      title: 'Full-stack thinking',
      text: 'Designing the interface and the API together.',
    },
    {
      icon: Rocket,
      title: 'Built to scale',
      text: 'Clear structure today means fewer rewrites tomorrow.',
    },
    {
      icon: GraduationCap,
      title: 'Always learning',
      text: 'Currently expanding into AI and cybersecurity.',
    },
  ],

  stats: [
    { label: 'Years of experience', value: 3, suffix: '+' },
    { label: 'Projects completed', value: 22, suffix: '+' },
    { label: 'Technologies used', value: 15, suffix: '' },
  ],
};

export const githubUrl = profile.socials.find((s) => s.label === 'GitHub')?.url;
