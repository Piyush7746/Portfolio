# Portfolio

Personal portfolio built with **React 19 + Vite**, Tailwind CSS 4 and React Router 8.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` / `npm run preview` | Production build / serve the build locally |
| `npm run lint` | ESLint |
| `npm test` | Vitest + Testing Library |

## Make it yours

All content lives in `src/data/` — edit these, not the components:

| File | Holds |
|---|---|
| `profile.js` | Name, role, tagline, status line, hero stats, about text, education, email, social links |
| `projects.js` | Projects (`slug` → `/projects/<slug>`, `featured: true` → shown on the home page, `spotlight: true` → the large card; screenshots in `public/projects/`) |
| `resume.js` | The printable resume at `/resume` (summary, skills, fuller job bullets) |
| `experience.js` | Work history for the home page, newest first (`tags` with `leadership: true` show in coral) |
| `skills.js` | Skill groups |
| `navigation.js` | Numbered header links and the Resume link |

Replace `public/favicon.svg` with your own icon if you like.

### Contact form

Validated with zod (`src/lib/validation.js`). By default it opens the visitor's email app.
To receive messages directly, set `VITE_CONTACT_ENDPOINT` in `.env.local` to any endpoint that
accepts a JSON POST of `{ name, email, message }` (e.g. Formspree).

## Structure

The rule: **small components draw, parents decide.**

```
src/
  data/                 content (edit me)
  components/ui/        tiny reusable pieces: Button, Card, Tag, TextField, Section, ThemeToggle…
  components/layout/    Header, NavLinks, MenuButton, Footer, Layout (page shell)
  components/sections/  page sections: Hero, About, Experience, Work, Skills + Education, Contact
  components/resume/    the printable resume sheet
  pages/                Home, Projects (filter by tag), Project detail, Resume, 404, error
  hooks/                useForm, useTheme (light/dark), useDocumentTitle, useScrollToHash
  lib/                  validation, contact sending, project helpers
  routes.jsx            every route in one place
```

- Dark theme by default; visitors can switch to light and the choice is remembered. Colours are
  semantic CSS variables in `src/index.css` (`bg-bg`, `text-ink`, `text-accent`, `text-coral`…), defined once per theme.
- `/resume` shows the resume as a sheet with a **Print / Save PDF** button (the browser's print dialog).
  Print styles hide the site header, footer and toolbar.
- Project filter state lives in the URL (`/projects?tag=React`), so filtered views are shareable.
- `vercel.json` sends every path to `index.html`, so deep links work when deployed to Vercel.

## Deployment

Live at **https://piyushsingh-me.vercel.app** (Vercel project `piyush-singh`).
The Vercel project is connected to this GitHub repo: every push to `main` deploys automatically
(or run `npx vercel deploy --prod` by hand). `vercel.json` sends every path to `index.html`
so direct links like `/projects/tidyrun` work.
