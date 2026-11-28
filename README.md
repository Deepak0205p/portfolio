# Deepak Singh Patel — Portfolio

A modern **2D** portfolio built with **Next.js 16 + React 19 + TypeScript** using a
trendy UI-kit design language — aurora gradient background, bento grids,
spotlight hover cards, glassmorphism and film-grain texture. No WebGL, no Vite —
pure Next.js App Router.

**Live demo (after enabling GitHub Pages / Vercel):** see Deploy section below.

## Features

- Aurora background — animated gradient blobs + grid mesh + noise overlay (pure CSS)
- Spotlight cards — mouse-follow radial glow on every card (Magic-UI style)
- Bento-grid layouts for skills & honors
- Terminal-style boot preloader (`initializing sovereign.workbench ...`) and
  `whoami` terminal card in About
- Typing role rotator — Full Stack Developer / AI & Multi-Agent Engineer / Backend Systems Architect
- Custom cursor (fine pointers only), pill glassmorphism navbar, tech marquee strip
- Scroll-reveal animations via IntersectionObserver
- Fully responsive with mobile burger nav; respects `prefers-reduced-motion`

## Sections

Hero (SIH 2026 badge + stat cards) · About · Skills (5 categories, bento) ·
Projects (4 flagship builds incl. the SIH 2026 nominee *Sovereign On-Premise AI
Workbench*) · Honors & Education (bento) · Contact

## Tech Stack

| Layer     | Tech                                          |
| --------- | --------------------------------------------- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling   | Tailwind CSS 4 + custom design system (`--pf-*` tokens) |
| UI Kit    | SpotlightCard · AuroraBackground · SectionHeading |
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
        ├── ui-kit/
        │   ├── SpotlightCard.tsx    # mouse-follow glow card (client)
        │   ├── AuroraBackground.tsx # CSS aurora bg (blobs + grid + noise)
        │   └── SectionHeading.tsx   # kicker + gradient title
        └── portfolio/
            ├── data.ts           # all content (skills, projects, boot lines)
            ├── Preloader.tsx     # terminal boot sequence
            ├── Cursor.tsx        # custom cursor
            ├── Navbar.tsx        # sticky pill nav + mobile burger
            ├── TypingRole.tsx    # hero typing rotator
            ├── ScrollReveal.tsx  # IntersectionObserver reveal
            ├── Hero.tsx          # hero + stat cards
            ├── Marquee.tsx       # tech marquee
            ├── About.tsx         # about + terminal card
            ├── Skills.tsx        # skill categories (bento)
            ├── Projects.tsx      # flagship projects
            ├── Beyond.tsx        # honors + education (bento)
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
