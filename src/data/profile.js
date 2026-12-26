import { Accessibility, BookOpen, Layers, Rocket } from 'lucide-react';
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
    'I design and build fast, accessible and scalable web applications — from polished interfaces to reliable APIs — with a focus on clean code and real-world impact.',

  // status: 'available' | 'limited' | 'unavailable'
  availability: { status: 'unavailable', label: 'Not available for new work right now' },

  email: 'olalerenoah4@gmail.com',
  location: 'Nigeria',
  timezone: 'GMT+1',
  responseTime: 'Usually replies within 24 hours',
  cvUrl: '/cv/Olalere-Noah-Olayide-CV.pdf', // TODO: replace the placeholder PDF in public/cv/ with your real CV
  image: null, // TODO: e.g. '/images/profile.webp' — null shows the code-card visual instead
  coreStack: ['React', 'Node.js', 'PostgreSQL'],
  siteUrl: 'https://yourdomain.com', // TODO: replace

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

  // TODO: replace with your own story (3 short paragraphs work best)
  bio: [
    "I'm a software engineer who enjoys turning complex problems into simple, reliable products. My journey started with curiosity about how websites worked — I took pages apart line by line until the code made sense — and grew into a career building full-stack applications that real people depend on.",
    'Today I work across the stack with React, Node.js and both relational and document databases. I care as much about the parts users never see as the ones they do: readable code, sensible architecture, tests where they earn their keep, and interfaces that stay fast and accessible on every device.',
    'The work I find most rewarding sits where technology meets everyday problems — tools that save people time, make information clearer, or remove friction from a process that used to be painful.',
  ],
  goals:
    "Next, I'm looking to join a product-focused team where I can own features end to end, grow toward technical leadership, and go deeper into system design and developer experience.",
  interests: ['System design', 'Developer experience', 'Accessible UI', 'Open source'],

  principles: [
    {
      icon: BookOpen,
      title: 'Readable over clever',
      text: 'Code is read far more often than it is written.',
    },
    {
      icon: Rocket,
      title: 'Ship, measure, iterate',
      text: 'Small releases, real feedback, steady improvement.',
    },
    {
      icon: Accessibility,
      title: 'Accessible by default',
      text: 'Everyone deserves a great experience.',
    },
    {
      icon: Layers,
      title: 'Built to scale',
      text: 'Clear boundaries today mean fewer rewrites tomorrow.',
    },
  ],

  // TODO: replace with your real numbers
  stats: [
    { label: 'Years of experience', value: 3, suffix: '+' },
    { label: 'Projects completed', value: 20, suffix: '+' },
    { label: 'Technologies used', value: 15, suffix: '+' },
  ],
};

export const githubUrl = profile.socials.find((s) => s.label === 'GitHub')?.url;
