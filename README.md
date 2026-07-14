# Mohit Sharma — Portfolio

A single-page Next.js 14 (App Router) portfolio, styled as a "systems dashboard" —
commit-log timeline, service-map skills grid, and deployment cards — to match a
backend/infra-leaning MERN + DevOps profile.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Deploy

Push this folder to a GitHub repo and import it on [Vercel](https://vercel.com/new) —
zero config needed, it's a standard Next.js app.

## Editing content

All copy lives in `app/page.tsx` as plain data arrays at the top of the file:

- `stack` — skills grouped by category
- `commits` — work experience, styled as git log entries
- `deployments` — projects
- Education and contact details are inline further down the file.

Colors and fonts are defined in `tailwind.config.ts` (palette) and
`app/layout.tsx` (Google Fonts: IBM Plex Mono + Inter).

## Notes

- Requires network access to fonts.googleapis.com at build time (standard for
  `next/font/google`). If you want fully offline builds, swap to local font files.
- Tailwind CSS v3, TypeScript, no extra UI libraries.
