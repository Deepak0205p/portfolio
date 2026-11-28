# Project UI Preferences & Stack Rules

## Detected Stack
- **Framework:** Next.js 16 (App Router, React 19)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, `tw-animate-css`)
- **UI / Component Library:** Custom `src/components/ui-kit` + `lucide-react` (no `components.json` yet)
- **State Management:** React hooks (`useState`, `useEffect`)
- **Language:** TypeScript

## Persistent UI Rules
- **Components:** Open-source first (shadcn ecosystem preferred); paid only with explicit user approval. Use registry installs (`npx shadcn@latest add ...`) when `components.json` exists.
- **Icons:** Lucide (`lucide-react`) by default.
- **Accessibility & Responsiveness:** Every UI built must be mobile-first responsive, keyboard accessible, and dark-mode aware.
- **Inspiration:** Before building anything non-trivial, consult `ui-inspiration` for 2 reference patterns (free sources only) and state what is being borrowed.
- **Accuracy:** Never invent component names, registry URLs, or site links — use the catalogs inside the skills.
