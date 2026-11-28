# Deepak Singh Patel — 3D Portfolio

A 3D interactive portfolio built with **Next.js 16 + React 19 + TypeScript + Three.js**
(dark, glassmorphism, terminal-aesthetic design). No Vite, no create-react-app —
pure Next.js App Router.

**Live demo (after enabling GitHub Pages / Vercel):** see Deploy section below.

## Features

- Real-time 3D background — particle field, wireframe icosahedron core and orbiting
  "agent" nodes (Three.js), with mouse parallax and scroll drift
- Terminal-style boot preloader (`initializing sovereign.workbench ...`) and
  `whoami` terminal card in About
- Typing role rotator — Full Stack Developer / AI & Multi-Agent Engineer / Backend Systems Architect
- Custom cursor (fine pointers only), glassmorphism cards, tech marquee strip
- Scroll-reveal animations via IntersectionObserver
- Fully responsive with mobile burger nav; respects `prefers-reduced-motion`
- Graceful degradation — the site works even if WebGL is unavailable

## Sections

Hero (SIH 2026 badge + stats) · About · Skills (5 categories) · Projects
(4 flagship builds incl. the SIH 2026 nominee *Sovereign On-Premise AI Workbench*)
· Honors & Education · Contact

## Tech Stack

| Layer     | Tech                                          |
| --------- | --------------------------------------------- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| 3D        | Three.js (client component, StrictMode-safe)  |
| Styling   | Tailwind CSS 4 + custom design system         |
| Icons     | lucide-react                                  |
| Fonts     | Space Grotesk, Inter, JetBrains Mono          |

## Getting Started

```bash
npm install       # or: bun install / pnpm install
npm run dev       # start dev server on http://localhost:3000
```

```bash
npm run build     # production build
npm run start     # start production server
npm run lint      # eslint
```

## Project Structure

```
portfolio/
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── public/
│   └── robots.txt
└── src/
    ├── app/
    │   ├── layout.tsx            # metadata + fonts
    │   ├── page.tsx              # single-page composition
    │   ├── icon.svg              # favicon
    │   └── globals.css           # tailwind + custom design system
    └── components/
        └── portfolio/
            ├── data.ts           # all content (skills, projects, boot lines)
            ├── Preloader.tsx     # terminal boot sequence
            ├── Cursor.tsx        # custom cursor
            ├── Scene3D.tsx       # Three.js background (client)
            ├── Navbar.tsx        # sticky nav + mobile burger
            ├── TypingRole.tsx    # hero typing rotator
            ├── ScrollReveal.tsx  # IntersectionObserver reveal
            ├── Hero.tsx          # hero + stats
            ├── Marquee.tsx       # tech marquee
            ├── About.tsx         # about + terminal card
            ├── Skills.tsx        # skill categories
            ├── Projects.tsx      # flagship projects
            ├── Beyond.tsx        # honors + education
            ├── Contact.tsx       # contact cards
            └── Footer.tsx
```

## Deploy

### Vercel (recommended)

1. Push this repo to GitHub
2. Import it at [vercel.com/new](https://vercel.com/new)
3. Framework auto-detects Next.js → Deploy

### GitHub Pages (static export)

Uncomment `output: "export"` in `next.config.ts`, then:

```bash
npm run build     # outputs static site to `out/`
```

Serve `out/` via the **Settings → Pages** flow (GitHub Actions or `gh-pages` branch).

## Contact

- **Email:** deepakspatel.dev@gmail.com
- **Phone:** +91 9183397822
- **Location:** Bhopal / Jabalpur, MP, India
- **GitHub:** [@Deepak0205p](https://github.com/Deepak0205p)

Open to internships & hackathons.
