# Ahmed Adel — Portfolio

Personal portfolio of Ahmed Adel, a full-stack developer and designer based in
Egypt. It presents selected projects, services, and a contact form, with
scroll-driven animation throughout.

**Live:** https://ahmedadel.is-a.dev

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Tailwind CSS v4
- GSAP (`@gsap/react`) for animation, Lenis for smooth scrolling
- Resend for the contact form email
- Vercel Speed Insights

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

Open http://localhost:3000 to see the result.

## Environment variables

| Variable         | Required | Purpose                                                                 |
| ---------------- | -------- | ----------------------------------------------------------------------- |
| `SITE_URL`       | Yes      | Canonical site URL, used for metadata, Open Graph, robots, and sitemap. The app throws on boot if it is missing. |
| `RESEND_API_KEY` | Yes      | API key for sending contact form messages through Resend.               |

For local development, `SITE_URL=http://localhost:3000` works.

## Scripts

| Script          | What it does               |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |
| `npm test`      | Run projects data tests    |

The tests check the project entries in `app/(site)/data/projects.js`: unique
url-safe slugs, the fields each project page renders, and that every project
image exists in `public/`. Run them after adding or editing a project.

## Structure

```
app/
  layout.tsx          Root layout, SEO metadata, JSON-LD
  robots.ts           robots.txt route
  sitemap.ts          sitemap.xml route (includes project pages)
  (site)/
    page.tsx          Home page
    about/            About page
    contacts/         Contact page
    projects/         Project list and per-project pages ([slug])
    data/projects.js  Project entries shown across the site
    actions/          Server actions (contact form email)
    _components/      Page sections and navigation
public/               Images and static assets
tests/                Projects data tests (node:test)
```

Project content lives in `app/(site)/data/projects.js` — add an entry there
and it appears in the project list, gets its own `/projects/<slug>` page, and
is included in the sitemap automatically.
