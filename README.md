# Deepak Singh Patel — Developer Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)](https://tailwindcss.com/)

A modern, responsive developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS 4**. Designed with an editorial dark aesthetic featuring aurora gradient backgrounds, bento-grid layouts, spotlight hover cards, glassmorphism navigation, and smooth motion choreography.

---

## Highlights

- **Multi-Page & Sectioned Architecture** — Dedicated routes for `/`, `/about`, `/skills`, `/projects`, and `/contact`, plus custom `loading`, `error`, and `not-found` states.
- **Interactive UI Kit** — Mouse-tracking `SpotlightCard` components, CSS `AuroraBackground` with subtle grid mesh & film-grain texture, and `DepthScrollSection` / `ScrollReveal` animations.
- **Terminal & Motion Polish** — Terminal-style boot preloader, `whoami` dossier card, typing role rotator, tech marquee strip, and custom cursor for fine pointers.
- **Accessibility & Responsiveness** — Mobile-first responsive layout with accessible navigation drawer and `prefers-reduced-motion` support.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router), React 19, TypeScript 5 |
| **Styling** | Tailwind CSS 4, Custom CSS Design Tokens (`--pf-*`) |
| **Motion & UI** | Framer Motion, Lucide React, Custom UI Kit |
| **Typography** | Space Grotesk, Inter, JetBrains Mono |

---

## Getting Started

### Prerequisites

- **Node.js** 18.18+ (or 20+ recommended)
- **npm**, **pnpm**, or **bun**

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint checks
```

---

## Project Structure

```text
portfolio/
├── public/                     # Static assets (portraits, project previews, robots.txt)
├── src/
│   ├── app/                    # Next.js App Router pages & global styles
│   │   ├── about/page.tsx      # About & dossier page
│   │   ├── contact/page.tsx    # Contact page
│   │   ├── projects/page.tsx   # Projects showcase page
│   │   ├── skills/page.tsx     # Skills & capabilities page
│   │   ├── layout.tsx          # Root layout, metadata & fonts
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Tailwind CSS & custom design tokens
│   └── components/
│       ├── ui-kit/             # Reusable UI primitives (AuroraBackground, SpotlightCard, SectionHeading)
│       └── portfolio/          # Portfolio sections, data, navigation & motion components
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Deployment

### Vercel (Recommended)

1. Push your repository to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects Next.js and deploys.

### Static Export (GitHub Pages)

Enable `output: "export"` in `next.config.ts`, then run:

```bash
npm run build
```

Deploy the generated `out/` directory to GitHub Pages or any static hosting provider.

---

## Contact

- **Email:** [deepakspatel.dev@gmail.com](mailto:deepakspatel.dev@gmail.com)
- **GitHub:** [@Deepak0205p](https://github.com/Deepak0205p)
- **Location:** Bhopal / Jabalpur, MP, India

> Open to internships, full-stack/AI engineering roles, and hackathons.
