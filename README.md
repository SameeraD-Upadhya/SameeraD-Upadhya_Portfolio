# Sameera D. Upadhya — Developer Portfolio

Personal developer portfolio for **Sameera D. Upadhya**, Computer Science & Engineering undergraduate at Maharaja Institute of Technology, Mysore.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom SVG brand icons

## Features

- **Dark Editorial Design:** Built around `#090B10` / `#10141D` / `#151B26` surfaces with `#3B82F6` (blue) and `#EF505B` (red) accents.
- **Custom Cursor & Motion System:** Spring-based desktop cursor with project card labels (`VIEW PROJECT`), scroll-progress indicator, and `prefers-reduced-motion` support.
- **Interactive Skills Showcase:** Filterable technology grid that maps selected skills to verified projects.
- **Curated Project Gallery:** Showcases 5 flagship projects with category filters, distinct custom visual previews, and detailed project modals:
  1. **VajrAstra Kernel** — Stateless, zero-SSRF AI scam analyzer for Indian digital payments and messaging threats.
  2. **Eco-Watch** — Full-stack civic environmental reporting and 65-ward Mysuru choropleth analytics platform.
  3. **Inv-Sync** — PostgreSQL-only flash-sale inventory reservation and search-synchronization engine.
  4. **Precision Agriculture** — Interactive hydraulic network design and smart drip irrigation simulation.
  5. **Zero Trust Identity Protection Engine** — Team hackathon project (**2nd Place — HACKMITTEN 3.0**).
- **Live GitHub Activity:** Fetches public repository and language statistics from the GitHub API with `sessionStorage` caching and a snapshot fallback.
- **Contact Section:** Validated contact form with `mailto:` fallback.

## Project Structure

```text
src/
  components/
    About/
    Achievements/
    Contact/
    CustomCursor/
    Footer/
    GitHubActivity/
    Hero/
    Icons/
    LinkedInActivity/
    Loader/
    Navbar/
    ProjectModal/
    Projects/
    Skills/
    Timeline/
  data/
    achievements.ts
    profile.ts
    projects.ts
    skills.ts
  hooks/
    useActiveSection.ts
    useGithubActivity.ts
    useReducedMotion.ts
    useScrollProgress.ts
  styles/
    globals.css
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

## Configuration

- **Profile & Contact:** Edit `src/data/profile.ts` (includes `profileImage.src` pointing to `public/profile.png`).
- **Projects:** Edit `src/data/projects.ts`.
- **Skills:** Edit `src/data/skills.ts`.
- **Timeline, Achievements & Certifications:** Edit `src/data/achievements.ts`.
