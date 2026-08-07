# Portfolio

Personal portfolio of **Saad Tahmid** — undergraduate researcher in Computer Science & Engineering at BUET, working across machine learning, natural language processing, and the security of learned systems.

Live site: **[https://saadtahmid.github.io](https://saadtahmid.github.io)**

## About

This site covers research, publications, competitions, education, projects, skills, certifications, and contact details. Content is single-sourced from `src/app/data/profile.ts` and the section components, so updating one file keeps the site and its data consistent.

## Tech Stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [shadcn/ui](https://ui.shadcn.com/) components ([Radix UI](https://www.radix-ui.com/), [MUI](https://mui.com/))
- [Motion](https://motion.dev/) for animations

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Building

```bash
npm run build
```

Outputs a production build to `dist/`.

## Deploying

GitHub Actions deploys the site to GitHub Pages on every push to `main` — see `.github/workflows/deploy.yml`.

## License

Not licensed for reuse; this is a personal portfolio.
