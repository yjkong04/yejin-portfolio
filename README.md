# yejin-portfolio

Personal portfolio site for Yejin Kong. Genome Biology and Sociology at UofT, applied ML and operations at a healthtech company. Built to introduce the work to health-tech and medical AI recruiters.

**Live**: https://yejin-portfolio-six.vercel.app

## Stack

- [Next.js 16](https://nextjs.org) (App Router, SSG)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Fraunces (display serif) via `next/font/google`
- Deployed on [Vercel](https://vercel.com), auto-deploys on push to `main`

## Site map

```
/                 compact hero + project rows + experience rows + contact
/about            full bio, experience, research, skills
/projects         full project listing
/projects/[slug]  case study detail page
```

## Content

All copy lives in a typed data layer, not a CMS:

```
data/
├── profile.ts    # name, tagline, bio, links
└── projects.ts   # project entries, tags, case study sections
```

Adding a project means adding an object to `data/projects.ts` — no other wiring required, `generateStaticParams` picks it up automatically.

## Design system

See [`DESIGN.md`](./DESIGN.md) for the full spec — warm neutral palette, single navy accent, editorial/scientific tone, minimal-intentional constraints (no gradients, icons, or decorative shadows). Read it before making any visual changes.

## Development

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build, verifies all routes
```

## Deployment

```bash
vercel             # preview deploy
vercel --prod      # production deploy
```

The GitHub repo is connected to Vercel — every push to `main` triggers an automatic production deploy.

## TODO

- [ ] Re-add resume PDF when an updated file is ready
- [ ] Add real headshot to About page
- [ ] Add project screenshots (`imageUrl` field in `data/projects.ts`)
- [ ] Custom domain
