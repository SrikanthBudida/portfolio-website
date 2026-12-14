# 🌐 Portfolio Website: Srikanth Budida

[![Deploy](https://github.com/SrikanthBudida/portfolio-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/SrikanthBudida/portfolio-website/actions/workflows/deploy.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

This is my personal portfolio: Endpoint Management, Microsoft 365, Security Operations and Automation.

**Live:** https://srikanthbudida.github.io/portfolio-website/

![Portfolio (dark)](docs/screenshot-dark.png)

<details><summary>Light theme and mobile</summary>

![Portfolio (light)](docs/screenshot-light.png)
<img src="docs/screenshot-mobile.png" width="320" alt="Mobile" />
</details>

## ✨ Features

- **Sections:** Home, About, Skills, Experience, Projects, Certifications (verified only, and hidden until added), Highlights and Contact
- **Dark and light themes:** follows the system setting, remembers your choice and never flashes on load
- **Live GitHub data:** project cards show stars, forks and last push from the GitHub API in one request, cached for an hour, with graceful fallback
- **Interactive project cards** with a stack filter and hover states
- **Animations:** scroll reveals and a terminal caret, with `prefers-reduced-motion` respected
- **SEO:** metadata, Open Graph, JSON-LD `Person` schema, `sitemap.xml` and `robots.txt`
- **Resume download:** appears automatically when `public/resume.pdf` exists, and falls back to LinkedIn otherwise
- **Accessible:** semantic landmarks, a skip link, ARIA labels and keyboard-friendly navigation
- **Static export:** no server, hosted free on GitHub Pages

## 🏗️ Architecture

```mermaid
flowchart LR
    D[src/data/profile.ts<br/>single source of truth] --> P[Next.js App Router<br/>static export]
    P --> O[out/ static HTML/CSS/JS]
    O --> GH[GitHub Pages]
    B[Visitor browser] --> GH
    B -- "1 request, cached 1h" --> API[GitHub REST API<br/>/users/:user/repos]
```

All content lives in **`src/data/profile.ts`**. Update your skills, experience, projects or certifications there; no component changes are needed.

## 🚀 Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
npm run typecheck
```

## ⚙️ Configuration

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_GITHUB_USERNAME` | `SrikanthBudida` | GitHub user for repo stats and links |
| `NEXT_PUBLIC_BASE_PATH` | *(empty)* | Set to `/portfolio-website` for GitHub Pages project sites (the workflow does this) |
| `NEXT_PUBLIC_SITE_URL` | `https://<user>.github.io/portfolio-website` | Canonical URL for SEO |

### Adding your resume and certifications

- Resume: put the PDF at `public/resume.pdf` and push. The download button appears automatically.
- Certifications: add entries with a **verification URL** to `certifications` in `src/data/profile.ts`. The section and nav link appear automatically.

## 📦 Deployment (GitHub Pages)

1. Push this repository to GitHub as `portfolio-website`.
2. Go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`.

## 📄 License

[MIT](LICENSE) © Srikanth Budida
