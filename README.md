# Narala Vamsi Krishna

AI/ML engineering portfolio built with React and Vite. The build pre-renders the page to HTML, then React adds project dialogs, motion controls, and a list of recent public GitHub repositories.

## Deploy on Vercel

1. Import [VamsiKrishnaNarala/Portfolio](https://github.com/VamsiKrishnaNarala/Portfolio) in [Vercel](https://vercel.com/new).
2. Use the repository root and the `main` branch. Keep the build settings from `vercel.json`.
3. Deploy. The site needs no API keys, server, or environment variables.

The build uses Node.js 22, runs `npm run build`, and produces static files in `dist/`.

## Update the portfolio

- Edit roles, projects, skills, and contact links in `src/profile.js`.
- Edit the introduction, about section, and education in `src/App.jsx`.
- Replace `photo.jpg` with a square portrait. The landscape and logo live in `public/`.
- Keep private documents out of `public/`. The root-level `resume.pdf` is excluded from Git and Vercel uploads.

## Optional local preview

With Node.js 22 installed, run `npm ci` and `npm run dev`. To test the production output, run `npm run build` followed by `npm run preview`.
