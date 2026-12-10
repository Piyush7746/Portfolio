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
| `profile.js` | Name, role, tagline, about text, email, location, social links, résumé URL |
| `projects.js` | Projects (`slug` → `/projects/<slug>`, `featured: true` → shown on the home page) |
| `experience.js` | Work history, newest first |
| `skills.js` | Skill groups |
| `navigation.js` | Header links |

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
  components/sections/  page sections: Hero, About, Skills, Projects, Experience, Contact
  pages/                Home, Projects (filter by tag), Project detail, 404, error
  hooks/                useForm, useTheme (light/dark), useDocumentTitle, useScrollToHash
  lib/                  validation, contact sending, project helpers
  routes.jsx            every route in one place
```

- Light/dark theme follows the system until the visitor chooses; the choice is remembered.
- Project filter state lives in the URL (`/projects?tag=React`), so filtered views are shareable.
- `vercel.json` sends every path to `index.html`, so deep links work when deployed to Vercel.

## Deployment

Live at **https://piyush7746.vercel.app** (Vercel project `piyush-singh-portfolio`).
Deploy changes with `npx vercel deploy --prod`. `vercel.json` sends every path to `index.html`
so direct links like `/projects/tidyrun` work.
