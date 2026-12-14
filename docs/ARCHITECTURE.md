# Architecture

```mermaid
flowchart TB
    subgraph Build["Build time (GitHub Actions)"]
        DATA[src/data/profile.ts] --> PAGE[src/app/page.tsx]
        LAYOUT[src/app/layout.tsx<br/>metadata · JSON-LD · theme script] --> PAGE
        PAGE --> OUT[next build → out/]
        SM[sitemap.ts · robots.ts] --> OUT
    end
    OUT --> PAGES[GitHub Pages]
    subgraph Browser
        NAV[Navbar<br/>theme toggle · mobile menu]
        PROJ[Projects<br/>filter · GitHub stats]
        RES[ResumeButton<br/>HEAD /resume.pdf]
        REV[Reveal<br/>IntersectionObserver]
    end
    PAGES --> Browser
    PROJ -->|fetch once, localStorage 1h| GHAPI[api.github.com]
```

| Concern | Approach |
|---|---|
| Content | One typed data file: `src/data/profile.ts` |
| Theme | `class="dark"` on `<html>`, set by an inline script before paint. Choice saved in `localStorage` |
| GitHub API | Unauthenticated, 1 request per visitor per hour (well under the 60/hour limit). Failures fall back to static data |
| Fonts | Self-hosted via `@fontsource` (no Google Fonts request at runtime) |
| Hosting | `output: "export"` → static files. `basePath` comes from the env for project pages |
| Accessibility | Skip link, landmarks, `aria-*` on toggles, reduced-motion support |
