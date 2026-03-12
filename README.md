# Antoine Dubos - Refonte Vitrine

Refonte du site vitrine vers une stack gratuite: `Next.js` + `Sanity` + `GitHub` + `Vercel`.

## Stack

- Frontend: Next.js (App Router)
- CMS: Sanity Studio embarque sur `/studio`
- Formulaire: API route Next.js + Resend
- SEO: sitemap et robots automatiques
- Tests: Vitest
- CI: GitHub Actions (`lint`, `test`, `build`)

## Routes publiques preservees

- `/`
- `/home` (redirection vers `/`)
- `/services-5`
- `/projects-8`
- `/projects-8-1`
- `/projects-8-2`
- `/pédagogie`
- `/backing-tracks`
- `/album-resviews`
- `/real-book`
- `/old-devil-moon`
- `/silent-night`
- `/have-you-met-miss-jones`
- `/boogie-down`
- `/groovin-high`
- `/exercices`
- `/blog`
- `/blog/categories/:slug`
- `/post/:slug`

## Demarrage local

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Variables d'environnement

Voir `.env.example`.

Variables critiques:

- `SANITY_PROJECT_ID`, `SANITY_DATASET`
- `SANITY_READ_TOKEN`, `SANITY_PREVIEW_SECRET` (preview brouillons)
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (formulaire)

## Seed Sanity (migration initiale)

Le dossier `sanity/seed/seed.json` contient un seed de base (pages, portfolio, tracks, 2 posts).

```bash
SANITY_PROJECT_ID=xxx SANITY_DATASET=production SANITY_WRITE_TOKEN=xxx npm run sanity:seed
```

## Preview brouillons Sanity

- Activer preview: `/api/draft?secret=<SANITY_PREVIEW_SECRET>&slug=/`
- Desactiver preview: `/api/draft/disable`

## Studio Sanity

- URL: `/studio`
- Les schemas disponibles:
  - `globalSettings`
  - `homePage`
  - `bioPage`
  - `servicesPage`
  - `portfolioItem`
  - `musicTrack`
  - `blogPost`
  - `contactSettings`

## Tests / Qualite

```bash
npm run lint
npm run test
npm run build
```

## Deploiement Vercel

1. Push sur GitHub.
2. Import du repo dans Vercel.
3. Definir les variables d'env de `.env.example`.
4. Deployer sur URL preview.
5. Basculer le domaine custom plus tard (quand acces DNS disponible).
