import { Database, MonitorSmartphone, Network, Server, Wrench } from 'lucide-react';
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

/**
 * `brand` is the hover colour of the logo. Use null for logos that are black/white
 * (they fall back to the current text colour so they stay visible in both themes).
 */
export const skillCategories = [
  {
    title: 'Frontend Development',
    description: 'Interfaces that are fast, accessible and a pleasure to use.',
    icon: MonitorSmartphone,
    skills: [
      { name: 'HTML5', icon: SiHtml5, brand: '#E34F26' },
      { name: 'CSS3', icon: SiCss, brand: '#2965F1' },
      { name: 'JavaScript', icon: SiJavascript, brand: '#F7DF1E' },
      { name: 'React.js', icon: SiReact, brand: '#61DAFB' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, brand: '#06B6D4' },
    ],
  },
  {
    title: 'Backend Development',
    description: 'Reliable APIs and services that scale with the product.',
    icon: Server,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, brand: '#5FA04E' },
      { name: 'Express.js', icon: SiExpress, brand: null },
      { name: 'REST APIs', icon: Network, brand: '#818CF8' },
    ],
  },
  {
    title: 'Database',
    description: 'Data models designed for integrity, speed and growth.',
    icon: Database,
    skills: [
      { name: 'MongoDB', icon: SiMongodb, brand: '#47A248' },
      { name: 'PostgreSQL', icon: SiPostgresql, brand: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, brand: '#4479A1' },
    ],
  },
  {
    title: 'Development Tools',
    description: 'A workflow built for collaboration and quality.',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: SiGit, brand: '#F05032' },
      { name: 'GitHub', icon: SiGithub, brand: null },
      { name: 'VS Code', icon: VscVscode, brand: '#3B9EEA' },
      { name: 'Postman', icon: SiPostman, brand: '#FF6C37' },
      { name: 'Figma', icon: SiFigma, brand: '#F24E1E' },
    ],
  },
];

// TODO: update with what you're learning right now
export const currentlyLearning = [
  { name: 'TypeScript', icon: SiTypescript, brand: '#3178C6' },
  { name: 'Docker', icon: SiDocker, brand: '#2496ED' },
  { name: 'Next.js', icon: SiNextdotjs, brand: null },
];
