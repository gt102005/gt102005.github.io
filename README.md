# Gopal Tayade — Developer Portfolio

Responsive, animated software engineering portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**, configured for zero-config **GitHub Pages** hosting.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Hosting on GitHub Pages

1. Push this repository to GitHub (e.g. `https://github.com/gt102005/portfolio`) with branch `main`.
2. In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` triggers `.github/workflows/deploy.yml` and publishes `dist/` automatically.

## Updating Links & Content

Edit `src/data/portfolioData.js` to update:
- Coding profile links (GitHub, LinkedIn, LeetCode, GeeksforGeeks)
- Project repository / live demo URLs
- Experience, skills, education, and achievements
