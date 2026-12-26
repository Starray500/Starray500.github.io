# Software Engineer Portfolio

A modern, responsive, accessible developer portfolio built with **React 19, Vite and Tailwind CSS v4**. Dark theme by default, with a light theme toggle.

**Lighthouse (production build):** Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100 (mobile and desktop) · 0 axe violations in both themes.

## Features

- Sticky navbar with scroll-spy indicator, mobile menu (focus trap, Escape to close, scroll lock) and Download CV button
- Hero, About (animated stats), Skills, Projects (category + technology filters), Experience timeline, Education & Certifications, Contact, Footer
- Working contact form (Web3Forms) with validation, success/error states, honeypot spam protection and a mailto fallback
- Light/dark theme with no flash on load, saved in `localStorage`
- Scroll-reveal animations that respect `prefers-reduced-motion`
- SEO: meta description, Open Graph/Twitter cards, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`
- All content lives in `src/data/`, so components never need editing to personalize

## Getting started

```bash
npm install
cp .env.example .env    # then add your Web3Forms key (see below)
npm run dev             # http://localhost:5173
```

| Script            | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the dev server                          |
| `npm run build`   | Production build to `dist/`                   |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | Lint with oxlint (warnings fail)              |
| `npm run format`  | Format with Prettier (sorts Tailwind classes) |
| `npm run deploy`  | Lint, build and publish to GitHub Pages       |

## Personalize it

Search the project for `TODO: replace`. Every placeholder is marked.

| To change…                                                                       | Edit                                                                                                                                              |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, headline, intro, bio, goals, stats, email, location, socials, availability | `src/data/profile.js`                                                                                                                             |
| Nav links                                                                        | `src/data/navigation.js`                                                                                                                          |
| Skills and "currently learning"                                                  | `src/data/skills.js`                                                                                                                              |
| Projects                                                                         | `src/data/projects.js` + screenshots in `public/images/projects/`                                                                                 |
| Work history                                                                     | `src/data/experience.js`                                                                                                                          |
| Education and certifications                                                     | `src/data/education.js`                                                                                                                           |
| CV                                                                               | Put the PDF in `public/cv/` and set `profile.cvUrl` (e.g. `/cv/Olalere-Noah-Olayide-CV.pdf`). While it is empty the Download CV button is hidden. |
| Profile photo                                                                    | Add e.g. `public/images/profile.webp` and set `profile.image` (or keep `null` for the code-card visual)                                           |
| Colors and fonts                                                                 | Tokens at the top of `src/styles/index.css`                                                                                                       |
| Page title, description, social cards, JSON-LD                                   | `index.html`                                                                                                                                      |
| Domain                                                                           | `index.html`, `public/robots.txt`, `public/sitemap.xml`, `profile.siteUrl`                                                                        |

**Project screenshots:** set `image: '/images/projects/name.webp'` (1600×1000 WebP works well). While `image` is `null`, a generated preview in the project's accent colors is shown. Empty `liveUrl`/`repoUrl` values render as "coming soon" buttons instead of dead links.

**Experience and education dates:** leave `start` empty (`''`) to hide an entry's dates. The timeline drops its date column while no entry has dates, empty `achievements`/`tech` lists are not shown, and the certifications block is hidden while `certifications` is empty.

## Contact form setup

1. Get a free access key at [web3forms.com](https://web3forms.com) using the email address you want messages sent to.
2. Put it in `.env`: `VITE_WEB3FORMS_KEY=your-key`. This key is designed to be public in client code; it can only send email _to you_.
3. Add the same variable in your hosting provider's environment settings.

Without a key, the form shows a friendly error with a mailto link. To use a different provider (Formspree, EmailJS…), change only `src/lib/contact.js`.

## Deploy

The site is published to **GitHub Pages** at https://starray500.github.io from the `gh-pages`
branch of the `Starray500.github.io` repository.

```sh
npm run deploy   # lint, build with the key from .env, and push dist/ to the gh-pages branch
```

The contact form key is read from `.env` (`VITE_WEB3FORMS_KEY=...`) at build time; `.env` is never
committed. Commit and push your source to `main` as usual, and run `npm run deploy` whenever you want
the live site updated.

If you move to a custom domain, replace every `https://starray500.github.io` (canonical, Open Graph and
JSON-LD in `index.html`, `public/robots.txt`, `public/sitemap.xml`, `profile.siteUrl`) and deploy again.

## Project structure

```
src/
├─ components/
│  ├─ layout/     Navbar, MobileMenu, Logo, Footer, BackToTop, SkipLink
│  ├─ sections/   Hero, About, Skills, Projects, Experience, Education, Contact
│  ├─ projects/   ProjectCard, ProjectFilter, ProjectImage
│  ├─ contact/    ContactForm
│  └─ ui/         Button, ExternalButton, Card, Badge, Section, SectionHeading, Reveal,
│                 IconLink, ThemeToggle, AvailabilityBadge, StatCard, FormField, CodeCard
├─ context/       ThemeContext, ThemeProvider
├─ hooks/         useInView, useActiveSection, useScrolledPast, useLockBodyScroll,
│                 useCountUp, usePrefersReducedMotion, useTheme
├─ data/          ← all personal content
├─ lib/           contact, validation, date, cn, layout
└─ styles/        index.css (design tokens, utilities, animations)
```

See [WORKFLOW.md](WORKFLOW.md) for the full build plan and QA checklists.
