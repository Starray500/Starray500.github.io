# Software Engineer Portfolio — Build Workflow

A step-by-step plan for building a modern, production-ready developer portfolio with **React + Vite + Tailwind CSS**. Each phase lists its goal, the steps, what it delivers, and a "Done when" checklist. Don't start a phase until the one before it passes its checklist.

---

## How to Use This Document

1. Work through the phases **in order**. Each one builds on the last.
2. At the end of every phase, run `npm run lint` and `npm run build`. Both must pass with **zero errors** before you move on.
3. Commit after each phase (`git commit -m "feat: phase 4 — layout shell"`), so any phase can be rolled back.
4. All personal information lives in `src/data/`. **Never hard-code personal content inside components.**
5. If you hand this to an AI coding agent, give it the whole file and tell it: *"Execute Phase N only, then stop and report what was built and how it was verified."*

### Working Rules (apply to every phase)

- **Dependencies:** use only the approved list in Phase 1. Any new package needs a written justification.
- **Components:** one component per file, PascalCase names, named exports for hooks and utilities, default exports for components.
- **Placeholders:** write realistic copy, never lorem ipsum. Mark each replaceable value with `// TODO: replace`.
- **No dead UI:** every button, link and control must do something real. Use `#` only for project links that are clearly placeholders, and mark those in the data file.
- **Accessibility and responsiveness come first.** Build every component mobile-first and keyboard-accessible from the start. Don't save them for a cleanup pass at the end.

---

## Project at a Glance

| Decision | Choice | Reason |
|---|---|---|
| Build tool | Vite | Fast dev server, optimized static build, deploys anywhere |
| Framework | React (JavaScript, function components + hooks) | Required by the brief |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) with CSS-variable design tokens | Tokens make light/dark theming trivial |
| UI icons | `lucide-react` | Clean, consistent, tree-shakeable |
| Brand/tech logos | `react-icons` (Simple Icons set `react-icons/si` only) | Lucide no longer ships brand logos |
| Animation | Custom `IntersectionObserver` hook + CSS transitions | No animation library needed; tiny bundle |
| Routing | **None.** Single page with anchor sections | The brief needs only one page |
| State | Local `useState`/`useMemo` + one `ThemeContext` | No global store needed |
| Contact backend | Web3Forms via `fetch` (alternatives: Formspree, EmailJS) | Free, no server, no extra package |
| Fonts | Self-hosted via `@fontsource-variable/*` | No layout shift, no third-party requests |
| Hosting | Vercel (alternative: Netlify) | Zero-config Vite deploys |

**Non-goals:** CMS, blog, multi-page routing, backend server, analytics dashboards. These can come later.

---

## Phase 0 — Gather Content & Assets

**Goal:** collect everything personal before writing code, so placeholders are the exception.

### Steps
- [ ] Full name, short "brand" name or initials for the logo (e.g. `YN.` or `<YourName />`)
- [ ] One-line tagline (e.g. "Software engineer building scalable, human-centered products.")
- [ ] Professional bio: background, how you got into engineering, how you work, career goals (about 150–250 words)
- [ ] Stats: years of experience, projects completed, technologies used
- [ ] Email, LinkedIn URL, GitHub URL, X/Twitter URL, location (city, country), time zone
- [ ] Availability status (`Available for opportunities` / `Open to freelance` / `Not available`)
- [ ] CV as a PDF → `public/cv/Your-Name-CV.pdf`
- [ ] Profile photo, square, at least 800×800 px (optional; a code-card visual is the fallback)
- [ ] For each project: title, 1–2 sentence summary, 3–4 key features, tech stack, category, live URL, repo URL, screenshot (1600×1000 px, 16:10)
- [ ] Experience entries: role, company, type (Full-time / Internship / Freelance / Personal), dates, location, 2–4 responsibility bullets, 1–2 measurable achievements
- [ ] Education: institution, qualification, field, years, notable honors
- [ ] Certifications and courses: name, issuer, year, credential URL
- [ ] Domain name (if you have one) for SEO and canonical URLs

### Deliverable
A content checklist with every item either filled in or marked "placeholder".

### Done when
- [ ] Every field above is filled in or deliberately marked as a placeholder.

---

## Phase 1 — Project Setup & Tooling

**Goal:** a clean, linted, formatted Vite + React + Tailwind project that builds.

### Steps
1. Scaffold the project:
   ```bash
   npm create vite@latest . -- --template react
   npm install
   ```
2. Install the approved dependencies:
   ```bash
   npm install tailwindcss @tailwindcss/vite lucide-react react-icons \
     @fontsource-variable/inter @fontsource-variable/space-grotesk @fontsource-variable/jetbrains-mono
   npm install -D prettier prettier-plugin-tailwindcss
   ```
3. Register Tailwind in `vite.config.js`:
   ```js
   import { defineConfig } from 'vite';
   import react from '@vitejs/plugin-react';
   import tailwindcss from '@tailwindcss/vite';

   export default defineConfig({ plugins: [react(), tailwindcss()] });
   ```
4. Add `.prettierrc` with `{ "singleQuote": true, "semi": true, "plugins": ["prettier-plugin-tailwindcss"] }`.
5. Add these scripts to `package.json`: `dev`, `build`, `preview`, `lint`, `format` (`prettier --write .`).
6. Create `.env.example` containing `VITE_WEB3FORMS_KEY=` and add `.env` to `.gitignore`.
7. Delete the Vite boilerplate (`App.css`, the demo logos and the demo markup).
8. `git init` and make an initial commit.

### Approved Dependency List
| Package | Purpose |
|---|---|
| `react`, `react-dom` | Framework |
| `tailwindcss`, `@tailwindcss/vite` | Styling |
| `lucide-react` | UI icons (menu, sun, moon, arrows, mail, map-pin, external-link…) |
| `react-icons` | Tech and brand logos (`si` set) and social icons |
| `@fontsource-variable/inter` | Body font |
| `@fontsource-variable/space-grotesk` | Heading font |
| `@fontsource-variable/jetbrains-mono` | Monospace accents |
| `prettier`, `prettier-plugin-tailwindcss` (dev) | Formatting and class sorting |

### Done when
- [ ] `npm run dev` serves a blank page styled by Tailwind (test with a `bg-red-500` div, then remove it)
- [ ] `npm run lint` and `npm run build` pass
- [ ] Initial commit exists

---

## Phase 2 — Design System Foundation

**Goal:** define every visual decision once, as tokens, so the whole site stays consistent and theming works.

### 2.1 Color Tokens

Define these as CSS variables, swapped by a `.dark` class on `<html>`. **Dark is the default theme.**

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0B0F19` | `#F8FAFC` | Page background |
| `--surface` | `#111726` | `#FFFFFF` | Cards, navbar, inputs |
| `--surface-2` | `#182034` | `#F1F5F9` | Hover and elevated surfaces, chips |
| `--border` | `#1E2638` | `#E2E8F0` | Card and input borders, dividers |
| `--text` | `#F8FAFC` | `#0F172A` | Primary text |
| `--muted` | `#94A3B8` | `#475569` | Secondary text |
| `--accent` | `#6366F1` | `#6366F1` | Buttons and fills (white text on it passes AA) |
| `--accent-2` | `#A855F7` | `#9333EA` | Second gradient stop |
| `--accent-text` | `#818CF8` | `#4F46E5` | Accent-colored **text** and links (AA contrast on bg) |
| `--success` | `#4ADE80` | `#16A34A` | Form success, availability dot |
| `--danger` | `#F87171` | `#DC2626` | Form errors |

Signature gradient: `linear-gradient(135deg, var(--accent), var(--accent-2))`. Use it sparingly: the primary button, the hero name highlight, the active nav indicator and focus glows.

### 2.2 Tailwind v4 Wiring (`src/styles/index.css`)
```css
@import 'tailwindcss';
@import '@fontsource-variable/inter';
@import '@fontsource-variable/space-grotesk';
@import '@fontsource-variable/jetbrains-mono';

@custom-variant dark (&:where(.dark, .dark *));

:root { --bg: #F8FAFC; /* …light values… */ }
.dark { --bg: #0B0F19; /* …dark values… */ }

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-surface-2: var(--surface-2);
  --color-border: var(--border);
  --color-text: var(--text);
  --color-muted: var(--muted);
  --color-accent: var(--accent);
  --color-accent-2: var(--accent-2);
  --color-accent-text: var(--accent-text);
  --color-success: var(--success);
  --color-danger: var(--danger);
  --font-sans: 'Inter Variable', ui-sans-serif, system-ui, sans-serif;
  --font-display: 'Space Grotesk Variable', ui-sans-serif, system-ui, sans-serif;
  --font-mono: 'JetBrains Mono Variable', ui-monospace, monospace;
}
```
This makes classes like `bg-bg`, `bg-surface`, `text-muted`, `border-border` and `text-accent-text` theme-aware automatically.

### 2.3 Typography
| Role | Font | Size | Weight / Tracking |
|---|---|---|---|
| Hero H1 | Display | `clamp(2.5rem, 6vw, 4.5rem)` | 700 / `-0.03em` |
| Section H2 | Display | `clamp(2rem, 4vw, 3rem)` | 700 / `-0.02em` |
| Card H3 | Display | `1.25rem` | 600 |
| Body | Sans | `1rem`, line-height `1.7` | 400 |
| Lead paragraph | Sans | `1.125rem–1.25rem` | 400, `text-muted` |
| Eyebrow / labels | Mono | `0.8125rem`, uppercase | 500 / `0.12em` |

Keep body text to about 65 characters per line (`max-w-prose` or `max-w-2xl`).

### 2.4 Spacing, Radius, Shadow, Motion
- **Container:** `mx-auto max-w-6xl px-5 sm:px-6 lg:px-8`
- **Section padding:** `py-20 md:py-28`
- **Radius:** inputs and buttons `rounded-xl`, cards `rounded-2xl`, chips `rounded-full`
- **Borders over shadows:** cards use `border border-border`. On hover add a soft accent glow: `shadow-[0_0_0_1px_var(--accent),0_20px_40px_-20px_var(--accent)]` at low opacity.
- **Motion tokens:** hover `150–200ms`, reveals `600ms`, easing `cubic-bezier(0.22, 1, 0.36, 1)`

### 2.5 Global Base Styles
- `html { scroll-behavior: smooth; }`, and set it to `auto` under `prefers-reduced-motion: reduce`
- `section[id] { scroll-margin-top: 5rem; }` so the sticky nav doesn't cover section headings
- `body`: `bg-bg text-text font-sans antialiased`, with a `transition-colors` on theme change
- `::selection` uses the accent color at 30% opacity
- A visible focus ring everywhere: `:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 3px; }`
- `@media (prefers-reduced-motion: reduce)` sets all animation and transition durations to ~0

### 2.6 Distinctive Identity Touches (what keeps it from looking like a template)
- **Mono section eyebrows** numbered like code: `01 / about`, `02 / skills`…
- **Background texture:** a faint dot grid (`radial-gradient` dots, 24px spacing) masked with a radial fade so it only shows behind the hero
- **Gradient "aurora" blobs:** two or three large blurred accent circles behind the hero, drifting slowly (20–30s loop)
- **Code-card hero visual** (fallback when there's no photo): a fake editor window showing a short JS object describing you, with syntax colors
- **Spotlight hover** on project cards: a radial gradient that follows the cursor (set CSS variables `--x`/`--y` on `pointermove`)

### Done when
- [ ] All tokens are defined. Toggling `.dark` on `<html>` in DevTools flips the whole palette.
- [ ] The three fonts load from the local bundle (no Google Fonts requests in the Network tab)
- [ ] Focus rings are visible on a test button in both themes

---

## Phase 3 — Architecture & Data Layer

**Goal:** a folder structure and data files that make the site easy to maintain and personalize.

### 3.1 Folder Structure
```
├─ public/
│  ├─ cv/Your-Name-CV.pdf
│  ├─ images/
│  │  ├─ profile.webp
│  │  └─ projects/{taskflow,shopwave,finboard,habitly}.webp
│  ├─ favicon.svg
│  ├─ og-image.png          (1200×630)
│  ├─ robots.txt
│  └─ sitemap.xml
├─ src/
│  ├─ components/
│  │  ├─ layout/   Navbar.jsx, MobileMenu.jsx, Footer.jsx, BackToTop.jsx, SkipLink.jsx
│  │  ├─ sections/ Hero.jsx, About.jsx, Skills.jsx, Projects.jsx, Experience.jsx, Education.jsx, Contact.jsx
│  │  ├─ projects/ ProjectCard.jsx, ProjectFilter.jsx, ProjectImage.jsx
│  │  └─ ui/       Button.jsx, Section.jsx, SectionHeading.jsx, Card.jsx, Badge.jsx,
│  │               IconLink.jsx, ThemeToggle.jsx, Reveal.jsx, StatCard.jsx,
│  │               TimelineItem.jsx, FormField.jsx, CodeCard.jsx, AvailabilityBadge.jsx
│  ├─ context/     ThemeContext.js, ThemeProvider.jsx
│  ├─ hooks/       useInView.js, useActiveSection.js, useScrolledPast.js, useTheme.js,
│  │               useLockBodyScroll.js, useCountUp.js, usePrefersReducedMotion.js
│  ├─ data/        profile.js, navigation.js, skills.js, projects.js, experience.js, education.js
│  ├─ lib/         contact.js, validation.js, cn.js
│  ├─ styles/      index.css
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
├─ .env.example
└─ README.md
```

### 3.2 Data File Schemas

**`profile.js`** (single source for personal info)
```js
export const profile = {
  name: 'Your Name',                       // TODO: replace
  initials: 'YN',
  role: 'Software Engineer',
  headline: 'Software Engineer Building Scalable Digital Experiences.',
  intro: 'I design and build fast, accessible, and scalable web applications — from clean interfaces to reliable APIs.',
  availability: { status: 'available', label: 'Available for Opportunities' },
  location: 'Lagos, Nigeria',              // TODO: replace
  email: 'you@example.com',                // TODO: replace
  cvUrl: '/cv/Your-Name-CV.pdf',
  image: '/images/profile.webp',           // set to null to use the CodeCard visual
  socials: [
    { label: 'GitHub', url: 'https://github.com/username', icon: 'github' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/username', icon: 'linkedin' },
    { label: 'X (Twitter)', url: 'https://x.com/username', icon: 'x' },
  ],
  bio: ['…paragraph 1: background…', '…paragraph 2: approach…', '…paragraph 3: goals…'],
  stats: [
    { label: 'Years of Experience', value: 3, suffix: '+' },
    { label: 'Projects Completed', value: 20, suffix: '+' },
    { label: 'Technologies Used', value: 15, suffix: '+' },
  ],
  siteUrl: 'https://yourdomain.com',
};
```

**`navigation.js`**: `[{ id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' }, { id: 'projects', label: 'Projects' }, { id: 'experience', label: 'Experience' }, { id: 'contact', label: 'Contact' }]`

**`skills.js`**: categories, each with icon components imported from `react-icons/si`:
```js
export const skillCategories = [
  { title: 'Frontend Development', description: 'Interfaces that are fast, accessible, and delightful.',
    skills: [{ name: 'HTML5', icon: SiHtml5 }, { name: 'CSS3', icon: SiCss3 }, { name: 'JavaScript', icon: SiJavascript },
             { name: 'React.js', icon: SiReact }, { name: 'Tailwind CSS', icon: SiTailwindcss }] },
  { title: 'Backend Development', skills: [Node.js, Express.js, REST APIs] },
  { title: 'Database', skills: [MongoDB, PostgreSQL, MySQL] },
  { title: 'Development Tools', skills: [Git, GitHub, VS Code, Postman, Figma] },
];
```
> Check the exact icon export names in your installed `react-icons` version (some, like the CSS3 and VS Code logos, were renamed in newer Simple Icons releases). For "REST APIs", which has no brand logo, use a Lucide icon such as `Network` or `Webhook`.

**`projects.js`**
```js
export const projects = [
  {
    id: 'taskflow',
    title: 'TaskFlow',
    tagline: 'Task Management Application',
    summary: 'A collaborative Kanban-style task manager with real-time updates and role-based access.',
    image: '/images/projects/taskflow.webp',
    category: 'Full-Stack',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    features: ['Drag-and-drop boards', 'JWT authentication', 'Due-date reminders', 'Team workspaces'],
    liveUrl: '#',   // TODO: replace
    repoUrl: '#',   // TODO: replace
    accent: ['#6366F1', '#22D3EE'], // fallback gradient if there's no image
  },
  // shopwave   → E-commerce Web Application  — Full-Stack — React, Node.js, Express, PostgreSQL
  // finboard   → Personal Finance Dashboard  — Frontend   — React, Tailwind CSS, REST APIs, charts
  // habitly    → Habit Tracking Application  — Frontend   — React, Tailwind CSS, localStorage, PWA
];
```

**`experience.js`**: `{ id, role, company, companyUrl, type: 'Full-time' | 'Internship' | 'Freelance' | 'Personal Project' | 'Learning', start: '2023-06', end: null /* = Present */, location, summary, responsibilities: [], achievements: [], tech: [] }`

**`education.js`**: `{ education: [{ institution, qualification, field, start, end, details }], certifications: [{ name, issuer, year, credentialUrl }] }`

### 3.3 Utilities
- `lib/cn.js`: a tiny class joiner `(...c) => c.filter(Boolean).join(' ')` (no `clsx` needed)
- `lib/validation.js`: pure functions returning error messages (see Phase 7)
- `lib/contact.js`: one function, `sendMessage(payload)`, which hides the email provider behind a single interface

### Done when
- [ ] Every data file exists with realistic placeholder content and `TODO` markers
- [ ] No component contains personal strings (check with `grep -r "Your Name" src/components` → no results)

---

## Phase 4 — Core UI Primitives

**Goal:** small, reusable building blocks that every section shares.

| Component | Props | Behavior / Notes |
|---|---|---|
| `Button` | `variant: 'primary' \| 'secondary' \| 'ghost'`, `size`, `as` (`'a'` or `'button'`), `href`, `icon`, `iconPosition` | Primary uses the gradient with a subtle lift on hover (`-translate-y-0.5`). Secondary is bordered. Renders `<a>` when given `href`. Always shows a visible focus ring. |
| `Section` | `id`, `className`, `children` | A `<section id aria-labelledby>` with the container and vertical padding |
| `SectionHeading` | `index`, `eyebrow`, `title`, `description`, `align` | Mono eyebrow (`01 / about`), H2 with an `id` for `aria-labelledby`, optional lead paragraph |
| `Card` | `as`, `interactive`, `className` | `bg-surface border border-border rounded-2xl`. When `interactive`, adds the hover border and glow. |
| `Badge` | `children`, `tone` | Pill chips for tech tags and experience types |
| `IconLink` | `href`, `label`, `icon` | Icon-only link with a required `aria-label`. Opens external links with `target="_blank" rel="noopener noreferrer"`. |
| `ThemeToggle` | none | Sun/moon icon button with `aria-label="Switch to light theme"` (the label changes with the current theme) and an animated icon swap |
| `Reveal` | `as`, `delay`, `children` | Wraps content and fades it up when it enters the viewport (uses `useInView`) |
| `StatCard` | `value`, `suffix`, `label` | Count-up number when visible (uses `useCountUp`; shows the static value under reduced motion) |
| `AvailabilityBadge` | `status`, `label` | Green dot with a soft pulsing ring plus a label. The pulse is disabled under reduced motion. |
| `CodeCard` | `profile` | Fake editor window (three traffic-light dots, file tab `about.js`) showing a syntax-colored object |
| `TimelineItem` | experience entry | Dot on a vertical line, a card with role, company, dates, badge and bullets |
| `FormField` | `label`, `name`, `type`, `as`, `error`, `register` props | Label, input/textarea, an error message wired to the input via `aria-describedby`, and `aria-invalid` |

### Hooks
| Hook | Signature | Notes |
|---|---|---|
| `useInView` | `(options) => [ref, inView]` | IntersectionObserver with `threshold: 0.15`, `rootMargin: '0px 0px -10% 0px'`, fires once |
| `useActiveSection` | `(ids) => activeId` | Scroll spy: observes each section and returns the one most in view |
| `useScrolledPast` | `(offset) => boolean` | Throttled with `requestAnimationFrame`, and re-renders only when the boolean flips; drives the navbar background and the back-to-top button |
| `useLockBodyScroll` | `(locked)` | Prevents background scroll while the mobile menu is open |
| `useCountUp` | `(end, { duration, start })` | `requestAnimationFrame` count-up with an ease-out curve |
| `usePrefersReducedMotion` | `() => boolean` | `matchMedia('(prefers-reduced-motion: reduce)')` plus a change listener |

### Theme System
- `ThemeProvider` (with `ThemeContext` and a `useTheme` hook in separate files) provides `{ theme, toggleTheme }`. It saves the choice to `localStorage` (`theme`) and toggles `.dark` on `document.documentElement`.
- **No flash of the wrong theme:** put this inline in the `<head>` of `index.html`, before any CSS:
  ```html
  <script>
    (function () {
      try { if (localStorage.getItem('theme') !== 'light') document.documentElement.classList.add('dark'); }
      catch (e) { document.documentElement.classList.add('dark'); }
    })();
  </script>
  ```
- Add `<meta name="color-scheme" content="dark light">` and update `<meta name="theme-color">` when the theme changes.

### Done when
- [ ] Each primitive renders correctly in both themes on a temporary test page
- [ ] Reloading keeps the chosen theme with no flash
- [ ] Every primitive can be reached and operated by keyboard

---

## Phase 5 — Layout Shell

**Goal:** the navigation, footer and page skeleton, with working scroll navigation.

### 5.1 `App.jsx` Composition
```jsx
<ThemeProvider>
  <SkipLink />            {/* "Skip to content" → #main */}
  <Navbar />
  <main id="main">
    <Hero /> <About /> <Skills /> <Projects /> <Experience /> <Education /> <Contact />
  </main>
  <Footer />
  <BackToTop />
</ThemeProvider>
```
Build the sections first as empty `Section` shells with headings, so navigation can be tested right away.

### 5.2 Navbar
- `<header>` fixed to the top (`fixed inset-x-0 top-0 z-50`)
- **At the top of the page:** transparent. **After scrolling more than 16px:** `bg-bg/70 backdrop-blur-md border-b border-border` with a smooth transition.
- **Left:** logo (initials in a gradient-bordered rounded square plus the name on `sm` and up), linking to `#home`
- **Center (desktop, `lg` and up):** nav links from `navigation.js` (six links plus the CV button don't fit at `md`)
  - **Active indicator:** a pill or underline that slides to the active link. Use `useActiveSection` and position an absolutely placed element by measuring the active link's `offsetLeft` and `offsetWidth`.
  - Set `aria-current="true"` on the active link
- **Right:** `ThemeToggle`, then a **Download CV** button (`<a href={cvUrl} download>` with a `Download` icon)
- **Mobile and tablet (below `lg`):** a hamburger button with `aria-expanded`, `aria-controls="mobile-menu"` and `aria-label="Open menu"` / `"Close menu"`

### 5.3 Mobile Menu
- A full-height panel that slides down or in from the right, over a dimmed backdrop
- Contains the nav links (large tap targets, at least 48px), the theme toggle, the Download CV button and the social icons
- **Behavior:** closes on link click, backdrop click and `Escape`. Traps focus while open and returns focus to the hamburger on close. Locks body scroll.
- Closes automatically if the viewport is resized to `lg` or wider

### 5.4 Footer
- Logo, tagline, nav links, social icons
- `© {new Date().getFullYear()} Your Name. Designed & built with React and Tailwind CSS.`
- A "Back to top" text link with an arrow icon

### 5.5 BackToTop (floating)
- Appears (fade and slide in) after scrolling 600px. Fixed at `bottom-6 right-6`.
- Has `aria-label="Back to top"` and scrolls to `#home`

### Done when
- [ ] Every nav link scrolls to the right section, and the heading isn't hidden under the navbar
- [ ] The active indicator follows scrolling and clicking
- [ ] The mobile menu passes every behavior listed in 5.3
- [ ] Download CV downloads the PDF, and the file exists in `public/cv/`
- [ ] The skip link appears on the first `Tab` press and jumps to the main content

---

## Phase 6 — Build the Sections

Build in this order. Wrap each section's content in `Reveal`, staggering children by 80ms.

### 6.1 Hero (`#home`)
**Layout:** two columns on `lg` and up (text 7/12, visual 5/12); stacked on mobile with the visual below the text. Height is `min-h-[100svh]`, content vertically centered, with top padding for the navbar.

**Content (top to bottom):**
1. `AvailabilityBadge`: "Available for Opportunities"
2. Mono greeting: `Hi, I'm` followed by the **name**, with the name in gradient text
3. H1: "Software Engineer Building Scalable Digital Experiences."
4. Lead paragraph (`text-muted`, `max-w-xl`): your passion for building user-friendly, efficient, scalable apps
5. CTAs: **View My Projects** (primary, goes to `#projects`, arrow icon) and **Let's Talk** (secondary, goes to `#contact`)
6. Social row: GitHub, LinkedIn and X as `IconLink`s, with a small "Find me on" label

**Visual:** if `profile.image` is set, show the photo in a rounded-3xl frame with a gradient border, a soft glow behind it and a small floating "tech stack" chip. If it isn't, show `CodeCard`.

**Background:** dot grid masked to the hero, plus two aurora blobs (`blur-3xl`, `opacity-30`, slow drift). Hide them from screen readers with `aria-hidden="true"` and `pointer-events-none`.

**Done when:** the hero fits above the fold at 1440×900 and at 390×844, the H1 doesn't wrap awkwardly at any width, and both CTAs scroll to the right place.

### 6.2 About (`#about`)
**Layout:** H2 and bio on the left (7/12); stats and a "what I value" list on the right (5/12). Stacked on mobile.
- Three short bio paragraphs: background and journey, how you solve real-world problems, your approach to clean, maintainable, scalable code
- **Career goals** block: one paragraph plus 3 interest chips (e.g. "Distributed systems", "Developer experience", "Accessible UI")
- **Stats:** three `StatCard`s (years, projects, technologies) with count-up
- **Principles** list (icon plus short line): "Readable over clever", "Ship, measure, iterate", "Accessibility is not optional", "Tests where they earn their keep"

**Done when:** the stats count up once on scroll, show their final values under reduced motion, and all text comes from `profile.js`.

### 6.3 Skills (`#skills`)
**Layout:** a 2×2 grid of category cards on `md` and up, one column on mobile.
- Each category card: Lucide icon, title, one-line description, and a grid of skill tiles
- Each skill tile: brand logo (shown in brand color on hover, muted when idle) and name. Use `role="list"` / `role="listitem"` semantics, or real `<ul>`/`<li>`.
- **No percentage progress bars.** Optionally, mark core skills with a small "Daily driver" chip.
- Optional strip below: "Currently learning →" with 2–3 chips (e.g. TypeScript, Docker, Next.js)

**Done when:** all 16 skills from the brief show their correct logos, hover effects work, and the icons have accessible text (the visible name, with the icon set to `aria-hidden`).

### 6.4 Featured Projects (`#projects`)
**The most important section, so give it the most polish.**

**Filter bar (`ProjectFilter`)**
- Categories are built from the data: `['All', ...new Set(projects.map(p => p.category))]`
- Buttons with `aria-pressed`; the active one has a gradient or solid accent fill
- An `aria-live="polite"` region announces "Showing 2 projects in Frontend"
- Filtered results come from `useMemo`. Cards animate in with fade and scale when the filter changes.
- Optional second filter: a technology dropdown (`All technologies`, React, Node.js, MongoDB…) combined with the category filter using AND logic
- Empty state: "No projects match this filter yet" with a reset button

**Project card (`ProjectCard`)**
- `<article>` inside an interactive `Card`
- **Image area** (16:10): a screenshot (`loading="lazy"`, `decoding="async"`, explicit `width`/`height`, meaningful `alt`). If there's no image, `ProjectImage` renders the project's `accent` gradient with a browser-chrome mock and the project initials. **No broken images.**
- Category badge over the image
- Title (H3), tagline, summary
- "Key features": 3–4 bullets with check icons
- Tech badges
- Actions: **Live Demo** (primary, small, external-link icon) and **GitHub** (secondary, small, GitHub icon). Both open in a new tab with `rel="noopener noreferrer"` and have `aria-label`s that include the project name ("Live demo of TaskFlow (opens in new tab)").
- **Hover:** lift by 4px, accent border glow, image zooms to 1.03 scale, plus the cursor spotlight

**Grid:** two columns on `md` and up. Optionally make the first project a full-width featured card on `lg` with the image left and content right.

**Done when:** filtering works and is announced, all 4 sample projects render complete, buttons go to the right URLs, and cards look right at 360px.

### 6.5 Experience (`#experience`)
**Layout:** a vertical timeline. On `lg`, dates sit in a left column with cards on the right. On mobile, a single column with the line on the left.
- Each `TimelineItem`: dot (filled accent for the current role), role (H3), company (linked if `companyUrl` is set), type `Badge`, dates (`Jun 2023 – Present`, rendered in `<time dateTime>`), location, summary, responsibilities as bullets, **achievements highlighted** (trophy icon, measurable wording such as "Cut page load time by 40%"), tech badges
- Dates are formatted with `Intl.DateTimeFormat` from `YYYY-MM` strings
- **No professional experience yet?** Use entries typed `Personal Project` or `Learning` (e.g. "Self-directed Full-Stack Training", "Open-Source Contributions", "Freelance Client Work"). The component doesn't change; only the data does.

**Done when:** the timeline renders correctly with 1, 3 or 6 entries, the "Present" label works when `end: null`, and an ordered list (`<ol>`) is used for semantics.

### 6.6 Education & Certifications (`#education`)
**Layout:** two columns on `lg` and up. Education on the left, Certifications & Courses on the right.
- **Education card:** institution, qualification and field, years, short details or honors, graduation-cap icon
- **Certification items:** name, issuer, year, "View credential" link (external-link icon). Hide the link when `credentialUrl` is missing.
- Use a section-level heading plus a sub-heading for each column (H3)

**Done when:** all placeholders come from `education.js` and no link is broken.

### 6.7 Contact (`#contact`)
**Headline:** "Have a Project in Mind? Let's Build Something Great Together."

**Layout:** info on the left (5/12), form on the right (7/12). Stacked on mobile with the form second.
- **Info column:** short invitation line, availability badge, then a contact list:
  - Email: `mailto:` link plus a **copy-to-clipboard** button (shows "Copied!" for 2s, announced via `aria-live`)
  - LinkedIn, GitHub (icon, label and handle)
  - Location (map-pin icon) and time zone
  - Typical response time ("Usually replies within 24 hours")
- **Form:** see Phase 7 for the full behavior spec

**Done when:** the layout and info column are finished. The form ships in Phase 7.

### 6.8 Footer
Already built in Phase 5. Check its content against the brief now that all sections exist.

---

## Phase 7 — Contact Form with a Working Backend

**Goal:** a form that really delivers email to you, with solid validation and clear feedback.

### 7.1 Provider Setup (Web3Forms, recommended)
1. Create a free access key at web3forms.com using your email address.
2. Put the key in `.env` as `VITE_WEB3FORMS_KEY=xxxx` (this key is designed to be public in client code; it only lets someone send email *to you*).
3. Add the same variable to your hosting provider's environment settings (Phase 13).

**`lib/contact.js`**
```js
const ENDPOINT = 'https://api.web3forms.com/submit';

export async function sendMessage({ name, email, subject, message, botcheck }) {
  const key = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!key) throw new Error('Contact form is not configured.');
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: key, name, email, subject, message, botcheck,
                           from_name: 'Portfolio Contact Form' }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || 'Something went wrong.');
  return data;
}
```
> **Swapping providers:** only this file changes. For Formspree, POST to `https://formspree.io/f/<id>` with `Accept: application/json`. For EmailJS, use `@emailjs/browser` (one extra dependency).

### 7.2 Validation Rules (`lib/validation.js`)
| Field | Rules | Error message |
|---|---|---|
| Name | required, 2–80 characters, trimmed | "Please enter your name." / "Name must be at least 2 characters." |
| Email | required, valid format (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`) | "Please enter a valid email address." |
| Subject | required, 3–120 characters | "Please add a short subject." |
| Message | required, 20–2000 characters | "Message should be at least 20 characters." |
| `botcheck` | hidden honeypot; if it's filled in, silently skip sending and fake success | none |

### 7.3 Form Behavior
- **Controlled inputs** in a single `useState` object, plus `errors` and `touched` objects
- **When to validate:** on blur (once a field has been touched) and on submit. Clear a field's error as soon as its value becomes valid.
- **On submit with errors:** show all errors and move focus to the first invalid field
- **Status state machine:** `idle → submitting → success | error`
  - `submitting`: button disabled, spinner, label "Sending…", `aria-busy="true"` on the form
  - `success`: green panel "Thanks, [Name]! Your message is on its way. I'll reply within 24 hours." Fields reset, plus a "Send another message" button.
  - `error`: red panel with the error message and a fallback link: "You can also email me directly at you@example.com"
  - Wrap the status panels in `role="status"` / `aria-live="polite"` (use `role="alert"` for errors)
- Character counter on Message (`123 / 2000`)
- Every input has a visible `<label>`, `autoComplete` (`name`, `email`), the correct `type="email"`, and the `required` attribute (add `noValidate` on the form so custom messages show instead of browser popups)
- After success, ignore repeat submits for 10 seconds (a simple spam guard)

### Done when
- [ ] A real test message arrives in your inbox from the deployed preview *and* from local dev
- [ ] Each validation rule shows the right message, and keyboard-only users can fix and resubmit
- [ ] Turning off the network (DevTools → Offline) shows the error state with the mailto fallback
- [ ] Filling in the honeypot via DevTools sends nothing but shows success

---

## Phase 8 — Animations & Interactions

**Goal:** motion that feels premium but stays subtle. Nothing should move just for the sake of moving.

| Interaction | Spec |
|---|---|
| Section reveal | `opacity 0 → 1`, `translateY(16px) → 0`, 600ms, ease-out-expo, plays once, children staggered 80ms |
| Navbar background | Background, blur and border fade in over 200ms after scrolling 16px |
| Active nav indicator | Slides between links: `transform` and `width` transition, 300ms |
| Buttons | Primary: lifts 2px plus a stronger glow. Secondary: border becomes accent. Arrow icon nudges 2px right. 150ms. |
| Project cards | Lift 4px, accent border, image scales to 1.03 over 500ms, cursor spotlight |
| Skill tiles | Logo goes from muted to brand color, tile background changes to `surface-2` |
| Hero aurora | Two blobs drift on 20s and 28s `alternate` keyframe loops (transform only) |
| Availability dot | Soft pulsing ring, 2s loop |
| Stats | Count-up over 1.2s when visible |
| Theme toggle | Sun/moon rotate and cross-fade over 300ms |
| Filter change | Cards fade and scale in from 0.97 |
| Mobile menu | Panel slides and fades over 250ms, backdrop fades |

**Performance rules**
- Animate only `transform` and `opacity` (plus `background-color`/`border-color` for hovers)
- Don't add `will-change` everywhere. Use it only on the aurora blobs.
- Throttle scroll listeners with `requestAnimationFrame`. Prefer IntersectionObserver over scroll math.
- **Reduced motion:** turn off reveals (show content immediately), count-up, aurora drift, pulse and spotlight

### Done when
- [ ] With macOS "Reduce motion" turned on, nothing animates and all content is visible
- [ ] The Chrome Performance panel shows no long tasks or layout thrashing while scrolling

---

## Phase 9 — Responsive Pass

**Goal:** a page that feels designed for every screen size, not just shrunk down.

### Test widths
`360` · `390` · `430` · `768` · `1024` · `1280` · `1440` · `1920`

### Checklist
- [ ] No horizontal scrolling at any width (check `document.documentElement.scrollWidth === innerWidth`)
- [ ] Hero: text and visual stack cleanly. The H1 is at least 2.25rem on 360px and the CTAs go full-width on the smallest screens.
- [ ] Navbar switches to the hamburger below `lg`, and the logo and controls never overlap
- [ ] Project grid: one column below `md`, two columns from `md` up. Card buttons stay side by side or stack neatly.
- [ ] Timeline line and dots line up at every width
- [ ] Contact form inputs use at least `16px` font size (prevents iOS zoom on focus)
- [ ] Tap targets are at least 44×44px
- [ ] Long words and URLs wrap (`break-words`)
- [ ] Landscape phones (844×390): the hero is still usable (`min-h-[100svh]` doesn't trap content)
- [ ] 1920px and wider: content stays within `max-w-6xl` with balanced spacing

---

## Phase 10 — Accessibility Pass

**Target:** WCAG 2.2 AA.

- [ ] **Semantics:** `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<section aria-labelledby>`, `<article>` for projects, `<footer>`, `<ol>` for the timeline
- [ ] **Headings:** exactly one H1 (in the hero), H2 per section, H3 for cards, with no skipped levels
- [ ] **Keyboard:** everything works with Tab/Shift+Tab/Enter/Space/Escape, the focus order matches the visual order, focus is always visible, and there are no keyboard traps outside the mobile menu
- [ ] **Skip link** works
- [ ] **Icon-only buttons and links** all have an `aria-label`. Decorative icons and images use `aria-hidden="true"` / `alt=""`.
- [ ] **External links** say "(opens in new tab)" in their accessible name
- [ ] **Contrast:** text is at least 4.5:1 and large text and UI elements at least 3:1, in **both** themes (check with the DevTools contrast picker)
- [ ] **Forms:** labels, `aria-invalid`, `aria-describedby` for errors, live regions for status
- [ ] **Motion:** `prefers-reduced-motion` is respected everywhere
- [ ] **Zoom:** usable at 200% browser zoom with no clipped content
- [ ] **Screen reader smoke test:** VoiceOver (⌘F5). Navigate by headings and landmarks, use the filter, and submit the form.
- [ ] **Automated:** the axe DevTools extension reports 0 violations

---

## Phase 11 — SEO, Metadata & Performance

### 11.1 `index.html` Head
```html
<html lang="en">
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Your Name — Software Engineer</title>
<meta name="description" content="Software engineer building scalable, accessible web applications with React, Node.js and modern tooling. View projects and get in touch." />
<link rel="canonical" href="https://yourdomain.com/" />
<meta name="theme-color" content="#0B0F19" />
<meta name="color-scheme" content="dark light" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />

<!-- Open Graph / social -->
<meta property="og:type" content="website" />
<meta property="og:title" content="Your Name — Software Engineer" />
<meta property="og:description" content="…same as meta description…" />
<meta property="og:url" content="https://yourdomain.com/" />
<meta property="og:image" content="https://yourdomain.com/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />

<!-- Structured data -->
<script type="application/ld+json">
{ "@context": "https://schema.org", "@type": "Person", "name": "Your Name",
  "jobTitle": "Software Engineer", "url": "https://yourdomain.com",
  "sameAs": ["https://github.com/username", "https://linkedin.com/in/username", "https://x.com/username"] }
</script>
```
Also add `public/robots.txt` (allow all, with the sitemap URL) and `public/sitemap.xml` (a single URL).

Create a branded **1200×630 OG image**: dark background, name, title, accent gradient.

### 11.2 Performance
- [ ] **Images:** WebP (or AVIF), sized to their displayed dimensions (project images about 1200px wide, profile about 640px), each under 150 KB
- [ ] Every `<img>` has `width`/`height` (prevents layout shift), `loading="lazy"` and `decoding="async"`, **except** the hero image, which uses `loading="eager"` and `fetchpriority="high"`
- [ ] Icons are imported individually (`import { SiReact } from 'react-icons/si'`), never as a whole set
- [ ] Fonts: only the weights and subsets you need. Preload the display font if it causes a visible swap.
- [ ] No unused CSS (Tailwind v4 handles this) and no console errors or warnings
- [ ] Bundle check: initial JS under about 120 KB gzipped (see `npm run build` output)

### Targets (Lighthouse, mobile, on the production build via `npm run preview`)
| Metric | Target |
|---|---|
| Performance | ≥ 95 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |
| LCP | < 2.0s |
| CLS | < 0.05 |
| INP | < 200ms |

---

## Phase 12 — Quality Assurance

### Functional test script
- [ ] Every nav link (desktop and mobile) scrolls to its section, and the active state updates
- [ ] The theme toggle works, persists after a reload and doesn't flash
- [ ] Download CV downloads the right file
- [ ] Hero CTAs, social links, project Live/GitHub buttons, footer links and back-to-top all work
- [ ] Project filter: each category, the reset and the empty state
- [ ] Contact form: each validation error, a successful send, the offline error, the honeypot and the copy-email button
- [ ] Reveal animations fire once. Under reduced motion, content is static and visible.

### Cross-browser and device testing
- [ ] Chrome, Safari, Firefox, Edge (latest), desktop
- [ ] iOS Safari (real device if possible) and Android Chrome
- [ ] Check `backdrop-blur`, `100svh`, gradient text and `scroll-margin-top` in Safari specifically

### Code quality
- [ ] `npm run lint` shows 0 warnings and `npm run format` has been run
- [ ] No `console.log`, no unused files, components or imports
- [ ] `grep -rn "TODO: replace" src/` lists only intentional placeholders
- [ ] The README is complete (see Phase 13)

---

## Phase 13 — Deployment

### Steps (Vercel)
1. Push the repository to GitHub.
2. Go to vercel.com → **Add New Project** → import the repo. Vercel detects Vite automatically (build `npm run build`, output `dist`).
3. Add the environment variable `VITE_WEB3FORMS_KEY` under Project Settings → Environment Variables.
4. Deploy, then open the preview URL and run the **Phase 12** test script against it.
5. **Custom domain:** add it under Settings → Domains and update the DNS records.
6. Replace every `https://yourdomain.com` (canonical, OG, JSON-LD, sitemap, robots) with the real domain and redeploy.
7. Test link previews with a social preview tool (e.g. paste the URL into LinkedIn's Post Inspector).

**Netlify alternative:** build command `npm run build`, publish directory `dist`, same environment variable.

### README.md should cover
- Live URL and a screenshot
- Tech stack
- Local setup (`npm install`, copy `.env.example` to `.env`, `npm run dev`)
- **How to personalize** (link to Appendix A)
- How to change the contact provider
- Deployment steps

### Done when
- [ ] The production URL is live over HTTPS
- [ ] A contact form message sent from production arrives in your inbox
- [ ] Production Lighthouse scores meet the Phase 11 targets

---

## Appendix A — Personalization Map

| To change… | Edit |
|---|---|
| Name, headline, intro, bio, stats, location, email, socials, availability | `src/data/profile.js` |
| Nav links | `src/data/navigation.js` |
| Skills and categories | `src/data/skills.js` |
| Projects (add, remove, reorder) | `src/data/projects.js` + images in `public/images/projects/` |
| Work history | `src/data/experience.js` |
| Education and certifications | `src/data/education.js` |
| CV file | Replace `public/cv/Your-Name-CV.pdf` and update `profile.cvUrl` |
| Profile photo | Replace `public/images/profile.webp` (or set `image: null` for the code card) |
| Colors and fonts | Tokens in `src/styles/index.css` |
| Page title, description, OG tags, JSON-LD | `index.html` |
| Contact email provider | `src/lib/contact.js` + `.env` |

---

## Appendix B — Final Acceptance Checklist

**Sections:** all nine are present and complete: Navbar, Hero, About, Skills, Projects, Experience, Education & Certifications, Contact, Footer.

**Design:** dark theme is the default and the light theme is polished. The palette, type scale and spacing are consistent, and the identity touches (mono eyebrows, dot grid, aurora, code card, spotlight) are in place but restrained.

**Function:** every link, button, filter and toggle works. The form delivers real email. The CV downloads.

**Code:** reusable components, all content in `src/data/`, only approved dependencies, lint-clean, readable.

**Quality:** responsive from 360px to 1920px, WCAG 2.2 AA, Lighthouse targets met, SEO metadata and structured data present.

**Ship:** deployed on a custom domain with HTTPS, and a README with personalization steps.
