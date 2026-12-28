# Cybernetics Tech

Company website for Cybernetics Tech, an IT services studio in Rajkot, Gujarat: web, app and software development, SEO, branding and design.

Original site reference: https://cybernetics-tech.vercel.app (the review branch is not deployed).

## Pages

- `/` home: hero, service catalogue and quote inquiry
- `/who-we-are`, `/our-work` (illustrative engagement scopes, not case studies)
- `/services` and `/services/[slug]` (web-development, app-development, software-development, graphics-design, seo-service)
- `/contact-us`: the form opens a pre-filled email to cyberneticstech001@gmail.com, so no backend or paid service is needed
- `/privacy-policy`, `/refund-policy`, `/cancellation-policy`
- `sitemap.xml` and `robots.txt` are generated from `src/app/sitemap.ts` and `src/app/robots.ts`

## Tech

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Radix), Framer Motion. Deployed on Vercel.

## Run locally

```bash
bun install      # or npm install
bun dev          # http://localhost:3000
bun run build
```

The site code lives on the `master` branch, which is the one Vercel deploys.

Built by [Ninad Hirani](https://github.com/NinadHirani).

## Review branch
- Original service content for the five existing routes; illustrative engagement examples instead of unsupported client case studies or third-party clone assets.
- The email draft stays local until a user sends it. No automatic sending, live checkout, deposits, or payment credentials.
- Removed runtime visual-editing/log script integration and external font loads; limited image optimizer to the existing project-upload logo, whose rights and hosting still need owner verification. The dependency remains in the frozen lock pending a separate removal and dependency review.
- `bun install --frozen-lockfile --ignore-scripts`, `bun run test:review`, `bun run typecheck`, `bun run lint`, `bun run build`.
- Remaining release gates: ownership of the logo and business identity, provider account/contact ownership, legal review of terms and privacy, actual delivery and written statement of work/quote approval. Do not claim verified clients without permission or launch from this branch automatically.
