# Sameera D. Upadhya — Developer Portfolio

Personal developer portfolio for **Sameera D. Upadhya**, B.E. Computer Science & Engineering undergraduate at Maharaja Institute of Technology, Mysore.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 + self-hosted `@fontsource-variable` fonts
- **Animations:** Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons:** Lucide React + custom SVG brand icons
- **Hosting:** Vercel (static Vite build + `/api/github` edge function)

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local Vite dev server on port `5188` |
| `npm run build` | Run `prebuild` GitHub snapshot, `tsc -b`, and `vite build` |
| `npm run preview` | Preview the production `dist/` bundle locally |
| `npm run typecheck` | Run `npx tsc --noEmit` |
| `npm run assets` | Regenerate optimized WebP/AVIF portraits, OG image, and favicons |

## Environment Variables

See `.env.example`:

- `GITHUB_TOKEN` — Optional GitHub token for higher API rate limits during build & `/api/github`.
- `VITE_CONTACT_ENDPOINT` — Optional Formspree or custom contact form endpoint (falls back to `mailto:`).
- `VITE_SITE_URL` — Canonical site URL for SEO metadata.

## How to Update Content

- **Profile & Contact:** `src/data/profile.ts`
- **Projects:** `src/data/projects.ts`
- **Skills:** `src/data/skills.ts`
- **Timeline, Achievements & Certifications:** `src/data/achievements.ts`

## Repository Hygiene

Never commit `node_modules/`, `dist/`, `*.tsbuildinfo`, or raw unoptimized images. A GitHub Actions workflow (`.github/workflows/size-guard.yml`) enforces this on pull requests.
